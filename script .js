const text = [
    "Aspiring Software Engineer",
    "C++ Developer",
    "Python Developer",
    "AI Enthusiast"
];

let index = 0;
let charIndex = 0;
let current = "";
let isDeleting = false;

function typeEffect() {

    current = text[index];

    if (!isDeleting) {

        document.getElementById("typing").textContent =
            current.substring(0, charIndex++);

        if (charIndex > current.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        document.getElementById("typing").textContent =
            current.substring(0, charIndex--);

        if (charIndex < 0) {
            isDeleting = false;
            index = (index + 1) % text.length;
            charIndex = 0;
        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}

typeEffect();