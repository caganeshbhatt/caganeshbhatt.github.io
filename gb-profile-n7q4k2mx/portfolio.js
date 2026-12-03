(() => {
  // Preserve section links shared by earlier versions of the portfolio.
  const legacySections = {
    about: "about", impact: "impact", "case-studies": "case-studies",
    career: "career", contact: "contact"
  };
  const oldSection = location.hash.replace(/^#panel-/, "");
  if (location.hash.startsWith("#panel-") && legacySections[oldSection]) {
    const target = document.getElementById(legacySections[oldSection]);
    history.replaceState(null, "", "#" + legacySections[oldSection]);
    target?.scrollIntoView({ behavior: "instant" });
  }
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-track]");
    if (link && typeof window.gtag === "function") {
      window.gtag("event", link.dataset.track, { link_location: link.dataset.location || "unknown" });
    }
  });
})();
