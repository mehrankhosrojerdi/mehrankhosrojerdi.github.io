/* Small progressive enhancements. The site works fully without JavaScript. */
(function () {
  "use strict";

  // "Copy" buttons for BibTeX blocks: <div class="bibtex"><button class="copy">…</button><pre>…</pre></div>
  document.querySelectorAll(".bibtex").forEach(function (box) {
    var button = box.querySelector(".copy");
    var pre = box.querySelector("pre");
    if (!button || !pre || !navigator.clipboard) {
      if (button) button.hidden = true;
      return;
    }
    button.hidden = false;
    button.addEventListener("click", function () {
      navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
        var label = button.textContent;
        button.textContent = "Copied";
        setTimeout(function () { button.textContent = label; }, 1600);
      });
    });
  });
})();
