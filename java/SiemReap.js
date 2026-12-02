// =============================================
// DISCOVER CAMBODIA - SIEM REAP JAVASCRIPT
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // 1. SELECT HTML ELEMENTS
    // =========================================

    const searchInput = document.getElementById("siemSearch");
    const categorySelect = document.getElementById("siemCategory");
    const attractionCards = document.querySelectorAll("#siemGrid .siem-card");
    const resultText = document.getElementById("siemResult");
    const emptyMessage = document.getElementById("siemEmpty");

    if (!searchInput || !categorySelect || !resultText || !emptyMessage) {
        return;
    }

    // =========================================
    // 2. SEARCH AND FILTER FUNCTION
    // =========================================

    function filterAttractions() {
        const searchText = searchInput.value.toLowerCase().trim();
        const selectedCategory = categorySelect.value;
        let visibleCount = 0;

        attractionCards.forEach(function (card) {
            const title = card.querySelector("h4")?.textContent.toLowerCase() ?? "";
            const description = card.querySelector("p")?.textContent.toLowerCase() ?? "";
            const detailsText = card.querySelector(".siem-details")?.textContent.toLowerCase() ?? "";
            const category = card.dataset.category;

            const matchesSearch =
                title.includes(searchText) ||
                description.includes(searchText) ||
                detailsText.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            if (matchesSearch && matchesCategory) {
                card.classList.remove("hidden");
                visibleCount++;
            } else {
                card.classList.add("hidden");
            }
        });

        // =====================================
        // 3. DISPLAY SEARCH RESULTS
        // =====================================

        resultText.textContent =
            "Showing " + visibleCount +
            " of " + attractionCards.length +
            " attractions";

        // =====================================
        // 4. DISPLAY NO RESULTS MESSAGE
        // =====================================

        emptyMessage.hidden = visibleCount !== 0;
    }

    // =========================================
    // 5. SEARCH & CATEGORY FILTER EVENTS
    // =========================================

    searchInput.addEventListener("input", filterAttractions);
    categorySelect.addEventListener("change", filterAttractions);

    // =========================================
    // 6. READ MORE / READ LESS FUNCTION
    // =========================================

    attractionCards.forEach(function (card) {
        const details = card.querySelector(".siem-details");
        if (!details) {
            return;
        }

        const button = document.createElement("button");
        button.type = "button";
        button.className = "siem-read-btn";
        button.textContent = "Read More";
        button.setAttribute("aria-expanded", "false");

        card.appendChild(button);

        button.addEventListener("click", function () {
            const isOpen = details.classList.toggle("show");
            button.textContent = isOpen ? "Read Less" : "Read More";
            button.setAttribute("aria-expanded", String(isOpen));
        });
    });

    // =========================================
    // 7. INITIALIZE PAGE
    // =========================================

    filterAttractions();
});
