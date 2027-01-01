(function () {
  const stijlen = document.createElement("style");
  stijlen.textContent = `
    #homeVergrootFoto,
    #lightboxImg,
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

  function zetUit() {
    document.querySelectorAll(".foto-schermvullend").forEach((img) => {
      img.classList.remove("foto-schermvullend");
    });
  }

  document.addEventListener("click", function (e) {
    const doel = e.target;
    if (!doel) return;

    if (doel.tagName === "IMG") {
      const isLightboxFoto =
        doel.id === "homeVergrootFoto" ||
        doel.id === "lightboxImg" ||
        doel.id.startsWith("vergrootFoto");

      if (isLightboxFoto) {
        e.stopPropagation();
        doel.classList.toggle("foto-schermvullend");
        return;
      }
    }

    const knop = doel.closest("button");
    const knopId = (knop && knop.id) || doel.id || "";
    if (
      knopId.includes("Sluiten") ||
      knopId.includes("Vorige") ||
      knopId.includes("Volgende") ||
      knopId.includes("sluit") ||
      knopId.includes("vorige") ||
      knopId.includes("volgende")
    ) {
      zetUit();
    }
  });

  document.addEventListener(
    "keydown",
    function (e) {
      if (e.key === "Escape") {
        const actief = document.querySelector(".foto-schermvullend");
        if (actief) {
          e.stopImmediatePropagation();
          actief.classList.remove("foto-schermvullend");
        }
      }
    },
    true
  );
})();

