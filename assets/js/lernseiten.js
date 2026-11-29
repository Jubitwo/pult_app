// Filter für die Lernseiten: nach Fach oder nur Spiele. Ohne JavaScript bleibt
// alles sichtbar und die Filter springen als normale Anker zum jeweiligen Fach.
(() => {
  const filters = document.querySelectorAll(".ls-filter");
  const subjects = document.querySelectorAll(".ls-subject");
  if (!filters.length || !subjects.length) return;

  const show = (key) => {
    subjects.forEach((subject) => {
      let any = false;
      subject.querySelectorAll(".ls-topic").forEach((topic) => {
        let visible = 0;
        topic.querySelectorAll(".ls-card").forEach((card) => {
          const on = key === "alle" || key === subject.dataset.fach || (key === "spiele" && card.dataset.spiel);
          card.hidden = !on;
          if (on) visible++;
        });
        topic.hidden = visible === 0;
        if (visible) any = true;
      });
      subject.hidden = !any;
    });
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
  if ([...filters].some((f) => f.dataset.filter === start)) show(start);
})();
