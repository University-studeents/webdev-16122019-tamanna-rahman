// Pause and resume botanical animation

const bloomButton = document.getElementById("bloomToggle");
const bloomFlower = document.querySelector(".botanical-bloom");

if (bloomButton && bloomFlower) {
    bloomButton.addEventListener("click", () => {
        const paused = bloomFlower.classList.toggle("is-paused");

        bloomButton.textContent = paused ? "▶" : "❚❚";

        const label = paused ? "Resume animation" : "Pause animation";

        bloomButton.setAttribute("aria-label", label);
        bloomButton.title = label;
    });
}
// =================================
// SERVICES SEARCH AND FILTERING
// =================================

const serviceSearch = document.getElementById("serviceSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");
const serviceResults = document.getElementById("serviceResults");
const noServices = document.getElementById("noServices");

let selectedCategory = "all";

function filterServices() {

    const searchTerm = serviceSearch.value
        .toLowerCase()
        .trim();

    let visibleCount = 0;

    serviceCards.forEach(card => {

        const category = card.dataset.category;
        const content = (
    card.textContent + " " +
    (card.dataset.keywords || "")
).toLowerCase();

        const matchesSearch = content.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const isVisible =
            matchesSearch && matchesCategory;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleCount++;
        }
    });

    noServices.hidden = visibleCount !== 0;

    serviceResults.textContent =
        `Showing ${visibleCount} of ${serviceCards.length} services`;
}

// Live search

if (serviceSearch) {

    serviceSearch.addEventListener("input", filterServices);

    // Category buttons

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            filterServices();
        });
    });

    filterServices();
}

// =================================
// EVENTS DATE FILTERING
// =================================

const eventDate = document.getElementById("eventDate");
const resetEvents = document.getElementById("resetEvents");
const eventCards = document.querySelectorAll(".event-card");
const eventResults = document.getElementById("eventResults");
const noEvents = document.getElementById("noEvents");

function filterEvents() {

    const selectedDate = eventDate.value;
    let visibleEvents = 0;

    eventCards.forEach(card => {

        const cardDate = card.dataset.date;

        const matchesDate =
            selectedDate === "" ||
            cardDate === selectedDate;

        card.hidden = !matchesDate;

        if (matchesDate) {
            visibleEvents++;
        }
    });

    noEvents.hidden = visibleEvents !== 0;

    eventResults.textContent =
        `Showing ${visibleEvents} of ${eventCards.length} events`;
}

// Calendar interaction

if (eventDate && resetEvents && eventResults && noEvents) {

    eventDate.addEventListener("change", filterEvents);

    // Reset date filter

    resetEvents.addEventListener("click", () => {

        eventDate.value = "";

        filterEvents();
    });

    // Display all events when the page loads

    filterEvents();
}
