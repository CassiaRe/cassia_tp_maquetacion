document.addEventListener("DOMContentLoaded", function () {
  const upBtn = document.getElementById("galleryUpBtn"); // botón para subir
  const downBtn = document.getElementById("galleryDownBtn"); // botón para bajar
  const viewport = document.getElementById("galleryViewport"); // área con scroll interno
  const cards = viewport ? Array.from(viewport.querySelectorAll(".galeria-card")) : []; // cards

  if (!upBtn || !downBtn || !viewport || !cards.length) return; // evita errores

  function scrollToNearestCard(direction) {
    const currentTop = viewport.scrollTop; // posición actual
    let target = cards[0]; // destino inicial

    if (direction > 0) {
      target = cards.find(function (card) {
        return card.offsetTop > currentTop + 2; // próxima card
      }) || cards[cards.length - 1];
    } else {
      target = cards.slice().reverse().find(function (card) {
        return card.offsetTop < currentTop - 2; // card anterior
      }) || cards[0];
    }

    viewport.scrollTo({
      top: target.offsetTop, // alinea card completa
      behavior: "smooth"
    });
  }

  upBtn.addEventListener("click", function () {
    scrollToNearestCard(1); // baja
  });

  downBtn.addEventListener("click", function () {
    scrollToNearestCard(-1); // sube
  });
});