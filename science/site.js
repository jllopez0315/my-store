/* ==========================================================================
   Elite Research Science: shared header, footer, and settings.
   Edit SITE below; every page picks it up.
   ========================================================================== */
const SITE = {
  name: "Elite Research Science",
  storeName: "Elite Research Labs",
  storeUrl: "https://eliteresearchlabss.com",   // the "Shop" link and the lab reports source
  showShopLink: true,                           // false removes the Shop link from the menu
  contactEmail: "info@eliteresearchlabss.com",
};

const NAV = [
  ["index.html", "Home"],
  ["lab-reports.html", "Lab report lookup"],
  ["reading-lab-reports.html", "Reading a lab report"],
  ["research-use-only.html", "Research use only"],
  ["about.html", "About"],
];

document.addEventListener("DOMContentLoaded", function buildChrome() {
  const here = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  const links = NAV.map(([href, label]) => {
    const cur = href.replace(/\.html$/, "") === here ? ' aria-current="page"' : "";
    return `<a href="${href}"${cur}>${label}</a>`;
  }).join("");
  const shop = SITE.showShopLink ? `<a class="shop" href="${SITE.storeUrl}" rel="noopener">Shop</a>` : "";

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="${SITE.name}, home"><img src="img/logo.png" alt="${SITE.storeName}" width="107" height="44"></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="site-nav" id="site-nav" aria-label="Main">${links}${shop}</nav>
    </div>`;
  document.body.prepend(header);
  const btn = header.querySelector(".menu-btn"), nav = header.querySelector(".site-nav");
  btn.addEventListener("click", () => { const open = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", open); });

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div>
        <img src="img/logo.png" alt="${SITE.storeName}" width="146" height="60" style="height:60px;width:auto;margin-bottom:14px">
        <p>${SITE.name} is the documentation site of ${SITE.storeName}. Contact: <a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a></p>
      </div>
      <nav aria-label="Footer">${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}${SITE.showShopLink ? `<a href="${SITE.storeUrl}" rel="noopener">Shop at ${SITE.storeName}</a>` : ""}</nav>
      <p class="ruo">For laboratory research use only. Products sold by ${SITE.storeName} are not intended for human or animal consumption, clinical use, or diagnostic purposes. Nothing on this site is medical advice, and we do not provide usage, dosing, or handling instructions for people or animals. Statements on this site have not been evaluated by the U.S. Food and Drug Administration. &copy; ${new Date().getFullYear()} ${SITE.storeName}.</p>
    </div>`;
  document.body.appendChild(footer);
});
