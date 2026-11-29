// Fächer-Filter für die Lernseiten. Ohne JavaScript bleiben alle Fächer sichtbar
// und die Filter springen als normale Anker zum jeweiligen Fach.
(() => {
  const filters = document.querySelectorAll(".ls-filter");
  const subjects = document.querySelectorAll(".ls-subject");
  if (!filters.length || !subjects.length) return;

  const show = (key) => {
    subjects.forEach((s) => { s.hidden = key !== "alle" && s.dataset.fach !== key; });
    filters.forEach((f) => {
      if (f.dataset.filter === key) f.setAttribute("aria-current", "true");
      else f.removeAttribute("aria-current");
    });
  };

  filters.forEach((f) => {
    f.addEventListener("click", (event) => {
      event.preventDefault();
      const key = f.dataset.filter;
      show(key);
      try { history.replaceState(null, "", key === "alle" ? location.pathname : `#${key}`); } catch (_) {}
    });
  });

  const start = location.hash.slice(1);
  if ([...subjects].some((s) => s.dataset.fach === start)) show(start);
})();
