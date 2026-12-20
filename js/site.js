(function () {
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector("#site-menu");
  var MAILTO = "aloha@tikiloungerecords.com";

  function setMenu(open) {
    if (!toggle || !menu) return;
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("open"));
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        setMenu(false);
        toggle.focus();
      }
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

  function showReserveHint(item, kind) {
    document.querySelectorAll(".postcard-form .hint").forEach(function (hint) {
      if (!item) {
        hint.hidden = true;
        hint.textContent = "";
        return;
      }
      hint.hidden = false;
      hint.textContent = (kind === "notify" ? "Notify me about " : "Reserve ") + item + " — write the lounge and include your email. Nothing is stored on this page.";
    });
  }

  function focusShopForm() {
    var form = document.querySelector(".postcard-form");
    var input = form && form.querySelector('input[type="email"]');
    if (form) form.scrollIntoView({ behavior: "smooth", block: "center" });
    if (input) input.focus();
  }

  var reserveKindKey = "lilikoi-reserve-kind";

  function readReserveKind() {
    try {
      return sessionStorage.getItem(reserveKindKey) || "reserve";
    } catch (err) {
      return "reserve";
    }
  }

  function writeReserveKind(value) {
    try {
      if (value) sessionStorage.setItem(reserveKindKey, value);
      else sessionStorage.removeItem(reserveKindKey);
    } catch (err) {}
  }

  showReserveHint(readReserve(), readReserveKind());

  function bindShopIntent(selector, attr, kind) {
    document.querySelectorAll(selector).forEach(function (button) {
      button.addEventListener("click", function (event) {
        var item = button.getAttribute(attr) || "";
        writeReserve(item);
        writeReserveKind(kind);
        showReserveHint(item, kind);
        if (button.getAttribute("href") === "#postcards") {
          event.preventDefault();
          if (history.replaceState) history.replaceState(null, "", "#postcards");
          else location.hash = "postcards";
          focusShopForm();
        }
      });
    });
  }

  bindShopIntent("[data-reserve]", "data-reserve", "reserve");
  bindShopIntent("[data-notify]", "data-notify", "notify");

  function buildMailto(kind, email, reserved) {
    var subject;
    var body;
    if (reserved && readReserveKind() === "notify") {
      subject = "Island Shop checkout notice: " + reserved;
      body = "Aloha,\n\nPlease write me when checkout opens for " + reserved + ".\n\nMy email: " + email + "\n";
    } else if (reserved) {
      subject = "Island Shop reservation: " + reserved;
      body = "Aloha,\n\nPlease reserve " + reserved + " for me when coming-next pieces are ready.\n\nMy email: " + email + "\n";
    } else if (kind === "shop") {
      subject = "Island Shop notice list";
      body = "Aloha,\n\nPlease write me when Island Shop checkout opens.\n\nMy email: " + email + "\n";
    } else {
      subject = "Postcard list";
      body = "Aloha,\n\nPlease add me to the postcard list for James A. Lilikoi.\n\nMy email: " + email + "\n";
    }
    return "mailto:" + MAILTO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  var capShots = {
    navy: {
      src: "assets/merch/tlr-lounge-cap-navy.jpg",
      srcset: "assets/merch/tlr-lounge-cap-navy-560.webp 560w, assets/merch/tlr-lounge-cap-navy-840.webp 840w, assets/merch/tlr-lounge-cap-navy-1024.webp 1024w",
      alt: "Washed midnight navy Tiki Lounge Records lounge cap with the woven anthurium crest"
    },
    sand: {
      src: "assets/merch/tlr-lounge-cap-sand.jpg",
      srcset: "assets/merch/tlr-lounge-cap-sand-560.webp 560w, assets/merch/tlr-lounge-cap-sand-840.webp 840w, assets/merch/tlr-lounge-cap-sand-1024.webp 1024w",
      alt: "Warm sand Tiki Lounge Records lounge cap with the woven anthurium crest"
    },
    teal: {
      src: "assets/merch/tlr-lounge-cap-teal.jpg",
      srcset: "assets/merch/tlr-lounge-cap-teal-560.webp 560w, assets/merch/tlr-lounge-cap-teal-840.webp 840w, assets/merch/tlr-lounge-cap-teal-1024.webp 1024w",
      alt: "Washed lagoon teal Tiki Lounge Records lounge cap with the woven anthurium crest"
    }
  };

  document.querySelectorAll("[data-cap-gallery]").forEach(function (gallery) {
    var image = gallery.querySelector("[data-cap-image]");
    var buttons = gallery.querySelectorAll("[data-cap]");
    if (!image || !buttons.length) return;

    function showCap(color) {
      var shot = capShots[color];
      if (!shot) return;
      image.src = shot.src;
      image.srcset = shot.srcset;
      image.alt = shot.alt;
      buttons.forEach(function (button) {
        var active = button.getAttribute("data-cap") === color;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        showCap(button.getAttribute("data-cap"));
      });
    });
  });

  document.querySelectorAll(".postcard-form").forEach(function (form) {
    var status = form.querySelector(".status");
    var confirm = form.querySelector(".confirm");
    var input = form.querySelector('input[type="email"]');
    var kind = form.getAttribute("data-mail-kind") || "postcard";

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
          ? "Your mail app should open a reservation note for " + reserved + " to " + MAILTO + ". If it does not, write that address directly and include your email."
          : "Your mail app should open a note to " + MAILTO + ". If it does not, write that address directly and include your email.";
      }
      writeReserve("");
      writeReserveKind("");
      window.location.href = buildMailto(kind, email, reserved);
    });
  });
})();
