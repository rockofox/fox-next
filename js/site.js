document.addEventListener("DOMContentLoaded", function() {
  // Theme toggle
  try {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function() {
        const currentAttr = document.documentElement.getAttribute("data-theme");
        let newTheme = "light";
        if (currentAttr === "light") {
          newTheme = "dark";
        } else if (currentAttr === "dark") {
          newTheme = "light";
        } else {
          // If no manual attribute, check system preference
          const isSystemLight = window.matchMedia("(prefers-color-scheme: light)").matches;
          newTheme = isSystemLight ? "dark" : "light";
        }
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
      });
    }
  } catch (e) {}

  // Highlight active navigation links
  try {
    const currentPath = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
    const navLinks = document.querySelectorAll(".site-nav .nav-link");

    navLinks.forEach(function(link) {
      const linkHref = (link.getAttribute("href") || "").replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
      if (linkHref === currentPath) {
        link.classList.add("active");
      } else if (linkHref !== "/" && currentPath.startsWith(linkHref)) {
        link.classList.add("active");
      }
    });
  } catch (e) {}

  // Toggle more projects on homepage
  try {
    const projectsList = document.getElementById("home-projects-list");
    const toggleBtn = document.getElementById("projects-toggle-btn");

    if (projectsList && toggleBtn) {
      const items = projectsList.querySelectorAll(".project-row");
      const defaultVisible = 4;
      if (items.length > defaultVisible) {
        projectsList.classList.add("has-toggle");
        const extraCount = items.length - defaultVisible;
        toggleBtn.textContent = `Show ${extraCount} more projects ↓`;

        toggleBtn.addEventListener("click", function() {
          const isExpanded = projectsList.classList.toggle("is-expanded");
          if (isExpanded) {
            toggleBtn.textContent = "Show fewer ↑";
          } else {
            toggleBtn.textContent = `Show ${extraCount} more projects ↓`;
          }
        });
      } else {
        const wrapper = toggleBtn.closest(".projects-toggle-wrapper");
        if (wrapper) wrapper.style.display = "none";
      }
    }
  } catch (e) {}

  // Initialize highlight.js
  if (typeof hljs !== "undefined") {
    hljs.highlightAll();
  }
});
