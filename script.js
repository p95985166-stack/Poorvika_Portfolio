
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuButton = document.getElementById("menu-button");

const navigation = document.getElementById("nav-links");


// Open and close the navigation menu

menuButton.addEventListener("click", function () {

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

    });

});


// =====================================
// 2. AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// =====================================
// 3. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");


const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


// Observe every reveal element

revealElements.forEach(function (element) {

    observer.observe(element);

});


// =====================================
// 4. ANIMATED HERO TEXT
// =====================================

const changingText = document.querySelector(".changing-text");

const words = [

    "Intelligent Solutions.",

    "Creative Applications.",

    "Meaningful Technology.",

    "Innovative Ideas."

];


let wordIndex = 0;


function changeHeroText() {

    if (!changingText) {
        return;
    }

    changingText.style.opacity = "0";

    setTimeout(function () {

        wordIndex = (wordIndex + 1) % words.length;

        changingText.textContent = words[wordIndex];

        changingText.style.opacity = "1";

    }, 400);

}


// Change the hero text every 3 seconds

if (changingText) {

    changingText.style.transition = "opacity 0.4s ease";

    setInterval(changeHeroText, 3000);

}
