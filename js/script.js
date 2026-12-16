
// MOBILE NAVIGATION MENU

function toggleMenu() {
    const nav = document.getElementById("navLinks");

    if (nav) {
        nav.classList.toggle("show");
    }
}

// AUTOMATIC COPYRIGHT YEAR

document.addEventListener("DOMContentLoaded", function () {
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll("#navLinks a");
    const nav = document.getElementById("navLinks");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (nav) {
                nav.classList.remove("show");
            }
        });
    });
});

