fetch("content.json", { cache: "no-store" })
  .then(r => r.json())
  .then(data => {
    const images = (data.galerie || []).filter(x => x.image);
    const liens = (data.liens || []).filter(x => /^(https?:|mailto:|tel:)/i.test(x.url || ""));
    const contact = document.getElementById("contact");
    if (!contact || (!images.length && !liens.length)) return;

    const section = document.createElement("section");
    section.style.cssText = "padding:60px 20px;max-width:1100px;margin:auto;text-align:center";

    const grille = document.createElement("div");
    grille.style.cssText = "display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))";
    images.forEach(x => {
      const figure = document.createElement("figure");
      figure.style.margin = "0";
      const img = document.createElement("img");
      img.src = x.image;
      img.alt = x.titre || "";
      img.loading = "lazy";
      img.style.cssText = "width:100%;border-radius:12px";
      const legende = document.createElement("figcaption");
      legende.textContent = x.titre || "";
      figure.append(img, legende);
      grille.append(figure);
    });
    section.append(grille);

    liens.forEach(x => {
      const a = document.createElement("a");
      a.href = x.url;
      a.textContent = x.nom || x.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.style.cssText = "display:inline-block;margin:20px 10px 0;color:inherit;text-decoration:underline";
      section.append(a);
    });

    contact.before(section);
  })
  .catch(() => {});
