// Replace this demo data with the reviewed customer-facing fields from the finished workbook.
// Prices use integer tyiyn. Photo paths are relative to dist/images.
const KOSMOS_CATALOG = {
  schemaVersion: 1,
  currency: "KGS",
  demo: true,
  whatsapp: "996999939007",
  categories: [
    { id: "pack", name: "Упаковка" },
    { id: "stationery", name: "Канцтовары" },
    { id: "home", name: "Хозтовары" },
    { id: "toys", name: "Игрушки" },
    { id: "accessories", name: "Аксессуары" }
  ],
  products: [
    { id: "demo-01", sku: "DEMO-01", category: "pack", name: "Пакет цветочный", unit: "шт.", retail: 10000, wholesale: { price: 9000, from: 5 }, image: "flower-bags.webp" },
    { id: "demo-02", sku: "DEMO-02", category: "stationery", name: "Тетрадь, 48 листов", unit: "шт.", retail: 2500, wholesale: { price: 2300, from: 10 }, image: "notebook.webp" },
    { id: "demo-03", sku: "DEMO-03", category: "home", name: "Перчатки хозяйственные", unit: "пара", retail: 3500, wholesale: { price: 3000, from: 20 }, image: "gloves.webp" },
    { id: "demo-04", sku: "DEMO-04", category: "toys", name: "Слайм", unit: "шт.", retail: 5000, wholesale: { price: 4000, from: 10 }, image: "slime.webp" },
    { id: "demo-05", sku: "DEMO-05", category: "pack", name: "Контейнер с крышкой", unit: "упак.", retail: 12000, wholesale: { price: 11000, from: 5 }, image: "food-container.webp" },
    { id: "demo-06", sku: "DEMO-06", category: "accessories", name: "Кабель USB-C", unit: "шт.", retail: 4500, wholesale: { price: 4000, from: 20 }, image: "usb-c.webp" },
    { id: "demo-07", sku: "DEMO-07", category: "stationery", name: "Ручка гелевая, чёрная", unit: "шт.", retail: 14000, wholesale: { price: 13000, from: 5 }, image: "gel-pen.webp" },
    { id: "demo-08", sku: "DEMO-08", category: "home", name: "Губка для посуды", unit: "шт.", retail: 2500, image: "sponge.webp" }
  ]
};
