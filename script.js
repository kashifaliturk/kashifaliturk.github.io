// Theme Toggle (persisted in localStorage)
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("kt-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
}

themeBtn?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("kt-theme", next);
});

// Benchmark Category Filter
document.querySelectorAll("[data-bench-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-bench-filter");
    document.querySelectorAll("[data-bench-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".bench-table tbody tr").forEach((row) => {
      const cat = row.getAttribute("data-cat");
      row.hidden = filter !== "all" && cat !== filter;
    });
  });
});

// Open-Source Artifacts Tab Filter
document.querySelectorAll("[data-art-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const group = btn.getAttribute("data-art-filter");
    document.querySelectorAll("[data-art-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll("#artifacts-grid .artifact-card").forEach((card) => {
      card.hidden = card.getAttribute("data-group") !== group;
    });
  });
});

// One-Click BibTeX Toggle & Copy
document.querySelectorAll("[data-bib]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const targetId = btn.getAttribute("data-bib");
    const pre = document.getElementById(targetId);
    if (!pre) return;
    pre.hidden = !pre.hidden;
    try {
      await navigator.clipboard.writeText(pre.textContent.trim());
      const orig = btn.textContent;
      btn.textContent = "Copied BibTeX!";
      setTimeout(() => (btn.textContent = orig), 1600);
    } catch {
      // Fallback: user can still copy from revealed <pre> block
    }
  });
});

