/* Preview only. The quote form never leaves this page. */
(function () {
  var form = document.getElementById("quote-form");
  var thanks = document.getElementById("quote-thanks");
  var photos = document.getElementById("photos");
  var fileNote = document.getElementById("file-note");

  if (photos && fileNote) {
    photos.addEventListener("change", function () {
      var count = photos.files ? photos.files.length : 0;
      if (!count) {
        fileNote.textContent = "Feel free to message me photos of what you've got going on. Nothing is uploaded from this preview.";
        return;
      }
      var noun = count === 1 ? "1 photo selected" : count + " photos selected";
      fileNote.textContent = noun + ". They stay on this device. This preview does not upload them.";
    });
  }

  if (!form || !thanks) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });
})();
