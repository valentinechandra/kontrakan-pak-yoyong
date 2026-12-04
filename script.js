(function () {
  var WHATSAPP_NUMBER = "62XXXXXXXXXX";
  var WHATSAPP_MESSAGE = "Halo, saya tertarik dengan Kontrakan Pak Yoyong. Apakah masih ada kamar kosong?";

  var waLink = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
  document.querySelectorAll("#cta-whatsapp-kontak, #cta-whatsapp-telepon").forEach(function (el) {
    el.setAttribute("href", waLink);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  document.body.classList.add("bg-dark");

  var tabPages = document.querySelectorAll(".tab-page");
  var navButtons = document.querySelectorAll("[data-tab]");

  function showTab(tabId) {
    tabPages.forEach(function (page) {
      page.classList.toggle("active", page.id === tabId);
    });
    navButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  navButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      if (btn.tagName === "A") e.preventDefault();
      showTab(btn.dataset.tab);
      history.replaceState(null, "", "#" + btn.dataset.tab);
    });
  });

  document.querySelectorAll("[data-goto]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      showTab(el.dataset.goto);
      history.replaceState(null, "", "#" + el.dataset.goto);
    });
  });

  var initialTab = window.location.hash ? window.location.hash.substring(1) : "beranda";
  if (document.getElementById(initialTab)) {
    showTab(initialTab);
  }
})();
