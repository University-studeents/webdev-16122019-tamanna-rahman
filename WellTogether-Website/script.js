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

// =================================
// MULTI-STEP BOOKING FORM
// =================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    const bookingSteps = document.querySelectorAll(".booking-step");
    const progressSteps = document.querySelectorAll(".progress-step");
    const bookingProgress = document.querySelector(".booking-progress");

    const bookingSession = document.getElementById("bookingSession");
    const bookingDate = document.getElementById("bookingDate");
    const bookingTime = document.getElementById("bookingTime");
    const bookingName = document.getElementById("bookingName");
    const bookingEmail = document.getElementById("bookingEmail");
    const bookingSuccess = document.getElementById("bookingSuccess");
    const newBooking = document.getElementById("newBooking");

    let currentStep = 1;

    // Prevent normal form submission

    bookingForm.noValidate = true;

    // Event information

    const scheduledEvents = {

        "mindful-monday": {
            date: "2026-12-14",
            time: "10:00"
        },

        "coffee-morning": {
            date: "2026-12-16",
            time: "11:00"
        },

        "wellbeing-workshop": {
            date: "2026-12-19",
            time: "14:00"
        }

    };

    // Prevent selection of past dates

    const today = new Date();

    const localToday =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    bookingDate.min = localToday;

    // Automatically set event dates and times

    function updateSession() {

        const selectedSession = bookingSession.value;

        bookingDate.readOnly = false;
        bookingTime.disabled = false;

        if (Object.hasOwn(scheduledEvents, selectedSession)) {

            const selectedEvent = scheduledEvents[selectedSession];

            bookingDate.value = selectedEvent.date;
            bookingTime.value = selectedEvent.time;

            bookingDate.readOnly = true;
            bookingTime.disabled = true;

        } else {

            bookingDate.value = "";
            bookingTime.value = "";

        }
    }

    bookingSession.addEventListener("change", updateSession);

    // Preselect a service or event from the URL

    const bookingParams = new URLSearchParams(window.location.search);

    const preselectedSession =
        bookingParams.get("event") ||
        bookingParams.get("service");

    if (preselectedSession) {

        const validSession = Array.from(bookingSession.options)
            .some(option => option.value === preselectedSession);

        if (validSession) {

            bookingSession.value = preselectedSession;
            updateSession();

        }
    }

    // Display the selected booking step

    function showBookingStep(step, moveFocus = true) {

        currentStep = step;

        bookingSteps.forEach(section => {

            const sectionStep = Number(section.dataset.step);

            section.hidden = sectionStep !== step;

        });

        progressSteps.forEach((item, index) => {

            const stepNumber = index + 1;

            item.classList.toggle("active", stepNumber === step);
            item.classList.toggle("completed", stepNumber < step);

            item.querySelector("span").textContent =
                stepNumber < step ? "✓" : stepNumber;

            item.removeAttribute("aria-current");

            if (stepNumber === step) {

                item.setAttribute("aria-current", "step");

            }

        });

        if (moveFocus) {

            const heading = bookingSteps[step - 1].querySelector("h2");

            heading.focus();

            bookingProgress.scrollIntoView({
                block: "nearest"
            });

        }
    }

    // Validate the current step

    function validateBookingStep(step) {

        const fields = bookingSteps[step - 1]
            .querySelectorAll("input, select");

        bookingSession.setCustomValidity("");
        bookingDate.setCustomValidity("");
        bookingName.setCustomValidity("");

        if (step === 1) {

            if (bookingDate.value &&
                bookingDate.value < localToday) {

                const eventSelected = Object.hasOwn(
                    scheduledEvents,
                    bookingSession.value
                );

                if (eventSelected) {

                    bookingSession.setCustomValidity(
                        "This event has already passed. Please select another session."
                    );

                } else {

                    bookingDate.setCustomValidity(
                        "Please select today or a future date."
                    );

                }
            }
        }

        if (step === 2 && !bookingName.value.trim()) {

            bookingName.setCustomValidity(
                "Please enter a valid name."
            );

        }

        for (const field of fields) {

            if (!field.reportValidity()) {

                return false;

            }
        }

        return true;
    }

    // Clear validation messages when editing

    bookingForm.addEventListener("input", event => {

        if (typeof event.target.setCustomValidity === "function") {

            event.target.setCustomValidity("");

        }
    });

    // Prepare booking review

    function updateBookingReview() {

        const selectedOption =
            bookingSession.options[bookingSession.selectedIndex];

        const formattedDate = new Date(
            bookingDate.value + "T12:00:00"
        ).toLocaleDateString("en-GB", {

            day: "numeric",
            month: "long",
            year: "numeric"

        });

        document.getElementById("reviewSession").textContent =
            selectedOption.textContent.trim();

        document.getElementById("reviewDate").textContent =
            formattedDate;

        document.getElementById("reviewTime").textContent =
            bookingTime.value;

        document.getElementById("reviewName").textContent =
            bookingName.value.trim();

        document.getElementById("reviewEmail").textContent =
            bookingEmail.value.trim();

    }

    // Continue buttons

    document.querySelectorAll(".booking-next").forEach(button => {

        button.addEventListener("click", () => {

            if (!validateBookingStep(currentStep)) {

                return;

            }

            if (currentStep === 2) {

                updateBookingReview();

            }

            showBookingStep(currentStep + 1);

        });

    });

    // Back buttons

    document.querySelectorAll(".booking-back").forEach(button => {

        button.addEventListener("click", () => {

            showBookingStep(currentStep - 1);

        });

    });

    // Confirm demonstration booking

    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        if (currentStep !== 3) {

            return;

        }

        bookingForm.hidden = true;
        bookingProgress.hidden = true;
        bookingSuccess.hidden = false;

        bookingSuccess.querySelector("h2").focus();

    });

    // Start another booking

    newBooking.addEventListener("click", () => {

        bookingForm.reset();

        bookingDate.readOnly = false;
        bookingTime.disabled = false;

        bookingForm.querySelectorAll("input, select").forEach(field => {

            field.setCustomValidity("");

        });

        bookingSuccess.hidden = true;
        bookingForm.hidden = false;
        bookingProgress.hidden = false;

        showBookingStep(1);

    });

    // Initialise booking form

    showBookingStep(1, false);

}

// ==================================
// COMMUNITY SUCCESS STORIES
// ==================================

const storyQuote = document.getElementById("storyQuote");
const storyName = document.getElementById("storyName");
const storyCounter = document.getElementById("storyCounter");
const previousStory = document.getElementById("previousStory");
const nextStory = document.getElementById("nextStory");

if (
    storyQuote &&
    storyName &&
    storyCounter &&
    previousStory &&
    nextStory
) {

    const communityStories = [
        {
            quote: "Joining a community coffee morning helped me feel less isolated and gave me something to look forward to.",
            name: "James, 67"
        },
        {
            quote: "Taking part in mindfulness activities helped me find a little calm during stressful university days.",
            name: "Sarah, 21"
        },
        {
            quote: "Meeting other people in my community reminded me that making time for my own wellbeing is important too.",
            name: "Emma, 37"
        }
    ];

    let currentStory = 0;

    function displayStory() {

        storyQuote.textContent =
            "“" + communityStories[currentStory].quote + "”";

        storyName.textContent =
            communityStories[currentStory].name +
            " — Illustrative community story";

        storyCounter.textContent =
            (currentStory + 1) + " / " + communityStories.length;
    }

    nextStory.addEventListener("click", function () {

        currentStory =
            (currentStory + 1) % communityStories.length;

        displayStory();
    });

    previousStory.addEventListener("click", function () {

        currentStory =
            (currentStory - 1 + communityStories.length)
            % communityStories.length;

        displayStory();
    });

    displayStory();
}

// ==================================
// CONTACT FORM
// ==================================

const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");
const anotherMessage = document.getElementById("anotherMessage");

if (contactForm && contactSuccess && anotherMessage) {

    const contactInputs = contactForm.querySelectorAll(
        "input[required], textarea[required]"
    );

    contactInputs.forEach(function (field) {

        field.addEventListener("input", function () {
            field.setCustomValidity("");
        });

    });

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let valid = true;

        contactInputs.forEach(function (field) {

            if (field.value.trim() === "") {

                field.setCustomValidity(
                    "Please complete this field."
                );

                valid = false;

            } else {

                field.setCustomValidity("");

            }

        });

        if (!valid || !contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;
        }

        contactForm.reset();

        contactForm.hidden = true;
        contactSuccess.hidden = false;
        contactSuccess.focus();

    });

    anotherMessage.addEventListener("click", function () {

        contactSuccess.hidden = true;
        contactForm.hidden = false;

        document.getElementById("contactName").focus();

    });

}
// Mobile hamburger navigation

{
    const menuButton = document.querySelector(".menu");
    const navigation = document.getElementById("nav");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", isOpen);

        });
    }
}