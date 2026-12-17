/* TOPIC 3 FINAL SOLUTION: Worksheets 11-15. Task labels match the worksheet instructions. */
// Your portfolio behavior belongs in this file.
/* W13-T2: Find the search box and collect the project cards. */
const search = document.querySelector("#project-search");
const items = [...document.querySelectorAll(".project-item")];
function applyFilters() {
  /* W13-T3: Remove extra spaces and ignore uppercase and lowercase differences. */
  const query = search.value.trim().toLowerCase();
  /* W14-T4: Read the checkbox and compare the saved text with the string true. */
  const featuredOnly = document.querySelector("#featured-only").checked;
  const isFeatured = (item) => item.dataset.featured === "true";
  const matches = [];
  for (const item of items) {
    /* W13-T4: Search the title, description, and tools. Start fresh on every search. */
    const text = [item.dataset.title, item.dataset.description, item.dataset.technologies]
      .join(" ")
      .toLowerCase();
    item.hidden = !text.includes(query);
  }
  /* W14-T2: Keep cards that match the category. All categories adds no restriction. */
  const category = document.querySelector("#project-category").value;
  for (const item of items) {
    const categoryMatches = category === "all" || item.dataset.category === category;
    item.hidden = item.hidden || !categoryMatches;
  }
  for (const item of items) {
    /* W14-T5: Keep a card only when it passes search, category, and featured filters. */
    const featuredMatches = !featuredOnly || isFeatured(item);
    /* W15-T6: Keep previous filter results. Do not show a card that failed another filter. */
    item.hidden = item.hidden || !featuredMatches;
    if (!item.hidden) matches.push(item);
  }
  /* W15-T1: Show how many cards are visible after filtering. */
  document.querySelector("#project-count").textContent = matches.length + " projects";
  /* W15-T2: Show helpful text only when there are no matching cards. */
  document.querySelector("#project-empty").hidden = matches.length !== 0;
}
/* W13-T5: Run the filters when the visitor types and once when the page opens. */
search.addEventListener("input", applyFilters);
applyFilters();
/* W14-T6: Run the filters when the dropdown or checkbox changes. */
document.querySelector("#project-category").addEventListener("change", applyFilters);
document.querySelector("#featured-only").addEventListener("change", applyFilters);
/* W15-T3: Clear the text, dropdown, and checkbox, then show all projects again. */
document.querySelector("#clear-filters").addEventListener("click", () => {
  search.value = "";
  document.querySelector("#project-category").value = "all";
  document.querySelector("#featured-only").checked = false;
  applyFilters();
});
