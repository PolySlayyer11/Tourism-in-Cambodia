// =========================================
// PHNOM PENH PAGE JAVASCRIPT
// Search, category filter, and Read More
// =========================================

document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("phnomSearch");
    const categorySelect = document.getElementById("phnomCategory");
    const grid = document.getElementById("phnomGrid");
    const resultText = document.getElementById("phnomResult");
    const emptyMessage = document.getElementById("phnomEmpty");

    // Stop safely if this script is loaded on a different page.
    if (!searchInput || !categorySelect || !grid || !resultText || !emptyMessage) return;

    const cards = Array.from(grid.querySelectorAll(".phnom-card"));

    // Read More / Read Less buttons
    cards.forEach(function (card) {
        const button = card.querySelector(".phnom-read-btn");
        const details = card.querySelector(".phnom-details");

        if (!button || !details) return;

        button.addEventListener("click", function () {
            const isExpanded = details.classList.toggle("show");
            button.textContent = isExpanded ? "Read Less" : "Read More";
            button.setAttribute("aria-expanded", String(isExpanded));
        });
    });

    // Search and category filtering
    function filterAttractions() {
        const keyword = searchInput.value.trim().toLowerCase();
        const selectedCategory = categorySelect.value;
        let visibleCount = 0;

        cards.forEach(function (card) {
            const searchableText = card.textContent.toLowerCase();
            const category = card.dataset.category;
            const matchesKeyword = searchableText.includes(keyword);
            const matchesCategory = selectedCategory === "all" || category === selectedCategory;
            const isVisible = matchesKeyword && matchesCategory;

            card.hidden = !isVisible;
            if (isVisible) visibleCount++;
        });

        resultText.textContent = `Showing ${visibleCount} of ${cards.length} attractions`;
        emptyMessage.hidden = visibleCount !== 0;
    }

    searchInput.addEventListener("input", filterAttractions);
    categorySelect.addEventListener("change", filterAttractions);
    filterAttractions();
});
