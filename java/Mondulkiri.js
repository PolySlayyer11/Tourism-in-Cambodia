
document.addEventListener("DOMContentLoaded", function () {

    const cards = [...document.querySelectorAll(".md-card")];

    const search = document.getElementById("md-search");

    const filterButtons = [
        ...document.querySelectorAll(".md-filters button")
    ];

    const count = document.getElementById("md-count");

    const empty = document.getElementById("md-empty");

    let activeFilter = "all";


    // SEARCH AND FILTER
    function updateCards() {

        const term = search.value.trim().toLowerCase();

        let visible = 0;

        cards.forEach(card => {

            const categoryMatch =
                activeFilter === "all" ||
                card.dataset.category === activeFilter;

            const textMatch =
                card.textContent.toLowerCase().includes(term);

            const show = categoryMatch && textMatch;

            card.hidden = !show;

            if (show) {
                visible++;
            }

        });

        count.textContent =
            `Showing ${visible} of ${cards.length} places`;

        empty.hidden = visible !== 0;

    }


    // SEARCH INPUT
    search.addEventListener("input", updateCards);


    // FILTER BUTTONS
    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            activeFilter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.toggle("active", item === button);
            });

            updateCards();

        });

    });


    // READ MORE / READ LESS
    document.querySelectorAll(".md-read").forEach(button => {

        button.addEventListener("click", function () {

            const card = button.closest(".md-card");

            const expanded = card.classList.toggle("expanded");

            button.textContent =
                expanded ? "Read Less" : "Read More";

        });

    });


    updateCards();

});
