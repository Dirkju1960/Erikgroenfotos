(function () {
  const stijlen = document.createElement("style");
  stijlen.textContent = `
    #homeVergrootFoto,
    [id^="vergrootFoto"] {
      cursor: zoom-in;
    }
    .foto-schermvullend {
      position: fixed !important;
      inset: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      max-width: 100vw !important;
      max-height: 100vh !important;
      object-fit: contain !important;
      background: #000 !important;
      z-index: 10000 !important;
      padding: 12px !important;
      margin: 0 !important;
      box-sizing: border-box !important;
      cursor: zoom-out !important;
    }
  `;
  document.head.appendChild(stijlen);

  function vindActieveFoto() {
    return document.querySelector("#homeVergrootFoto, [id^='vergrootFoto']");
  }

  function zetUit() {
    document.querySelectorAll(".foto-schermvullend").forEach((img) => {
      img.classList.remove("foto-schermvullend");
    });
  }

  document.addEventListener("click", function (e) {
    const doel = e.target;
    if (!doel || doel.tagName !== "IMG") return;

    const isLightboxFoto =
      doel.id === "homeVergrootFoto" || doel.id.startsWith("vergrootFoto");

    if (isLightboxFoto) {
      e.stopPropagation();
      doel.classList.toggle("foto-schermvullend");
      return;
    }

    if (
      doel.closest("button") ||
      doel.id.includes("Sluiten") ||
      doel.id.includes("Vorige") ||
      doel.id.includes("Volgende")
    ) {
      zetUit();
    }
  });

  document.addEventListener("click", function (e) {
    if (
      e.target &&
      (e.target.id.includes("Sluiten") ||
        e.target.id.includes("Vorige") ||
        e.target.id.includes("Volgende"))
    ) {
      zetUit();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const actief = document.querySelector(".foto-schermvullend");
      if (actief) {
        e.stopImmediatePropagation();
        actief.classList.remove("foto-schermvullend");
      }
    }
  }, true);
})();
