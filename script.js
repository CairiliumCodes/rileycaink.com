
// =====================================
// CAINK SYSTEMS
// SYSTEM INTERACTION MODULE
// =====================================

const menuItems = document.querySelectorAll(".menu-item");
const output = document.getElementById("output-text");
let activeTypingTimer = null;

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        const message = item.dataset.message;

        // Cancel any previous animation before starting the next one.
        if (activeTypingTimer !== null) {
            clearInterval(activeTypingTimer);
            activeTypingTimer = null;
        }

        output.textContent = "";
        let index = 0;

        activeTypingTimer = window.setInterval(() => {
            output.textContent += message[index];
            index++;

            if (index >= message.length) {
                clearInterval(activeTypingTimer);
                activeTypingTimer = null;
            }
        }, 25);
    });
});

// Welcome message

console.log(
    "%cCAINK SYSTEMS",
    "color: #55ff55; font-size: 25px; font-weight: bold;"
);

console.log(
    "%cYou weren't supposed to be looking in here.",
    "color: #38d938; font-size: 12px;"
);


// =====================================
// =====================================
// GUESTBOOK // PUBLIC TRANSMISSIONS
// =====================================
(() => {
    const API = "https://messages.rileycaink.com";
    const drawer = document.getElementById("guestbook-drawer");
    const toggle = document.getElementById("guestbook-toggle");
    const close = document.getElementById("guestbook-close");
    const form = document.getElementById("guestbook-form");
    const nameInput = document.getElementById("guestbook-name");
    const messageInput = document.getElementById("guestbook-message");
    const counter = document.getElementById("guestbook-count");
    const feedback = document.getElementById("guestbook-feedback");
    const submit = document.getElementById("guestbook-submit");
    const messageList = document.getElementById("guestbook-messages");
    let turnstileId = null;
    let turnstileToken = "";
    let pendingSubmission = null;
    let sending = false;
    const reactionClientId = (() => {
        try {
            let id = localStorage.getItem("guestbook-reaction-client");
            if (!id) { id = crypto.randomUUID(); localStorage.setItem("guestbook-reaction-client", id); }
            return id;
        } catch {
            // Storage-restricted browsers can still react for the current page session.
            return crypto.randomUUID();
        }
    })();
    const emojiPicker = document.getElementById("guestbook-emoji-picker");
    let activeReactionMessage = null;

    const setOpen = (open) => {
        drawer.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        if (open) loadMessages();
    };
    toggle.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
    close.addEventListener("click", () => setOpen(false));

    messageInput.addEventListener("input", () => {
        counter.textContent = Array.from(messageInput.value).length + " / 280";
    });

    function renderMessages(messages) {
        messageList.replaceChildren();
        if (!messages.length) {
            const empty = document.createElement("p");
            empty.className = "guestbook-muted";
            empty.textContent = "NO TRANSMISSIONS YET. BE THE FIRST.";
            messageList.append(empty);
            return;
        }
        for (const item of messages) {
            const entry = document.createElement("article");
            entry.className = "guestbook-entry";
            if (item.name) {
                const author = document.createElement("strong");
                author.textContent = item.name + ":";
                entry.append(author);
            }
            const message = document.createElement("p");
            message.textContent = item.message;
            const date = document.createElement("time");
            date.dateTime = item.created_at;
            date.textContent = new Date(item.created_at).toLocaleString();
            entry.append(message, date);
            const reactions = document.createElement("div");
            reactions.className = "guestbook-reactions";
            for (const reaction of (item.reactions || [])) {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "guestbook-reaction";
                chip.textContent = reaction.emoji + " " + reaction.count;
                chip.setAttribute("aria-label", reaction.emoji + " reaction, " + reaction.count + " total");
                chip.addEventListener("click", () => sendReaction(item.id, reaction.emoji));
                reactions.append(chip);
            }
            const addReaction = document.createElement("button");
            addReaction.type = "button";
            addReaction.className = "guestbook-reaction-add";
            addReaction.textContent = "+";
            addReaction.setAttribute("aria-label", "Add emoji reaction");
            addReaction.addEventListener("click", () => {
                activeReactionMessage = item.id;
                const rect = addReaction.getBoundingClientRect();
                emojiPicker.style.display = "block";
                emojiPicker.style.left = Math.max(8, Math.min(window.innerWidth - 330, rect.left - 250)) + "px";
                emojiPicker.style.top = Math.max(8, Math.min(window.innerHeight - 440, rect.bottom + 6)) + "px";
            });
            reactions.append(addReaction);
            entry.append(reactions);
            messageList.append(entry);
        }
    }

    async function loadMessages() {
        try {
            const response = await fetch(API + "/api/messages", { cache: "no-store" });
            if (!response.ok) throw new Error("SERVER UNAVAILABLE");
            const data = await response.json();
            const reactions = data.reactions || {};
            renderMessages((data.messages || []).map(message => ({...message,reactions:reactions[message.id]||[]})));
        } catch {
            messageList.textContent = "COULD NOT CONTACT THE MESSAGE SERVER.";
        }
    }

    async function sendReaction(messageId, emoji) {
        try {
            const response = await fetch(API + "/api/messages/" + messageId + "/reactions", {
                method: "POST", headers: {"Content-Type":"application/json"},
                body: JSON.stringify({clientId:reactionClientId,emoji})
            });
            if (!response.ok) throw new Error("REACTION FAILED");
            await loadMessages();
        } catch { feedback.textContent = "COULD NOT SAVE REACTION."; }
    }
    emojiPicker.addEventListener("emoji-click", event => {
        if (activeReactionMessage === null) return;
        const messageId = activeReactionMessage;
        activeReactionMessage = null;
        emojiPicker.style.display = "none";
        sendReaction(messageId, event.detail.unicode);
    });
    document.addEventListener("click", event => {
        if (emojiPicker.style.display !== "none" && !emojiPicker.contains(event.target) && !event.target.closest(".guestbook-reaction-add")) {
            emojiPicker.style.display = "none";
            activeReactionMessage = null;
        }
    });
    window.addEventListener("resize", () => { emojiPicker.style.display = "none"; activeReactionMessage = null; });

    function initialiseTurnstile() {
        if (!window.turnstile || turnstileId !== null) return;
        turnstileId = window.turnstile.render(document.body, {
            sitekey: "0x4AAAAAAGbcae192LPwXuIk",
            size: "invisible",
            execution: "execute",
            callback: token => {
                turnstileToken = token;
                if (pendingSubmission) {
                    const submission = pendingSubmission;
                    pendingSubmission = null;
                    sendSubmission(submission);
                }
            },
            "expired-callback": () => {
                turnstileToken = "";
                if (pendingSubmission) {
                    pendingSubmission = null;
                    feedback.textContent = "BOT CHECK EXPIRED. PLEASE TRY AGAIN.";
                    submit.disabled = false;
                }
            },
            "error-callback": () => {
                turnstileToken = "";
                pendingSubmission = null;
                feedback.textContent = "BOT CHECK COULD NOT RUN. PLEASE REFRESH AND TRY AGAIN.";
                submit.disabled = false;
            }
        });
    }

    const turnstileWait = window.setInterval(() => {
        if (window.turnstile) {
            window.clearInterval(turnstileWait);
            initialiseTurnstile();
        }
    }, 150);
    window.setTimeout(() => window.clearInterval(turnstileWait), 15000);

    async function sendSubmission({ name, message }) {
        if (!turnstileToken || sending) return;
        sending = true;
        feedback.textContent = "TRANSMITTING...";
        try {
            const response = await fetch(API + "/api/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, message, turnstileToken })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || "TRANSMISSION FAILED.");
            messageInput.value = "";
            counter.textContent = "0 / 280";
            feedback.textContent = "MESSAGE RECEIVED. YOU ARE NOW PART OF THE ARCHIVE.";
            const latest = await fetch(API + "/api/messages", { cache: "no-store" }).then(r => r.json());
            const reactionData = latest.reactions || {};
            renderMessages((latest.messages || [data.message]).map(message => ({...message,reactions:reactionData[message.id]||[]})));
        } catch (error) {
            feedback.textContent = error.message;
        } finally {
            turnstileToken = "";
            sending = false;
            submit.disabled = false;
            if (window.turnstile && turnstileId !== null) window.turnstile.reset(turnstileId);
        }
    }

    form.addEventListener("submit", event => {
        event.preventDefault();
        if (sending || pendingSubmission) return;
        const name = nameInput.value.trim();
        const message = messageInput.value.trim();
        if (!name || !message) return;
        if (Array.from(name).length > 40) {
            feedback.textContent = "NAME TOO LONG. MAXIMUM 40 CHARACTERS.";
            return;
        }
        if (Array.from(message).length > 280) {
            feedback.textContent = "MESSAGE TOO LONG. MAXIMUM 280 CHARACTERS.";
            return;
        }
        if (turnstileId === null || !window.turnstile) {
            feedback.textContent = "BOT CHECK IS LOADING. PLEASE TRY AGAIN IN A MOMENT.";
            return;
        }
        submit.disabled = true;
        feedback.textContent = "RUNNING QUIET BOT CHECK...";
        pendingSubmission = { name, message };
        window.turnstile.execute(turnstileId);
    });
})();
