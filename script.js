
// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to Kenrix L. Cabarliza's Personal Website!");
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Button interaction
const button = document.querySelector(".btn");

button.addEventListener("click", function() {
    console.log("Welcome to my personal portfolio!");
});
