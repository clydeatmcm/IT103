/* Topic 4 final solution: Tailwind CSS and Vanilla JS, worksheets 16-23.
   Labels such as W22-T3 match the tasks listed in TASK_MAP.md. */

/* W16-T1 / W22-T1: Keep the same project data and hooks used in Topic 3. */
const search = document.querySelector("#project-search");
const category = document.querySelector("#project-category");
const featured = document.querySelector("#featured-only");
const items = [...document.querySelectorAll(".project-item")];
const count = document.querySelector("#project-count");
const empty = document.querySelector("#project-empty");

function applyFilters() {
  /* W22-T2: Ignore extra outside spaces and differences in letter case. */
  const query = search.value.trim().toLowerCase();
  let visibleCount = 0;

  for (const item of items) {
    const text = [item.dataset.title, item.dataset.description, item.dataset.technologies]
      .join(" ")
      .toLowerCase();
    const textMatches = text.includes(query);

    /* W22-T3: All three conditions must pass for a project to stay visible. */
    const categoryMatches = category.value === "all" || item.dataset.category === category.value;
    const featuredMatches = !featured.checked || item.dataset.featured === "true";

    /* W22-T4 / W23-T5: Hide the outside item. Start fresh every time so removing
       a filter brings matching projects back. Never use Boolean("false"). */
    item.hidden = !(textMatches && categoryMatches && featuredMatches);
    if (!item.hidden) visibleCount += 1;
  }

  /* W22-T5: Use textContent for the count and show help when nothing matches. */
  count.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
  empty.hidden = visibleCount !== 0;
}

/* W22-T2 / W22-T3: React as the visitor types or changes either filter. */
search.addEventListener("input", applyFilters);
category.addEventListener("change", applyFilters);
featured.addEventListener("change", applyFilters);

/* W21-T5 / W22-T6: Reset every control together. Keep focus on the reset button;
   the polite result count announces the update without a focus jump. */
document.querySelector("#clear-filters").addEventListener("click", () => {
  search.value = "";
  category.value = "all";
  featured.checked = false;
  applyFilters();
});
applyFilters();

/* W17-T2: A real button opens the phone menu. Tailwind styles it;
   plain JavaScript changes its visibility and accessible state. */
const menuButton = document.querySelector("#menu-toggle");
const menu = document.querySelector("#portfolio-menu");
const desktop = window.matchMedia("(min-width: 768px)");

function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
}

function syncMenu() {
  const focusInside = menu.contains(document.activeElement);
  const buttonFocused = document.activeElement === menuButton;
  setMenu(desktop.matches);
  if (!desktop.matches && focusInside) menuButton.focus();
  if (desktop.matches && buttonFocused) menu.querySelector("a").focus();
}

menuButton.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a") && !desktop.matches) {
    setMenu(false);
    /* W23-T4: Send focus to the section the visitor chose. */
    const target = document.querySelector(event.target.closest("a").getAttribute("href"));
    target?.focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !desktop.matches && !menu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});
desktop.addEventListener("change", syncMenu);
/* Show a usable menu if JavaScript is unavailable; collapse it only after setup. */
menuButton.hidden = false;
syncMenu();

/* W23-T6: The CDN is for classroom use. README.md explains static production CSS. */
