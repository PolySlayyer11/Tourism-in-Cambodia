document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("placeSearch");
  const category = document.getElementById("placeCategory");
  const grid = document.getElementById("placesGrid");
  const count = document.getElementById("placeCount");
  const noResults = document.getElementById("noResults");
  if (!grid) return;

  const cards = [...grid.querySelectorAll(".place-card")];

  function filterPlaces() {
    const term = (search?.value || "").trim().toLowerCase();
    const selected = category?.value || "all";
    let visible = 0;
    cards.forEach(card => {
      const searchable = `${card.dataset.name || ""} ${card.textContent}`.toLowerCase();
      const matchesText = searchable.includes(term);
      const matchesCategory = selected === "all" || card.dataset.category === selected;
      const show = matchesText && matchesCategory;
      card.hidden = !show;
      if (show) visible++;
    });
    if (count) count.textContent = `${visible} ${visible === 1 ? "place" : "places"}`;
    if (noResults) noResults.hidden = visible !== 0;
  }

  search?.addEventListener("input", filterPlaces);
  category?.addEventListener("change", filterPlaces);

  document.querySelectorAll(".read-more").forEach(button => {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const card = button.closest(".place-card");
      if (!card) return;
      const expanded = card.classList.toggle("expanded");
      button.textContent = expanded ? "Read less" : "Read more";
      button.setAttribute("aria-expanded", String(expanded));
    });
  });

  filterPlaces();
});
