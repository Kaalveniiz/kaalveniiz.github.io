(function () {
  document.querySelectorAll(".post-content pre").forEach(function (pre) {
    var code = pre.querySelector("code");
    if (!code) return;

    var block = document.createElement("div");
    block.className = "code-block";
    var toolbar = document.createElement("div");
    toolbar.className = "code-toolbar";
    var label = document.createElement("span");
    label.textContent = code.getAttribute("data-lang") || "Code";
    var button = document.createElement("button");
    button.className = "code-copy";
    button.type = "button";
    button.textContent = "Copy code";
    button.setAttribute("aria-live", "polite");
    toolbar.append(label, button);
    pre.before(block);
    block.append(toolbar, pre);

    var reset;
    button.addEventListener("click", async function () {
      window.clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = "Copied!";
      } catch (_err) {
        var range = document.createRange();
        range.selectNodeContents(code);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = "Selected — copy manually";
      }
      reset = window.setTimeout(function () {
        button.textContent = "Copy code";
      }, 3000);
    });
  });
})();
