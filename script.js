
const whatsappNumber = "2349138367952";

// WHATSAPP SERVICE BUTTONS
const whatsappButtons = document.querySelectorAll(".whatsapp-btn");

whatsappButtons.forEach(button => {

    const service = button.dataset.service;

    const message = `Hello PrimeText Services, I need assistance with ${service}. Please provide more information.`;

    button.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    button.target = "_blank";
    button.rel = "noopener";

});

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    menuToggle.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";

});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";

    });

});

// SERVICE SEARCH
const searchInput = document.getElementById("searchInput");
const serviceCards = document.querySelectorAll(".service-card");
const noResults = document.getElementById("noResults");

let activeFilter = "all";

function filterServices() {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    serviceCards.forEach(card => {

        const category = card.dataset.category;

        const cardText = card.textContent.toLowerCase();

        const matchesSearch = cardText.includes(searchText);

        const matchesCategory =
            activeFilter === "all" || category === activeFilter;

        if (matchesSearch && matchesCategory) {

            card.hidden = false;
            visibleCount++;

        } else {

            card.hidden = true;

        }

    });

    noResults.hidden = visibleCount > 0;

}

searchInput.addEventListener("input", filterServices);

// SERVICE CATEGORY FILTER
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        filterServices();

    });

});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();
