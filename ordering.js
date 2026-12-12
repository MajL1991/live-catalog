(() => {
  "use strict";

  const MAX_QUANTITY = 9999;
  const moneyFormat = new Intl.NumberFormat("ru-KG", { maximumFractionDigits: 2 });
  const validKey = /^[a-z0-9][a-z0-9-]{0,49}$/;
  const positiveInteger = (value) => Number.isSafeInteger(value) && value > 0;
  const money = (minor) => moneyFormat.format(minor / 100) + " сом";
  const unitPrice = (item, count) => item.wholesale && count >= item.wholesale.from ? item.wholesale.price : item.retail;

  function validate(catalog) {
    if (catalog.schemaVersion !== 1 || catalog.currency !== "KGS" ||
        !Array.isArray(catalog.categories) || !Array.isArray(catalog.products)) throw new Error("Invalid catalog");
    const categories = new Set();
    for (const category of catalog.categories) {
      if (typeof category.id !== "string" || category.id === "all" || !validKey.test(category.id) || categories.has(category.id) || !category.name?.trim()) throw new Error("Invalid category");
      categories.add(category.id);
    }
    const ids = new Set();
    for (const item of catalog.products) {
      const hasPrice = positiveInteger(item.retail) && item.retail <= 1_000_000_000;
      if (typeof item.id !== "string" || !validKey.test(item.id) || ids.has(item.id) || !categories.has(item.category) || !item.name?.trim() ||
          !item.unit?.trim() || (!hasPrice && item.retail !== null)) throw new Error("Invalid product");
      const wholesale = item.wholesale;
      if (wholesale && (!hasPrice || !positiveInteger(wholesale.price) || wholesale.price >= item.retail ||
          !positiveInteger(wholesale.from) || wholesale.from > MAX_QUANTITY)) throw new Error("Invalid wholesale rule");
      ids.add(item.id);
    }
    return catalog;
  }

  function quantity(raw, fallback = 1, cap = MAX_QUANTITY) {
    const value = typeof raw === "string" && !/^\d{1,8}$/.test(raw.trim()) ? NaN : Number(raw);
    return Math.max(1, Math.min(cap, positiveInteger(value) ? value : fallback));
  }

  function restoreCart(raw, products) {
    const cart = new Map();
    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return cart;
    for (const [id, count] of Object.entries(raw)) {
      const item = products.get(id);
      if (item && item.retail !== null && positiveInteger(count) && count <= MAX_QUANTITY) cart.set(id, count);
    }
    return cart;
  }

  function totals(cart, products) {
    const lines = [];
    let sum = 0;
    let savings = 0;
    for (const [id, count] of cart) {
      const item = products.get(id);
      if (!item || item.retail === null || !positiveInteger(count) || count > MAX_QUANTITY) continue;
      const price = unitPrice(item, count);
      const lineSum = price * count;
      sum += lineSum;
      savings += (item.retail - price) * count;
      lines.push({ item, count, price, lineSum });
    }
    return { lines, sum, savings };
  }

  function orderText(customer, summary, demo) {
    const text = [demo ? "ПРОБНЫЙ ЗАКАЗ · LIVE" : "ЗАКАЗ · LIVE", "", "Магазин: " + customer.shop, "Телефон: " + customer.phone];
    if (customer.address) text.push("Адрес: " + customer.address);
    text.push("", ...summary.lines.map(({item,count,price,lineSum}, i) =>
      (i + 1) + ". " + item.name + " — " + count + " " + item.unit + " × " + money(price) + " = " + money(lineSum)),
      "", "Итого: " + money(summary.sum));
    if (customer.comment) text.push("Комментарий: " + customer.comment);
    return text.join("\n");
  }

  globalThis.KosmosOrdering = Object.freeze({ MAX_QUANTITY, validate, quantity, unitPrice, money, restoreCart, totals, orderText });
})();
