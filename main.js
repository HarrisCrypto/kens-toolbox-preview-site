/* Set to false to remove the Nextdoor quote card. Defaults to true. */
const SHOW_NEXTDOOR_QUOTE = true;

/* Each photo slot is one img. data-sample on that slot shows its Sample photo chip.
   Remove data-sample from a slot when the file there is Ken's own photo. */

/* Preview only. The lead form never leaves this page. */
(function () {
  var quote = document.getElementById("nextdoor-quote");
  if (!SHOW_NEXTDOOR_QUOTE && quote) quote.remove();

  var bar = document.querySelector(".callbar");
  var heroCall = document.getElementById("hero-call");
  var quoteSection = document.getElementById("quote");
  var heroOn = true;
  var quoteOn = false;

  function syncBar() {
    var show = !heroOn && !quoteOn && !document.body.classList.contains("form-focus");
    document.body.classList.toggle("bar-ready", show);
    if (bar) {
      bar.setAttribute("aria-hidden", show ? "false" : "true");
      if (show) bar.removeAttribute("inert");
      else bar.setAttribute("inert", "");
    }
  }

  if ("IntersectionObserver" in window) {
    if (heroCall) {
      new IntersectionObserver(function (entries) {
        heroOn = entries[0].isIntersecting;
        syncBar();
      }, { threshold: 0 }).observe(heroCall);
    }
    if (quoteSection) {
      new IntersectionObserver(function (entries) {
        quoteOn = entries[0].isIntersecting;
        syncBar();
      }, { threshold: 0 }).observe(quoteSection);
    }
  } else {
    heroOn = false;
    syncBar();
  }

  document.addEventListener("focusin", function (event) {
    if (event.target && event.target.closest && event.target.closest("form")) {
      document.body.classList.add("form-focus");
      syncBar();
    }
  });

  document.addEventListener("focusout", function () {
    setTimeout(function () {
      var active = document.activeElement;
      if (!active || !active.closest || !active.closest("form")) {
        document.body.classList.remove("form-focus");
        syncBar();
      }
    }, 0);
  });

  var form = document.getElementById("lead-form");
  var thanks = document.getElementById("lead-thanks");
  var photos = document.getElementById("photos");
  var fileNote = document.getElementById("file-note");

  function digits(value) {
    return (value || "").replace(/\D/g, "");
  }

  function setError(input, message) {
    var error = document.getElementById(input.id + "-error");
    if (!error) return;
    if (message) {
      error.hidden = false;
      error.textContent = message;
      input.setAttribute("aria-invalid", "true");
    } else {
      error.hidden = true;
      error.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  }

  function validate(current) {
    var name = document.getElementById("lead-name");
    var phone = document.getElementById("lead-phone");
    var need = document.getElementById("lead-need");
    var ok = true;

    if (!current || current === name) {
      var nameMsg = name.value.trim() ? "" : "Enter your name.";
      setError(name, nameMsg);
      if (nameMsg) ok = false;
    }
    if (!current || current === phone) {
      var phoneMsg = digits(phone.value).length >= 7 ? "" : "Enter a phone number.";
      setError(phone, phoneMsg);
      if (phoneMsg) ok = false;
    }
    if (!current || current === need) {
      var needMsg = need.value ? "" : "Choose what you need.";
      setError(need, needMsg);
      if (needMsg) ok = false;
    }
    return ok;
  }

  if (form && thanks) {
    ["lead-name", "lead-phone", "lead-need"].forEach(function (id) {
      var field = document.getElementById(id);
      if (!field) return;
      field.addEventListener("input", function () { validate(field); });
      field.addEventListener("change", function () { validate(field); });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) {
        var first = form.querySelector("[aria-invalid='true']");
        if (first) first.focus();
        return;
      }
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus();
    });
  }

  if (photos && fileNote) {
    photos.addEventListener("change", function () {
      var count = photos.files ? photos.files.length : 0;
      fileNote.textContent = count
        ? (count === 1 ? "1 photo selected. It stays on this device." : count + " photos selected. They stay on this device.")
        : "No photos selected. Nothing is uploaded from this preview.";
    });
  }
})();
