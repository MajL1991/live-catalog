(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const grid = $("#grid");
  const ordering = globalThis.KosmosOrdering;
  let catalog;
  try {
    catalog = ordering.validate(KOSMOS_CATALOG);
  } catch {
    $("#results").textContent = "Каталог временно недоступен";
    return;
  }

  const items = new Map(catalog.products.map((item) => [item.id, item]));
  const { MAX_QUANTITY, quantity, money, unitPrice, totals } = ordering;
  const storageKey = "kosmos-cart-v1-" + (catalog.demo ? "demo" : "shop");
  const counts = document.querySelectorAll("[data-count]");
  const filters = $("#filters");
  const query = $("#query");
  const clearQuery = $("#query-clear");
  const mobileCart = $("#mobile-cart");
  const cartDialog = $("#cart-dialog");
  const cartStage = $("#cart-stage");
  const cartHeading = $("#cart-title");
  const helpDialog = $("#help-dialog");
  const assetPattern = /^[^/\\?#:]+\.(?:webp|png|jpe?g|avif)$/i;
  const validWhatsapp = /^\d{7,15}$/.test(catalog.whatsapp) ? catalog.whatsapp : "";

  let selection = "all";
  let customer = { shop: "", phone: "", address: "", comment: "" };
  let cart = new Map();
  try { cart = ordering.restoreCart(JSON.parse(localStorage.getItem(storageKey)), items); }
  catch { /* Storage can be unavailable in a private browser. */ }

  const text = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const searchKey = (value) => String(value ?? "").trim().toLowerCase().replaceAll("ё", "е").replace(/\s+/g, " ");
  const searchable = new Map(catalog.products.map((item) => [item.id, searchKey(item.name + " " + (item.sku || ""))]));
  const plural = new Intl.PluralRules("ru");

  function stepper(item, count, mode) {
    const minimum = mode === "catalog" ? 0 : 1;
    return '<div class="stepper" data-id="' + item.id + '">' +
      '<button type="button" data-step="-1" aria-label="' + text("Уменьшить количество · " + item.name) + '"' + (count <= minimum ? " disabled" : "") + '>−</button>' +
      '<input type="text" inputmode="numeric" maxlength="4" value="' + count + '" aria-label="' + text("Количество · " + item.name) + '" data-qty="' + mode + '">' +
      '<button type="button" data-step="1" aria-label="' + text("Увеличить количество · " + item.name) + '"' + (count >= MAX_QUANTITY ? " disabled" : "") + '>+</button></div>';
  }

  function cardMarkup(item) {
    const image = assetPattern.test(item.image || "") ? "./images/" + encodeURIComponent(item.image) : "";
    const orderable = item.retail !== null;
    return '<article class="product" data-card="' + item.id + '">' +
      '<figure class="product-picture"><span class="image-empty"' + (image ? " hidden" : "") + '>Нет фото</span>' +
      (image ? '<img src="' + image + '" alt="" loading="lazy" width="320" height="240">' : "") + '</figure>' +
      '<div class="product-body"><h3>' + text(item.name) + '</h3>' +
      '<div class="price"><strong data-card-price></strong>' + (orderable ? '<span>' + text("/ " + item.unit) + '</span>' : "") + '</div>' +
      (orderable ? '<p class="deal" data-deal></p><div class="product-actions">' + stepper(item, 0, "catalog") + '</div>' : '') +
      '</div></article>';
  }

  grid.addEventListener("error", (event) => {
    if (!event.target.matches("img")) return;
    event.target.hidden = true;
    $(".image-empty", event.target.parentElement).hidden = false;
  }, true);

  grid.innerHTML = catalog.products.map(cardMarkup).join("") +
    '<div class="empty" id="no-results" hidden><h3>Товары не найдены</h3><p>Попробуйте другое название или категорию.</p>' +
    '<button type="button" class="button secondary" id="reset-filters">Сбросить фильтры</button></div>';

  const cards = new Map([...grid.querySelectorAll("[data-card]")].map((element) => [element.dataset.card, element]));
  const emptyResults = $("#no-results");
  const chips = [{ id: "all", name: "Все товары" }, ...catalog.categories];
  filters.innerHTML = chips.map((chip) => '<button type="button" class="chip" data-cat="' + chip.id +
    '" aria-pressed="' + (chip.id === selection) + '">' + text(chip.name) + '</button>').join("");

  function applyFilter() {
    const keyword = searchKey(query.value);
    let shown = 0;
    for (const [id, card] of cards) {
      const show = (selection === "all" || items.get(id).category === selection) && (!keyword || searchable.get(id).includes(keyword));
      card.hidden = !show;
      if (show) shown += 1;
    }
    emptyResults.hidden = shown !== 0;
    clearQuery.hidden = !query.value;
    const noun = { one: "товар", few: "товара", many: "товаров", other: "товара" }[plural.select(shown)];
    $("#results").textContent = shown + " " + noun;
    filters.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", button.dataset.cat === selection));
  }

  function refreshCard(id, syncInput = true) {
    const item = items.get(id);
    const card = cards.get(id);
    const priceLabel = $("[data-card-price]", card);
    if (item.retail === null) {
      priceLabel.textContent = "Цена уточняется";
      return;
    }
    const count = cart.get(id) || 0;
    const price = unitPrice(item, count);
    if (syncInput) $("[data-qty]", card).value = count;
    const deal = $("[data-deal]", card);
    card.classList.toggle("is-wholesale", price < item.retail);
    priceLabel.textContent = money(price);
    if (!item.wholesale) {
      deal.textContent = "";
    } else {
      const from = item.wholesale.from;
      const unit = item.unit === "пара" ? (plural.select(from) === "one" ? "пары" : "пар") : item.unit;
      const label = price < item.retail ? "Опт · от " : "Опт " + money(item.wholesale.price) + " от ";
      deal.textContent = label + from + " " + unit;
    }
    $('[data-step="-1"]', card).disabled = count === 0;
    $('[data-step="1"]', card).disabled = count >= MAX_QUANTITY;
  }

  function refreshCartBadge() {
    const summary = totals(cart, items);
    const count = summary.lines.length;
    const suffix = { one: "позиция", few: "позиции", many: "позиций", other: "позиции" }[plural.select(count)];
    const total = money(summary.sum);
    for (const counter of counts) counter.textContent = count;
    $("[data-positions]", mobileCart).textContent = count + " " + suffix;
    $("[data-total]", mobileCart).textContent = total;
  }

  function setCart(id, count, syncInput = true) {
    const item = items.get(id);
    if (!item || item.retail === null) return;
    if (count === 0) cart.delete(id);
    else cart.set(id, quantity(count));
    try { localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(cart))); }
    catch { /* Shopping still works for the current page. */ }
    refreshCard(id, syncInput);
    refreshCartBadge();
  }

  query.addEventListener("input", applyFilter);
  clearQuery.addEventListener("click", () => {
    query.value = "";
    applyFilter();
    query.focus();
  });
  filters.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-cat]");
    if (!chip) return;
    selection = chip.dataset.cat;
    applyFilter();
  });

  grid.addEventListener("click", (event) => {
    if (event.target.closest("#reset-filters")) {
      selection = "all";
      query.value = "";
      applyFilter();
      query.focus();
      return;
    }
    const step = event.target.closest("[data-step]");
    if (!step) return;
    const id = step.closest("[data-card]").dataset.card;
    const count = cart.get(id) || 0;
    setCart(id, Math.min(MAX_QUANTITY, Math.max(0, count + Number(step.dataset.step))));
  });
  grid.addEventListener("input", (event) => {
    if (!event.target.matches('[data-qty="catalog"]') || !/^\d{1,4}$/.test(event.target.value)) return;
    setCart(event.target.closest("[data-card]").dataset.card, Number(event.target.value), false);
  });
  grid.addEventListener("change", (event) => {
    if (event.target.matches('[data-qty="catalog"]')) refreshCard(event.target.closest("[data-card]").dataset.card);
  });
  grid.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches('[data-qty="catalog"]')) {
      event.preventDefault();
      event.target.blur();
    }
  });

  function summaryMarkup(summary) {
    return '<div class="total"><span>Итого</span><strong>' + money(summary.sum) + '</strong></div>' +
      (summary.savings > 0 ? '<p class="saving">Экономия на опте ' + money(summary.savings) + '</p>' : "");
  }

  function renderCart() {
    cartHeading.textContent = "Корзина";
    const summary = totals(cart, items);
    if (!summary.lines.length) {
      cartStage.innerHTML = '<div class="cart-empty"><h3>Корзина пуста</h3><p>Выберите товар и укажите количество.</p>' +
        '<button type="button" class="button primary" data-return>К каталогу</button></div>';
      return;
    }
    cartStage.innerHTML = '<ul class="cart-list">' + summary.lines.map(({item,count,price,lineSum}) =>
      '<li class="cart-line" data-line="' + item.id + '"><div class="cart-info"><strong>' + text(item.name) + '</strong>' +
      '<small>' + money(price) + ' / ' + text(item.unit) + (price < item.retail ? " · опт" : "") + '</small>' +
      '<button type="button" class="plain remove" data-remove>Убрать</button></div><div class="cart-line-controls">' +
      stepper(item, count, "cart") + '<strong>' + money(lineSum) + '</strong></div></li>').join("") +
      '</ul>' + summaryMarkup(summary) + '<button class="button primary full cart-next" type="button" data-checkout>Указать данные магазина</button>';
  }

  function rememberForm() {
    const form = $(".order-form", cartStage);
    if (!form) return;
    for (const [key, value] of new FormData(form)) customer[key] = String(value).trim();
  }

  function renderCheckout() {
    const summary = totals(cart, items);
    if (!summary.lines.length) {
      renderCart();
      return;
    }
    cartHeading.textContent = "Данные магазина";
    cartStage.innerHTML =
      '<button class="button secondary back" type="button" data-back-cart>К корзине</button>' +
      '<form class="order-form"><label class="field">Название магазина<input name="shop" type="text" autocomplete="organization" required maxlength="80"></label>' +
      '<label class="field">Телефон<input name="phone" type="tel" autocomplete="tel" required maxlength="24" placeholder="+996"></label>' +
      '<label class="field">Адрес <span class="optional">по желанию</span><input name="address" type="text" autocomplete="street-address" maxlength="200"></label>' +
      '<label class="field">Комментарий <span class="optional">по желанию</span><textarea name="comment" rows="2" maxlength="250"></textarea></label>' +
      (catalog.demo ? '<p class="checkout-note">Пробный заказ. Для проверки можно ввести вымышленные данные.</p>' : '') +
      '<button class="button primary full" type="submit">Сформировать заказ</button></form>' + summaryMarkup(summary);
    const form = $(".order-form", cartStage);
    for (const [key, value] of Object.entries(customer)) form.elements.namedItem(key).value = value;
    form.elements.namedItem("shop").focus();
  }

  function renderReview() {
    const summary = totals(cart, items);
    const message = ordering.orderText(customer, summary, catalog.demo);
    const canOpenWhatsApp = catalog.demo || Boolean(validWhatsapp);
    cartHeading.textContent = catalog.demo ? "Пробный заказ" : "Проверьте заказ";
    cartStage.innerHTML =
      '<button type="button" class="button secondary back" data-checkout>К данным магазина</button>' +
      '<label class="field">Текст заказа<textarea class="receipt" id="receipt" readonly></textarea></label>' +
      '<div class="review-actions"><button type="button" class="button ' + (canOpenWhatsApp ? 'secondary' : 'primary') + '" data-copy>Скопировать заказ</button>' +
      (canOpenWhatsApp ? '<a class="button primary" id="whatsapp-link" target="_blank" rel="noopener noreferrer">Открыть WhatsApp</a>' : '') +
      '</div><p class="inline-status" id="review-status" role="status"></p>';
    $("#receipt").value = message;
    if (canOpenWhatsApp) {
      $("#whatsapp-link").href = "https://wa.me/" + validWhatsapp + "?text=" + encodeURIComponent(message);
      $("#review-status").textContent = catalog.demo ? (validWhatsapp ? "Пробный заказ. Откроется чат продавца." : "Пробный заказ. В WhatsApp можно выбрать чат для проверки.") :
        "Чтобы передать заказ, нажмите «Отправить» в WhatsApp.";
    } else {
      $("#review-status").textContent = "Заказ можно скопировать и передать продавцу.";
    }
    $("[data-copy]", cartStage).focus();
  }

  function openCart() {
    renderCart();
    cartDialog.showModal();
    document.body.classList.add("locked");
    $("[data-close-cart]").focus();
  }

  document.querySelectorAll("[data-open-cart]").forEach((button) => button.addEventListener("click", openCart));
  $("[data-close-cart]").addEventListener("click", () => cartDialog.close());
  cartDialog.addEventListener("click", (event) => { if (event.target === cartDialog) cartDialog.close(); });
  cartDialog.addEventListener("close", () => { rememberForm(); document.body.classList.remove("locked"); });

  function updateCartLine(line, count, step = null) {
    const id = line.dataset.line;
    setCart(id, count);
    renderCart();
    const next = $('[data-line="' + id + '"]', cartStage);
    if (next && step !== null) {
      const button = $('[data-step="' + step + '"]', next);
      (button.disabled ? $("[data-qty]", next) : button).focus();
    }
  }

  cartStage.addEventListener("click", async (event) => {
    const line = event.target.closest("[data-line]");
    const step = event.target.closest("[data-step]");
    if (line && event.target.closest("[data-remove]")) {
      updateCartLine(line, 0);
      ($("#cart-stage [data-remove]") || $("[data-return]", cartStage)).focus();
    } else if (line && step) {
      const current = quantity($("[data-qty]", line).value, cart.get(line.dataset.line));
      updateCartLine(line, quantity(current + Number(step.dataset.step)), step.dataset.step);
    } else if (event.target.closest("[data-checkout]")) {
      renderCheckout();
    } else if (event.target.closest("[data-back-cart]")) {
      rememberForm();
      renderCart();
      $("[data-checkout]", cartStage).focus();
    } else if (event.target.closest("[data-return]")) {
      cartDialog.close();
      query.focus();
      $("#catalog").scrollIntoView({ block: "start" });
    } else if (event.target.closest("[data-copy]")) {
      const receipt = $("#receipt");
      const status = $("#review-status");
      try {
        await navigator.clipboard.writeText(receipt.value);
        status.textContent = "Заказ скопирован.";
      } catch {
        receipt.focus();
        receipt.select();
        status.textContent = "Скопируйте выделенный текст.";
      }
    }
  });

  // Commit typed quantities before checkout, without interrupting clicks on drawer controls.
  cartStage.addEventListener("input", (event) => {
    if (event.target.matches(".order-form input")) event.target.setCustomValidity("");
    if (!event.target.matches('[data-qty="cart"]')) return;
    const line = event.target.closest("[data-line]");
    const id = line.dataset.line;
    const raw = event.target.value;
    const count = Number(raw);
    if (!/^\d{1,4}$/.test(raw) || count < 1 || count > MAX_QUANTITY) return;
    setCart(id, count);
    const item = items.get(id);
    const price = unitPrice(item, count);
    $(".cart-info small", line).textContent = money(price) + " / " + item.unit + (price < item.retail ? " · опт" : "");
    $(".cart-line-controls strong", line).textContent = money(price * count);
    $('[data-step="-1"]', line).disabled = count <= 1;
    $('[data-step="1"]', line).disabled = count >= MAX_QUANTITY;
    const summary = totals(cart, items);
    const oldSavings = $(".saving", cartStage);
    if (oldSavings) oldSavings.remove();
    $(".total", cartStage).outerHTML = summaryMarkup(summary);
  });
  cartStage.addEventListener("change", (event) => {
    if (event.target.matches('[data-qty="cart"]')) {
      event.target.value = cart.get(event.target.closest("[data-line]").dataset.line);
    }
  });
  cartStage.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches('[data-qty="cart"]')) {
      event.preventDefault();
      event.target.blur();
    }
  });
  cartStage.addEventListener("submit", (event) => {
    if (!event.target.matches(".order-form")) return;
    event.preventDefault();
    rememberForm();
    const shopInput = event.target.elements.namedItem("shop");
    const phoneInput = event.target.elements.namedItem("phone");
    if (!customer.shop) {
      shopInput.setCustomValidity("Укажите название магазина.");
      shopInput.reportValidity();
      return;
    }
    const digitCount = customer.phone.replace(/\D/g, "").length;
    if (digitCount < 7 || digitCount > 15) {
      phoneInput.setCustomValidity("Введите номер телефона с кодом города или страны.");
      phoneInput.reportValidity();
      return;
    }
    renderReview();
  });

  $("#help-final").textContent = catalog.demo ? "Сформируйте пробный заказ. Текст можно скопировать или открыть в WhatsApp." :
    validWhatsapp ? "Сформируйте заказ и отправьте подготовленное сообщение в WhatsApp." : "Сформируйте заказ и скопируйте его для продавца.";
  document.querySelectorAll("[data-help]").forEach((button) => button.addEventListener("click", () => helpDialog.showModal()));
  helpDialog.querySelectorAll("[data-close-help]").forEach((button) => button.addEventListener("click", () => helpDialog.close()));
  helpDialog.addEventListener("click", (event) => { if (event.target === helpDialog) helpDialog.close(); });
  $("#demo-note").hidden = !catalog.demo;
  for (const id of cards.keys()) refreshCard(id);
  applyFilter();
  refreshCartBadge();
})();
