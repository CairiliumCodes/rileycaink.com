
// =====================================
// RILEYCAINK.COM
// SYSTEM INTERACTION MODULE
// =====================================

const menuItems = document.querySelectorAll(".menu-item");
const output = document.getElementById("output-text");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        const message = item.dataset.message;

        output.textContent = "";

        let index = 0;

        // Simulate terminal typing
        const typing = setInterval(() => {

            output.textContent += message[index];

            index++;

            if (index >= message.length) {
                clearInterval(typing);
            }

        }, 25);

    });

});

// Welcome message

console.log(
    "%cRILEYCAINK.COM",
    "color: #55ff55; font-size: 25px; font-weight: bold;"
);

console.log(
    "%cYou weren't supposed to be looking in here.",
    "color: #38d938; font-size: 12px;"
);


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
            const author = document.createElement("strong");
            author.textContent = item.name + ":";
            const message = document.createElement("p");
            message.textContent = item.message;
            const date = document.createElement("time");
            date.dateTime = item.created_at;
            date.textContent = new Date(item.created_at).toLocaleString();
            entry.append(author, message, date);
            messageList.append(entry);
        }
    }

    async function loadMessages() {
        try {
            const response = await fetch(API + "/api/messages", { cache: "no-store" });
            if (!response.ok) throw new Error("SERVER UNAVAILABLE");
            const data = await response.json();
            renderMessages(data.messages || []);
        } catch {
            messageList.textContent = "COULD NOT CONTACT THE MESSAGE SERVER.";
        }
    }

    function initialiseTurnstile() {
        if (!window.turnstile || turnstileId !== null) return;
        turnstileId = window.turnstile.render("#guestbook-turnstile", {
            sitekey: "0x4AAAAAAGbcae192LPwXuIk",
            callback: token => { turnstileToken = token; },
            "expired-callback": () => { turnstileToken = ""; },
            "error-callback": () => { turnstileToken = ""; }
        });
    }
    const turnstileWait = window.setInterval(() => {
        if (window.turnstile) {
            window.clearInterval(turnstileWait);
            initialiseTurnstile();
        }
    }, 150);
    window.setTimeout(() => window.clearInterval(turnstileWait), 15000);

    form.addEventListener("submit", async event => {
        event.preventDefault();
        const name = nameInput.value.trim();
        const message = messageInput.value.trim();
        if (!name || !message) return;
        if (Array.from(message).length > 280) {
            feedback.textContent = "MESSAGE TOO LONG. MAXIMUM 280 CHARACTERS.";
            return;
        }
        if (!turnstileToken) {
            feedback.textContent = "PLEASE COMPLETE THE BOT CHECK FIRST.";
            return;
        }
        submit.disabled = true;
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
            renderMessages([data.message, ...(await fetch(API + "/api/messages", { cache: "no-store" }).then(r => r.json())).messages.filter(m => m.id !== data.message.id)]);
            turnstileToken = "";
            if (window.turnstile && turnstileId !== null) window.turnstile.reset(turnstileId);
        } catch (error) {
            feedback.textContent = error.message;
            turnstileToken = "";
            if (window.turnstile && turnstileId !== null) window.turnstile.reset(turnstileId);
        } finally {
            submit.disabled = false;
        }
    });
})();
