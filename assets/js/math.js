/* Typeset TeX written as \( … \) and \[ … \] with the self-hosted KaTeX build. */
(function () {
  "use strict";
  function typeset() {
    if (typeof renderMathInElement !== "function") return;
    renderMathInElement(document.querySelector("main") || document.body, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", typeset);
  } else {
    typeset();
  }
})();
