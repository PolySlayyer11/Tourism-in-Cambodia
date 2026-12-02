document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("placeSearch");
  const filter = document.getElementById("placeFilter");
  const grid = document.getElementById("placeGrid");
  const count = document.getElementById("resultCount");
  const noResults = document.getElementById("noResults");
  if (!grid) return;

  const cards = [...grid.querySelectorAll(".place-card")];

  function updatePlaces() {
    const term = (search?.value || "").trim().toLowerCase();
    const area = filter?.value || "all";
    let visible = 0;
    cards.forEach(card => {
      const searchable = `${card.dataset.search || ""} ${card.textContent}`.toLowerCase();
      const matchesText = searchable.includes(term);
      const matchesArea = area === "all" || card.dataset.area === area;
      const show = matchesText && matchesArea;
      card.hidden = !show;
      if (show) visible++;
    });
    if (count) count.textContent = `${visible} ${visible === 1 ? "place" : "places"}`;
    if (noResults) noResults.hidden = visible > 0;
  }

  search?.addEventListener("input", updatePlaces);
  filter?.addEventListener("change", updatePlaces);

  document.querySelectorAll(".more-btn").forEach(button => {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const card = button.closest(".place-card");
      if (!card) return;
      const expanded = card.classList.toggle("expanded");
      button.textContent = expanded ? "Read less" : "Read more";
      button.setAttribute("aria-expanded", String(expanded));
    });
  });

  updatePlaces();
});
