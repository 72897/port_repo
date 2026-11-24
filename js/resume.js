// Close the menu on small screens after choosing a section
const menu = document.getElementById("navbarSupportedContent");

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});
