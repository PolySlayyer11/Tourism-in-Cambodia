
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // GET HTML ELEMENTS
    // =====================================

    const searchInput = document.getElementById("md-search");

    const filterButtons = document.querySelectorAll(
        ".md-filters button"
    );

    const cards = document.querySelectorAll(
        ".md-card"
    );

    const countText = document.getElementById("md-count");

    const emptyMessage = document.getElementById("md-empty");


    // =====================================
    // CURRENT FILTER
    // =====================================

    let currentFilter = "all";


    // =====================================
    // SEARCH AND FILTER FUNCTION
    // =====================================

    function filterPlaces() {

        const searchText = searchInput.value
            .toLowerCase()
            .trim();

        let visibleCount = 0;


        cards.forEach(function (card) {

            const category = card.dataset.category;

            const cardText = card.textContent.toLowerCase();

            const matchesCategory =
                currentFilter === "all" ||
                category === currentFilter;

            const matchesSearch =
                cardText.includes(searchText);

            const shouldShow =
                matchesCategory && matchesSearch;


            if (shouldShow) {

                card.style.display = "";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });


        // Update result count

        countText.textContent =
            "Showing " + visibleCount +
            " of " + cards.length + " places";


        // Show or hide no-result message

        if (visibleCount === 0) {

            emptyMessage.hidden = false;

        } else {

            emptyMessage.hidden = true;

        }


        // Hide region headings when their region has no visible cards

        document.querySelectorAll(
            ".md-region-heading"
        ).forEach(function (heading) {

            let nextElement = heading.nextElementSibling;

            let hasVisibleCard = false;

            while (
                nextElement &&
                !nextElement.classList.contains("md-region-heading")
            ) {

                if (
                    nextElement.classList.contains("md-card") &&
                    nextElement.style.display !== "none"
                ) {

                    hasVisibleCard = true;
                    break;

                }

                nextElement = nextElement.nextElementSibling;

            }

            heading.style.display =
                hasVisibleCard ? "" : "none";

        });

    }


    // =====================================
    // FILTER BUTTONS
    // =====================================

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove active class from all buttons

            filterButtons.forEach(function (item) {

                item.classList.remove("active");

            });


            // Add active class to selected button

            button.classList.add("active");


            // Update filter

            currentFilter = button.dataset.filter;


            // Apply filters

            filterPlaces();

        });

    });


    // =====================================
    // SEARCH INPUT
    // =====================================

    searchInput.addEventListener(
        "input",
        filterPlaces
    );


    // =====================================
    // READ MORE / READ LESS
    // =====================================

    document.querySelectorAll(".md-read").forEach(
        function (button) {

            button.addEventListener("click", function () {

                const cardBody = button.closest(
                    ".md-card-body"
                );

                const extraText = cardBody.querySelector(
                    ".md-extra"
                );


                if (extraText.classList.contains("show")) {

                    // Hide extra description

                    extraText.classList.remove("show");

                    button.textContent = "Read More";

                } else {

                    // Show extra description

                    extraText.classList.add("show");

                    button.textContent = "Read Less";

                }

            });

        }
    );


    // =====================================
    // INITIALIZE PAGE
    // =====================================

    filterPlaces();

});
