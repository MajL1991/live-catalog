(() => {
  "use strict";

  const brand = document.querySelector("[data-qr-brand]");
  const dialog = document.querySelector("#site-qr-dialog");
  const dismiss = dialog.querySelector("[data-qr-dismiss]");
  const copy = dialog.querySelector("[data-qr-copy]");
  const link = dialog.querySelector("#site-qr-link");
  const status = dialog.querySelector("[data-qr-status]");
  const tapIntervalMs = 650;
  let previousTap = null;

  brand.addEventListener("click", (event) => {
    if (dialog.open) return;
    const now = performance.now();
    const consecutive = previousTap !== null && now - previousTap <= tapIntervalMs;
    if (event.detail === 0 || consecutive) {
      previousTap = null;
      status.textContent = "";
      dialog.showModal();
      document.body.classList.add("locked");
      dismiss.focus();
    } else {
      previousTap = now;
    }
  });

  dismiss.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    document.body.classList.remove("locked");
    brand.focus({ preventScroll: true });
  });

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(link.href);
      status.textContent = "Ссылка скопирована.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Скопируйте выделенную ссылку.";
    }
  });
})();
