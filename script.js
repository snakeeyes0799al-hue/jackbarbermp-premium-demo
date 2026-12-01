
// JACKBARBERMP — Website interactions

document.addEventListener("DOMContentLoaded", () => {

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const selector = link.getAttribute("href");
            const target = document.querySelector(selector);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // Minimum appointment date: today
    const dateInput = document.getElementById("appointmentDate");

    if (dateInput) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;
    }


    // Service buttons automatically select the chosen service
    document.querySelectorAll("[data-service]").forEach(button => {
        button.addEventListener("click", () => {
            const serviceSelect = document.getElementById("service");

            if (serviceSelect) {
                serviceSelect.value = button.dataset.service;
            }
        });
    });


    // WhatsApp booking demonstration
    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {
        bookingForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = document.getElementById("customerName").value.trim();
            const phone = document.getElementById("customerPhone").value.trim();
            const service = document.getElementById("service").value;
            const date = document.getElementById("appointmentDate").value;
            const time = document.getElementById("appointmentTime").value;
            const notes = document.getElementById("notes").value.trim();

            if (!name || !phone || !service || !date || !time) {
                alert("Please complete all required booking details.");
                return;
            }

            const selectedDate = new Date(date + "T00:00:00");
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                alert("Please choose today or a future appointment date.");
                return;
            }

            const message = [
                "Hello Jackbarbermp!",
                "",
                "I would like to enquire about an appointment.",
                "",
                "Name: " + name,
                "My phone: " + phone,
                "Service: " + service,
                "Preferred date: " + date,
                "Preferred time: " + time,
                "Additional requests: " + (notes || "None"),
                "",
                "Please confirm availability and the actual service price.",
                "",
                "I understand this is an appointment request, not a confirmed booking."
            ].join("\n");

            // DEMO CONTACT NUMBER — confirm with the business before launch.
            const whatsappNumber = "254734286679";

            const whatsappURL =
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(message);

            window.open(whatsappURL, "_blank", "noopener,noreferrer");
        });
    }


    // Scroll reveal animation
    const revealElements = document.querySelectorAll(
        ".service-card, .about-image, .about-content, .gallery-item"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }

});
