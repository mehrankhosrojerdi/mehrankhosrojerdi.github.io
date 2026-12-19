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

  // Home figure: label the bond under the pointer (or a tap) with its χ and mark the two tensors it joins.
  // Hover alone already works in CSS; this adds the neighbouring tensors and touch support.
  var mps = document.querySelector("svg.mps");
  if (mps) {
    var sites = mps.querySelectorAll("[data-site]");
    var active = null;
    var setActive = function (bond) {
      if (bond === active) return;
      if (active) active.classList.remove("is-on");
      mps.querySelectorAll(".is-near").forEach(function (s) { s.classList.remove("is-near"); });
      active = bond;
      mps.classList.toggle("has-active", !!bond);
      if (!bond) return;
      bond.classList.add("is-on");
      var i = Number(bond.getAttribute("data-bond"));
      [i, i + 1].forEach(function (k) { if (sites[k]) sites[k].classList.add("is-near"); });
    };
    mps.addEventListener("pointerover", function (e) {
      var bond = e.target.closest(".bond-g");
      if (bond) setActive(bond);
    });
    mps.addEventListener("pointerleave", function (e) {
      if (e.pointerType !== "touch") setActive(null);
    });
    document.addEventListener("pointerdown", function (e) {
      if (!mps.contains(e.target)) setActive(null);
    });
  }
})();
