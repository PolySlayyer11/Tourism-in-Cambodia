document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("siemSearch");
  const category = document.getElementById("siemCategory");
  const grid = document.getElementById("siemGrid");
  const result = document.getElementById("siemResult");
  const empty = document.getElementById("siemEmpty");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".siem-card"));

  function filterCards() {
    const term = (search?.value || "").trim().toLowerCase();
    const selected = category?.value || "all";
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.textContent.toLowerCase().includes(term);
      const matchesCategory = selected === "all" || card.dataset.category === selected;
      const show = matchesText && matchesCategory;
      card.hidden = !show;
      if (show) visible++;
    });
    if (result) result.textContent = `Showing ${visible} of ${cards.length} attractions`;
    if (empty) empty.hidden = visible !== 0;
  }

  search?.addEventListener("input", filterCards);
  category?.addEventListener("change", filterCards);

  // Add accessible Read more / Read less controls to cards with extra details.
  cards.forEach(card => {
    const details = card.querySelector(".siem-details");
    if (!details) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "siem-read-more";
    button.textContent = "Read more";
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const expanded = card.classList.toggle("expanded");
      button.textContent = expanded ? "Read less" : "Read more";
      button.setAttribute("aria-expanded", String(expanded));
    });
    details.insertAdjacentElement("afterend", button);
  });
  filterCards();
});
