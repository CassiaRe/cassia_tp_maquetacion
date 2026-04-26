document.addEventListener("DOMContentLoaded", function () {
  const slider = document.getElementById("projectsSlider");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (!slider || !prevBtn || !nextBtn) return;

  function getStep() {
    const card = slider.querySelector(".projects-card");
    if (!card) return 0;

    const styles = window.getComputedStyle(slider);
    const gap = parseFloat(styles.gap || styles.columnGap || 24);

    return Math.round((card.getBoundingClientRect().width + gap) * 0.92);
  }

  prevBtn.addEventListener("click", function () {
    slider.scrollBy({
      left: -getStep(),
      behavior: "smooth"
    });
  });

  nextBtn.addEventListener("click", function () {
    slider.scrollBy({
      left: getStep(),
      behavior: "smooth"
    });
  });
});