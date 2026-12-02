document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("placeSearch");
  const filter = document.getElementById("placeFilter");
  const cards = [...document.querySelectorAll(".place-card")];
  const count = document.getElementById("resultCount");
  const noResults = document.getElementById("noResults");

  function updatePlaces() {
    const term = search.value.trim().toLowerCase();
    const area = filter.value;
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.dataset.search.includes(term);
      const matchesArea = area === "all" || card.dataset.area === area || (area === "nature" && card.dataset.area === "nature");
      const show = matchesText && matchesArea;
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = `${visible} ${visible === 1 ? "place" : "places"}`;
    noResults.hidden = visible > 0;
  }
  search.addEventListener("input", updatePlaces);
  filter.addEventListener("change", updatePlaces);

  document.querySelectorAll(".more-btn").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".place-card");
      card.classList.toggle("expanded");
      button.textContent = card.classList.contains("expanded") ? "Read less" : "Read more";
    });
  });
});
