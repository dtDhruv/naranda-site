(function () {
  "use strict";
  var PHONE = "919820056037";
  var EMAIL = "rahul.thakker@naranda.in";

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = String(new Date().getFullYear());

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  var root = document.documentElement;
  var themeBtn = document.querySelector(".theme-btn");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var applyTheme = function (t) {
    root.setAttribute("data-theme", t);
    if (themeMeta) themeMeta.setAttribute("content", t === "dark" ? "#0c1520" : "#0f2a44");
    if (themeBtn) {
      var label = t === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
    }
  };
  var stored = function () {
    try { var t = localStorage.getItem("theme"); return t === "dark" || t === "light" ? t : null; } catch (e) { return null; }
  };
  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystem = function (e) { if (!stored()) applyTheme(e.matches ? "dark" : "light"); };
    if (mq.addEventListener) mq.addEventListener("change", onSystem);
    else if (mq.addListener) mq.addListener(onSystem);
  }

  var form = document.getElementById("quote");
  if (!form) return;
  var err = document.getElementById("form-err");
  var via = "whatsapp";
  form.querySelectorAll("button[data-via]").forEach(function (b) {
    b.addEventListener("click", function () { via = b.getAttribute("data-via"); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var name = f.name.value.trim();
    var phone = f.phone.value.trim();
    if (!name || phone.replace(/\D/g, "").length < 10) {
      err.textContent = "Please enter your name and a 10-digit phone number.";
      return;
    }
    err.textContent = "";
    var lines = [
      "Enquiry from naranda.in",
      "Name: " + name,
      "Phone: " + phone,
      "Interested in: " + f.interest.value
    ];
    var msg = f.message.value.trim();
    if (msg) lines.push("Message: " + msg);
    var text = lines.join("\n");
    var url = via === "email"
      ? "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Enquiry: " + f.interest.value) + "&body=" + encodeURIComponent(text)
      : "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
    window.location.href = url;
  });
})();
