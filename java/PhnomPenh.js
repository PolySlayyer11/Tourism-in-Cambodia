document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("ppSearch");
  const category = document.getElementById("ppCategory");
  const grid = document.getElementById("ppGrid");
  const result = document.getElementById("ppResult");
  const empty = document.getElementById("ppEmpty");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".pp-card"));

  function filterCards() {
    const term = (search?.value || "").trim().toLowerCase();
    const selected = category?.value || "all";
    let count = 0;
    cards.forEach(card => {
      const matchesText = card.textContent.toLowerCase().includes(term);
      const matchesCategory = selected === "all" || card.dataset.category === selected;
      const visible = matchesText && matchesCategory;
      card.hidden = !visible;
      if (visible) count++;
    });
    if (result) result.textContent = `Showing ${count} of ${cards.length} attractions`;
    if (empty) empty.hidden = count !== 0;
  }

  search?.addEventListener("input", filterCards);
  category?.addEventListener("change", filterCards);

  cards.forEach(card => {
    const more = card.querySelector(".pp-more");
    if (!more) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pp-read-more";
    button.textContent = "Read more";
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const expanded = card.classList.toggle("expanded");
      button.textContent = expanded ? "Read less" : "Read more";
      button.setAttribute("aria-expanded", String(expanded));
    });
    more.insertAdjacentElement("afterend", button);
  });

  filterCards();
});
