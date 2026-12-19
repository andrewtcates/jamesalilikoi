(function () {
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector("#site-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var reserveKey = "lilikoi-reserve";

  function readReserve() {
    try {
      return sessionStorage.getItem(reserveKey) || "";
    } catch (err) {
      return "";
    }
  }

  function writeReserve(value) {
    try {
      if (value) sessionStorage.setItem(reserveKey, value);
      else sessionStorage.removeItem(reserveKey);
    } catch (err) {}
  }

  function showReserveHint(item) {
    document.querySelectorAll(".postcard-form .hint").forEach(function (hint) {
      if (!item) {
        hint.hidden = true;
        hint.textContent = "";
        return;
      }
      hint.hidden = false;
      hint.textContent = "Reserve " + item + " — leave your email and we will write when the first drop opens.";
    });
  }

  showReserveHint(readReserve());

  document.querySelectorAll("[data-reserve]").forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.getAttribute("data-reserve") || "";
      writeReserve(item);
      showReserveHint(item);
    });
  });

  document.querySelectorAll(".postcard-form").forEach(function (form) {
    var status = form.querySelector(".status");
    var confirm = form.querySelector(".confirm");
    var input = form.querySelector('input[type="email"]');

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var reserved = readReserve();
      var email = (input && input.value ? input.value : "").trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        if (status) {
          status.hidden = false;
          status.textContent = "Please enter a valid email address.";
        }
        if (input) input.focus();
        return;
      }
      if (status) status.hidden = true;
      form.classList.add("is-sent");
      if (confirm) {
        confirm.textContent = reserved
          ? "Mahalo. Your reservation for " + reserved + " is noted, and a postcard from the lounge will follow."
          : "Mahalo. You are on the postcard list, and we will write when there is news from the lounge.";
      }
      writeReserve("");
    });
  });
})();
