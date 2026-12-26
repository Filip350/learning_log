const header = document.querySelector("header");

header.innerHTML = `
  <h1>Learning Log</h1>
  <p>Filip Praski · Computer Science · Październik 2026 - Obecnie</p>
  <nav aria-label="Menu główne">
    <a href="index.html">Strona główna</a> |
    <a href="notatki.html">Notatki</a> |
    <a href="projekty.html">Projekty</a> |
    <a href="kursy.html">Kursy</a> |
    <a href="ksiazki.html">Książki</a>
  </nav>
`;

const rootPath = new URL(".", document.baseURI).pathname;
const pagePath = location.pathname.slice(rootPath.length) || "index.html";

for (const link of header.querySelectorAll("nav a")) {
  const page = link.getAttribute("href");
  const section = page.replace(/\.html$/, "/");

  if (pagePath === page) {
    link.setAttribute("aria-current", "page");
  } else if (pagePath.startsWith(section)) {
    link.setAttribute("aria-current", "location");
  }
}

for (const link of document.querySelectorAll("main a[href]:not([download])")) {
  const external = ["http:", "https:"].includes(link.protocol) && link.origin !== location.origin;
  const attachment = /\.(pdf|png|jpe?g|webp|svg|gif)$/i.test(link.pathname);

  if (external || attachment) {
    link.target = "_blank";
    link.relList.add("noopener");
  }
}
