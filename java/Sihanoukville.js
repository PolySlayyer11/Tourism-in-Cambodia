document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("placeSearch");
  const category = document.getElementById("placeCategory");
  const cards = [...document.querySelectorAll(".place-card")];
  const count = document.getElementById("placeCount");
  const noResults = document.getElementById("noResults");

  function filterPlaces() {
    const term = search.value.trim().toLowerCase();
    const selected = category.value;
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.dataset.name.toLowerCase().includes(term);
      const matchesCategory = selected === "all" || card.dataset.category === selected;
      const show = matchesText && matchesCategory;
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = `${visible} ${visible === 1 ? "place" : "places"}`;
    noResults.hidden = visible !== 0;
  }

  search.addEventListener("input", filterPlaces);
  category.addEventListener("change", filterPlaces);

  document.querySelectorAll(".read-more").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".place-card");
      card.classList.toggle("expanded");
      button.textContent = card.classList.contains("expanded") ? "Read less" : "Read more";
    });
  });
});
