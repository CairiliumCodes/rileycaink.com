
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
