document.addEventListener("DOMContentLoaded", function() {
  // Add .active class to nav links using body page class as primary method,
  // fallback to URL matching for nested/relative pages.
  try {
    var page = document.body.className || "";
    if (page) {
      var links = document.querySelectorAll("header nav a");
      links.forEach(function (a) {
        var href = a.getAttribute("href") || "";
        if (
          href.indexOf(page) !== -1 ||
          href.endsWith(page) ||
          href.endsWith(page + "/")
        ) {
          a.classList.add("active");
        }
      });
    }
    // fallback: match by normalized pathname suffix
    var links = document.querySelectorAll("header nav a");
    var path = window.location.pathname || "";
    links.forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var normHref = href.replace(/\/index\.html$/, "/").replace(/\/$/, "/");
      var normPath = path.replace(/\/index\.html$/, "/").replace(/\/$/, "/");
      if (normHref === normPath) a.classList.add("active");
    });
  } catch (e) {}
  
  // Initialize highlight.js
  if (typeof hljs !== 'undefined') {
    hljs.highlightAll();
  }
});
