// Prices use integer tyiyn. Products without a confirmed price use null.
const KOSMOS_CATALOG = {
  "schemaVersion": 1,
  "currency": "KGS",
  "demo": false,
  "whatsapp": "996999939007",
  "categories": [
    {
      "id": "home",
      "name": "Хозтовары"
    },
    {
      "id": "stationery",
      "name": "Канцтовары"
    },
    {
      "id": "toys",
      "name": "Игрушки"
    },
    {
      "id": "chargers",
      "name": "Зарядники"
    },
    {
      "id": "food",
      "name": "Продукты"
    },
    {
      "id": "bags",
      "name": "Пакеты"
    }
  ],
  "products": [
    {
      "id": "1",
      "category": "home",
      "name": "120 ват",
      "unit": "шт.",
      "retail": 50000,
      "wholesale": {
        "price": 45000,
        "from": 10
      }
    },
    {
      "id": "2",
      "category": "chargers",
      "name": "14 про макс",
      "unit": "шт.",
      "retail": 35000,
      "wholesale": {
        "price": 30000,
        "from": 10
      }
    },
    {
      "id": "3",
      "category": "chargers",
      "name": "14 про макс люкс",
      "unit": "шт.",
      "retail": 80000
    },
    {
      "id": "4",
      "category": "chargers",
      "name": "14 про макс ориг",
      "unit": "шт.",
      "retail": 100000
    },
    {
      "id": "5",
      "category": "home",
      "name": "15 ват",
      "unit": "шт.",
      "retail": 70000,
      "wholesale": {
        "price": 65000,
        "from": 2
      },
      "image": "product-5.webp"
    },
    {
      "id": "6",
      "category": "home",
      "name": "20ват",
      "unit": "шт.",
      "retail": 85000,
      "wholesale": {
        "price": 80000,
        "from": 2
      }
    },
    {
      "id": "7",
      "category": "chargers",
      "name": "24лист",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "8",
      "category": "chargers",
      "name": "25 ват комплект",
      "unit": "шт.",
      "retail": 30000,
      "wholesale": {
        "price": 28000,
        "from": 4
      }
    },
    {
      "id": "9",
      "category": "stationery",
      "name": "36 лист",
      "unit": "шт.",
      "retail": 32000,
      "wholesale": {
        "price": 30000,
        "from": 2
      }
    },
    {
      "id": "10",
      "category": "chargers",
      "name": "3в1 машинка",
      "unit": "шт.",
      "retail": 45000,
      "image": "product-10.webp"
    },
    {
      "id": "11",
      "category": "home",
      "name": "3в1 тряпка деш",
      "unit": "шт.",
      "retail": 3000,
      "wholesale": {
        "price": 2800,
        "from": 20
      }
    },
    {
      "id": "12",
      "category": "home",
      "name": "3в1 тряпка ориг",
      "unit": "шт.",
      "retail": 5000,
      "wholesale": {
        "price": 4800,
        "from": 20
      },
      "image": "product-12.webp"
    },
    {
      "id": "13",
      "category": "chargers",
      "name": "45 ват",
      "unit": "шт.",
      "retail": 45000,
      "wholesale": {
        "price": 42000,
        "from": 5
      }
    },
    {
      "id": "14",
      "category": "stationery",
      "name": "48 лист",
      "unit": "шт.",
      "retail": 25000,
      "wholesale": {
        "price": 20000,
        "from": 2
      }
    },
    {
      "id": "15",
      "category": "chargers",
      "name": "67 ват",
      "unit": "шт.",
      "retail": 30000,
      "wholesale": {
        "price": 28000,
        "from": 5
      }
    },
    {
      "id": "16",
      "category": "toys",
      "name": "777 машина",
      "unit": "шт.",
      "retail": 18000,
      "wholesale": {
        "price": 16000,
        "from": 5
      }
    },
    {
      "id": "17",
      "category": "stationery",
      "name": "8грамм",
      "unit": "шт.",
      "retail": 36000
    },
    {
      "id": "18",
      "category": "stationery",
      "name": "96 лист",
      "unit": "шт.",
      "retail": 22500,
      "wholesale": {
        "price": 20000,
        "from": 2
      }
    },
    {
      "id": "19",
      "category": "home",
      "name": "9ват",
      "unit": "шт.",
      "retail": 50000
    },
    {
      "id": "20",
      "category": "stationery",
      "name": "А4 лист",
      "unit": "шт.",
      "retail": 35000,
      "wholesale": {
        "price": 34000,
        "from": 5
      },
      "image": "product-20.webp"
    },
    {
      "id": "21",
      "category": "stationery",
      "name": "Альбом большой",
      "unit": "шт.",
      "retail": 4000,
      "wholesale": {
        "price": 3500,
        "from": 20
      }
    },
    {
      "id": "22",
      "category": "stationery",
      "name": "Альбом мал 24л",
      "unit": "шт.",
      "retail": 3500,
      "wholesale": {
        "price": 3000,
        "from": 20
      },
      "image": "product-22.webp"
    },
    {
      "id": "23",
      "category": "food",
      "name": "Аск кислота",
      "unit": "шт.",
      "retail": 28000,
      "wholesale": {
        "price": 26000,
        "from": 2
      }
    },
    {
      "id": "24",
      "category": "home",
      "name": "Бави 350гр",
      "unit": "шт.",
      "retail": 23000,
      "wholesale": {
        "price": 22000,
        "from": 15
      }
    },
    {
      "id": "25",
      "category": "home",
      "name": "Бави 60гр",
      "unit": "шт.",
      "retail": 72000,
      "wholesale": {
        "price": 66000,
        "from": 2
      },
      "image": "product-25.webp"
    },
    {
      "id": "26",
      "category": "stationery",
      "name": "Балл ручка",
      "unit": "шт.",
      "retail": 16000
    },
    {
      "id": "27",
      "category": "stationery",
      "name": "Блокнот женский",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "28",
      "category": "stationery",
      "name": "Блокнот мужской",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "29",
      "category": "stationery",
      "name": "Булавка короб",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "30",
      "category": "chargers",
      "name": "Вжр 353",
      "unit": "шт.",
      "retail": 45000
    },
    {
      "id": "31",
      "category": "home",
      "name": "Газ",
      "unit": "шт.",
      "retail": 7500,
      "wholesale": {
        "price": 7000,
        "from": 24
      }
    },
    {
      "id": "32",
      "category": "home",
      "name": "Губка пчелка",
      "unit": "шт.",
      "retail": 6000
    },
    {
      "id": "33",
      "category": "stationery",
      "name": "Дневник",
      "unit": "шт.",
      "retail": 3500,
      "wholesale": {
        "price": 3200,
        "from": 15
      }
    },
    {
      "id": "34",
      "category": "home",
      "name": "Дорко",
      "unit": "шт.",
      "retail": 30000,
      "image": "product-34.webp"
    },
    {
      "id": "35",
      "category": "toys",
      "name": "Дрон",
      "unit": "шт.",
      "retail": 65000,
      "wholesale": {
        "price": 60000,
        "from": 5
      }
    },
    {
      "id": "36",
      "category": "toys",
      "name": "Жигули узб",
      "unit": "шт.",
      "retail": 14000
    },
    {
      "id": "37",
      "category": "home",
      "name": "Зажигалка",
      "unit": "шт.",
      "retail": 60000,
      "wholesale": {
        "price": 55000,
        "from": 2
      },
      "image": "product-37.webp"
    },
    {
      "id": "38",
      "category": "toys",
      "name": "Заколка",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 18000,
        "from": 2
      }
    },
    {
      "id": "39",
      "category": "chargers",
      "name": "Зарядник айфон",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "40",
      "category": "chargers",
      "name": "Зарядник тайпси",
      "unit": "шт.",
      "retail": 18000,
      "wholesale": {
        "price": 16000,
        "from": 10
      }
    },
    {
      "id": "41",
      "category": "food",
      "name": "Зизи боль",
      "unit": "шт.",
      "retail": 13000
    },
    {
      "id": "42",
      "category": "food",
      "name": "Зизи пласт",
      "unit": "шт.",
      "retail": 12000,
      "wholesale": {
        "price": 11500,
        "from": 5
      }
    },
    {
      "id": "43",
      "category": "food",
      "name": "Зизи чупс",
      "unit": "шт.",
      "retail": 32000
    },
    {
      "id": "44",
      "category": "home",
      "name": "Зубочистка",
      "unit": "шт.",
      "retail": 20000,
      "image": "product-44.webp"
    },
    {
      "id": "45",
      "category": "toys",
      "name": "Инструмент",
      "unit": "шт.",
      "retail": 16000
    },
    {
      "id": "46",
      "category": "stationery",
      "name": "ККМ",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 18000,
        "from": 3
      }
    },
    {
      "id": "47",
      "category": "food",
      "name": "Канго",
      "unit": "шт.",
      "retail": 13000,
      "wholesale": {
        "price": 12500,
        "from": 10
      }
    },
    {
      "id": "48",
      "category": "home",
      "name": "Кусачки дор",
      "unit": "шт.",
      "retail": 42000,
      "wholesale": {
        "price": 40000,
        "from": 2
      }
    },
    {
      "id": "49",
      "category": "toys",
      "name": "Лазер",
      "unit": "шт.",
      "retail": 32000,
      "wholesale": {
        "price": 30000,
        "from": 2
      },
      "image": "product-49.webp"
    },
    {
      "id": "50",
      "category": "stationery",
      "name": "Линейка",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "51",
      "category": "toys",
      "name": "Лифан",
      "unit": "шт.",
      "retail": 90000,
      "wholesale": {
        "price": 84000,
        "from": 2
      }
    },
    {
      "id": "52",
      "category": "bags",
      "name": "М пакет",
      "unit": "шт.",
      "retail": 8000,
      "wholesale": {
        "price": 7500,
        "from": 10
      },
      "image": "product-52.webp"
    },
    {
      "id": "53",
      "category": "stationery",
      "name": "Макс ручка красный",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "54",
      "category": "stationery",
      "name": "Макс ручка ориг красный",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "55",
      "category": "stationery",
      "name": "Макс ручка синий",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "56",
      "category": "home",
      "name": "Маркер",
      "unit": "шт.",
      "retail": 15000,
      "wholesale": {
        "price": 13000,
        "from": 5
      },
      "image": "product-56.webp"
    },
    {
      "id": "57",
      "category": "food",
      "name": "Маша",
      "unit": "шт.",
      "retail": 14000
    },
    {
      "id": "58",
      "category": "toys",
      "name": "Машина спец",
      "unit": "шт.",
      "retail": 18000,
      "wholesale": {
        "price": 16000,
        "from": 10
      }
    },
    {
      "id": "59",
      "category": "toys",
      "name": "Мед набор",
      "unit": "шт.",
      "retail": 13000
    },
    {
      "id": "60",
      "category": "toys",
      "name": "Мяч деш вол",
      "unit": "шт.",
      "retail": 13500,
      "wholesale": {
        "price": 13000,
        "from": 10
      }
    },
    {
      "id": "61",
      "category": "toys",
      "name": "Мяч деш фут",
      "unit": "шт.",
      "retail": 13500,
      "wholesale": {
        "price": 13000,
        "from": 10
      }
    },
    {
      "id": "62",
      "category": "toys",
      "name": "Мяч микасса фут",
      "unit": "шт.",
      "retail": 25000,
      "wholesale": {
        "price": 24000,
        "from": 10
      },
      "image": "product-62.webp"
    },
    {
      "id": "63",
      "category": "food",
      "name": "Назар клубника",
      "unit": "шт.",
      "retail": 30000
    },
    {
      "id": "64",
      "category": "food",
      "name": "Назар син",
      "unit": "шт.",
      "retail": 30000
    },
    {
      "id": "65",
      "category": "chargers",
      "name": "Наушник дор",
      "unit": "шт.",
      "retail": 13000
    },
    {
      "id": "66",
      "category": "chargers",
      "name": "Наушник м97",
      "unit": "шт.",
      "retail": 8000,
      "image": "product-66.webp"
    },
    {
      "id": "67",
      "category": "stationery",
      "name": "Обложка",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-67.webp"
    },
    {
      "id": "68",
      "category": "home",
      "name": "Обувь щетка",
      "unit": "шт.",
      "retail": 2500,
      "wholesale": {
        "price": 2200,
        "from": 20
      }
    },
    {
      "id": "69",
      "category": "stationery",
      "name": "Пазл",
      "unit": "шт.",
      "retail": 12000
    },
    {
      "id": "70",
      "category": "stationery",
      "name": "Пазл пачка",
      "unit": "шт.",
      "retail": 19000,
      "wholesale": {
        "price": 18000,
        "from": 4
      }
    },
    {
      "id": "71",
      "category": "home",
      "name": "Перчатка S",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 18000,
        "from": 2
      }
    },
    {
      "id": "72",
      "category": "stationery",
      "name": "Пиано",
      "unit": "шт.",
      "retail": 75000
    },
    {
      "id": "73",
      "category": "toys",
      "name": "Пист лазер",
      "unit": "шт.",
      "retail": 7500,
      "wholesale": {
        "price": 7000,
        "from": 15
      },
      "image": "product-73.webp"
    },
    {
      "id": "74",
      "category": "stationery",
      "name": "Пластилин",
      "unit": "шт.",
      "retail": 4000,
      "wholesale": {
        "price": 3500,
        "from": 15
      },
      "image": "product-74.webp"
    },
    {
      "id": "75",
      "category": "toys",
      "name": "Пузырь боль",
      "unit": "шт.",
      "retail": 84000,
      "wholesale": {
        "price": 80000,
        "from": 2
      }
    },
    {
      "id": "76",
      "category": "toys",
      "name": "Пуля желт",
      "unit": "шт.",
      "retail": 32000
    },
    {
      "id": "77",
      "category": "home",
      "name": "Рапира",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "78",
      "category": "toys",
      "name": "Резинка токид",
      "unit": "шт.",
      "retail": 16000
    },
    {
      "id": "79",
      "category": "home",
      "name": "Скоч 40-30",
      "unit": "шт.",
      "retail": 18000,
      "wholesale": {
        "price": 16000,
        "from": 2
      },
      "image": "product-79.webp"
    },
    {
      "id": "80",
      "category": "home",
      "name": "Сони",
      "unit": "шт.",
      "retail": 48000,
      "wholesale": {
        "price": 46000,
        "from": 2
      }
    },
    {
      "id": "81",
      "category": "home",
      "name": "Сони мал",
      "unit": "шт.",
      "retail": 38000,
      "wholesale": {
        "price": 36000,
        "from": 2
      }
    },
    {
      "id": "82",
      "category": "stationery",
      "name": "Стир ручка",
      "unit": "шт.",
      "retail": 13000,
      "wholesale": {
        "price": 11000,
        "from": 10
      }
    },
    {
      "id": "83",
      "category": "food",
      "name": "Таблетка аск",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "84",
      "category": "toys",
      "name": "Темир пист",
      "unit": "шт.",
      "retail": 45000
    },
    {
      "id": "85",
      "category": "stationery",
      "name": "Точилка",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "86",
      "category": "chargers",
      "name": "Трикс",
      "unit": "шт.",
      "retail": null
    },
    {
      "id": "87",
      "category": "food",
      "name": "Трикс кола",
      "unit": "шт.",
      "retail": 15000,
      "wholesale": {
        "price": 14500,
        "from": 2
      },
      "image": "product-87.webp"
    },
    {
      "id": "88",
      "category": "food",
      "name": "Трикс манго",
      "unit": "шт.",
      "retail": 15000,
      "wholesale": {
        "price": 14500,
        "from": 2
      }
    },
    {
      "id": "89",
      "category": "food",
      "name": "Трикс ягоды",
      "unit": "шт.",
      "retail": 15000,
      "wholesale": {
        "price": 14500,
        "from": 2
      }
    },
    {
      "id": "90",
      "category": "stationery",
      "name": "Циркуль",
      "unit": "шт.",
      "retail": 6000,
      "wholesale": {
        "price": 5500,
        "from": 12
      },
      "image": "product-90.webp"
    },
    {
      "id": "91",
      "category": "toys",
      "name": "Шар ориг",
      "unit": "шт.",
      "retail": 25000,
      "wholesale": {
        "price": 23000,
        "from": 4
      },
      "image": "product-91.webp"
    },
    {
      "id": "92",
      "category": "food",
      "name": "Элемент",
      "unit": "шт.",
      "retail": 30000,
      "wholesale": {
        "price": 28000,
        "from": 2
      },
      "image": "product-92.webp"
    },
    {
      "id": "93",
      "category": "chargers",
      "name": "автоголовка двойной",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "94",
      "category": "chargers",
      "name": "автоголовка хоко",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "95",
      "category": "toys",
      "name": "автомат узб",
      "unit": "шт.",
      "retail": 8500
    },
    {
      "id": "96",
      "category": "chargers",
      "name": "аирподс",
      "unit": "шт.",
      "retail": 80000
    },
    {
      "id": "97",
      "category": "chargers",
      "name": "аирподс деш",
      "unit": "шт.",
      "retail": 35000
    },
    {
      "id": "98",
      "category": "chargers",
      "name": "айфон аукс",
      "unit": "шт.",
      "retail": 12000,
      "wholesale": {
        "price": 10000,
        "from": 10
      },
      "image": "product-98.webp"
    },
    {
      "id": "100",
      "category": "toys",
      "name": "антистрес",
      "unit": "шт.",
      "retail": 42000
    },
    {
      "id": "101",
      "category": "chargers",
      "name": "аукс",
      "unit": "шт.",
      "retail": 4000,
      "image": "product-101.webp"
    },
    {
      "id": "102",
      "category": "chargers",
      "name": "бачи айфон",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "103",
      "category": "chargers",
      "name": "бачи тайпси",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "104",
      "category": "chargers",
      "name": "бачи тайпси айфон",
      "unit": "шт.",
      "retail": 12000,
      "wholesale": {
        "price": 10000,
        "from": 5
      }
    },
    {
      "id": "105",
      "category": "chargers",
      "name": "бачи тайпси тайпси",
      "unit": "шт.",
      "retail": 12000,
      "wholesale": {
        "price": 10000,
        "from": 5
      }
    },
    {
      "id": "106",
      "category": "bags",
      "name": "без ручка 1000",
      "unit": "шт.",
      "retail": 14000,
      "wholesale": {
        "price": 13500,
        "from": 4
      }
    },
    {
      "id": "107",
      "category": "food",
      "name": "био курт",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "108",
      "category": "home",
      "name": "блеск",
      "unit": "шт.",
      "retail": 35000
    },
    {
      "id": "109",
      "category": "stationery",
      "name": "блокнот мал",
      "unit": "шт.",
      "retail": 3500
    },
    {
      "id": "110",
      "category": "chargers",
      "name": "борофон головка",
      "unit": "шт.",
      "retail": 14000
    },
    {
      "id": "111",
      "category": "bags",
      "name": "бочка пакет",
      "unit": "шт.",
      "retail": 18000,
      "wholesale": {
        "price": 17500,
        "from": 10
      },
      "image": "product-111.webp"
    },
    {
      "id": "112",
      "category": "home",
      "name": "булавки идиш",
      "unit": "шт.",
      "retail": 16000
    },
    {
      "id": "113",
      "category": "stationery",
      "name": "булавки пачка",
      "unit": "шт.",
      "retail": 10000
    },
    {
      "id": "114",
      "category": "stationery",
      "name": "булавки пачка дор",
      "unit": "шт.",
      "retail": 12000
    },
    {
      "id": "115",
      "category": "chargers",
      "name": "бх54 микро",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "116",
      "category": "home",
      "name": "вазелин",
      "unit": "шт.",
      "retail": 48000
    },
    {
      "id": "117",
      "category": "food",
      "name": "ванилин",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 19000,
        "from": 5
      }
    },
    {
      "id": "118",
      "category": "home",
      "name": "варежка",
      "unit": "шт.",
      "retail": 3500
    },
    {
      "id": "119",
      "category": "bags",
      "name": "весовой пакет",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 19000,
        "from": 5
      }
    },
    {
      "id": "120",
      "category": "bags",
      "name": "вилка",
      "unit": "шт.",
      "retail": 10000,
      "wholesale": {
        "price": 9000,
        "from": 10
      }
    },
    {
      "id": "121",
      "category": "home",
      "name": "вилка",
      "unit": "шт.",
      "retail": 3500
    },
    {
      "id": "122",
      "category": "stationery",
      "name": "гел ручка красный",
      "unit": "шт.",
      "retail": 14000,
      "image": "product-122.webp"
    },
    {
      "id": "123",
      "category": "stationery",
      "name": "гел ручка синий",
      "unit": "шт.",
      "retail": 14000,
      "image": "product-123.webp"
    },
    {
      "id": "124",
      "category": "stationery",
      "name": "гел ручка черный",
      "unit": "шт.",
      "retail": 14000,
      "image": "product-124.webp"
    },
    {
      "id": "125",
      "category": "toys",
      "name": "гелик мал",
      "unit": "шт.",
      "retail": 4000
    },
    {
      "id": "126",
      "category": "chargers",
      "name": "головка",
      "unit": "шт.",
      "retail": 12000
    },
    {
      "id": "127",
      "category": "chargers",
      "name": "головка 120",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "128",
      "category": "chargers",
      "name": "головка 67",
      "unit": "шт.",
      "retail": 16000
    },
    {
      "id": "129",
      "category": "home",
      "name": "губка крем",
      "unit": "шт.",
      "retail": 54000,
      "wholesale": {
        "price": 50400,
        "from": 2
      }
    },
    {
      "id": "130",
      "category": "home",
      "name": "губка синий",
      "unit": "шт.",
      "retail": 3500
    },
    {
      "id": "131",
      "category": "home",
      "name": "гугут",
      "unit": "шт.",
      "retail": 1800,
      "wholesale": {
        "price": 1750,
        "from": 100
      }
    },
    {
      "id": "132",
      "category": "bags",
      "name": "гул пакет",
      "unit": "шт.",
      "retail": 1000,
      "wholesale": {
        "price": 900,
        "from": 100
      }
    },
    {
      "id": "133",
      "category": "bags",
      "name": "гул пакет деш",
      "unit": "шт.",
      "retail": 500,
      "wholesale": {
        "price": 450,
        "from": 100
      }
    },
    {
      "id": "136",
      "category": "home",
      "name": "двухсторонний маркер",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "137",
      "category": "stationery",
      "name": "дело",
      "unit": "шт.",
      "retail": 16000
    },
    {
      "id": "138",
      "category": "chargers",
      "name": "держак",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "139",
      "category": "stationery",
      "name": "детский ножницы",
      "unit": "шт.",
      "retail": 2500,
      "wholesale": {
        "price": 2000,
        "from": 24
      }
    },
    {
      "id": "140",
      "category": "home",
      "name": "дихлофос",
      "unit": "шт.",
      "retail": 9000,
      "wholesale": {
        "price": 8500,
        "from": 10
      }
    },
    {
      "id": "141",
      "category": "home",
      "name": "дорко синий",
      "unit": "шт.",
      "retail": 60000
    },
    {
      "id": "142",
      "category": "toys",
      "name": "ежик мяч",
      "unit": "шт.",
      "retail": 1500
    },
    {
      "id": "143",
      "category": "toys",
      "name": "жигули",
      "unit": "шт.",
      "retail": 32000
    },
    {
      "id": "144",
      "category": "stationery",
      "name": "замаска",
      "unit": "шт.",
      "retail": 45000,
      "wholesale": {
        "price": 43000,
        "from": 2
      },
      "image": "product-144.webp"
    },
    {
      "id": "145",
      "category": "chargers",
      "name": "зарядник микро",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "146",
      "category": "home",
      "name": "зерколо",
      "unit": "шт.",
      "retail": 96000
    },
    {
      "id": "147",
      "category": "home",
      "name": "зуб щетка",
      "unit": "шт.",
      "retail": 3000,
      "wholesale": {
        "price": 2700,
        "from": 50
      }
    },
    {
      "id": "148",
      "category": "home",
      "name": "зубная нит",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "149",
      "category": "home",
      "name": "зым",
      "unit": "шт.",
      "retail": 6000,
      "wholesale": {
        "price": 5500,
        "from": 10
      }
    },
    {
      "id": "150",
      "category": "home",
      "name": "иголка",
      "unit": "шт.",
      "retail": 1200,
      "wholesale": {
        "price": 1000,
        "from": 20
      }
    },
    {
      "id": "151",
      "category": "home",
      "name": "измырь",
      "unit": "шт.",
      "retail": 2000
    },
    {
      "id": "152",
      "category": "home",
      "name": "изолента синий",
      "unit": "шт.",
      "retail": 20000,
      "image": "product-152.webp"
    },
    {
      "id": "153",
      "category": "home",
      "name": "изолента черный",
      "unit": "шт.",
      "retail": 20000,
      "image": "product-153.webp"
    },
    {
      "id": "154",
      "category": "home",
      "name": "иштон резинка",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "155",
      "category": "chargers",
      "name": "кабель айфон",
      "unit": "шт.",
      "retail": 4500,
      "wholesale": {
        "price": 4000,
        "from": 10
      },
      "image": "product-155.webp"
    },
    {
      "id": "156",
      "category": "chargers",
      "name": "кабель микро",
      "unit": "шт.",
      "retail": 4500,
      "wholesale": {
        "price": 4000,
        "from": 10
      }
    },
    {
      "id": "157",
      "category": "chargers",
      "name": "кабель тайпси",
      "unit": "шт.",
      "retail": 4500,
      "wholesale": {
        "price": 4000,
        "from": 10
      },
      "image": "product-157.webp"
    },
    {
      "id": "158",
      "category": "stationery",
      "name": "канкулятор",
      "unit": "шт.",
      "retail": 32000,
      "wholesale": {
        "price": 30000,
        "from": 2
      }
    },
    {
      "id": "159",
      "category": "stationery",
      "name": "карандаш",
      "unit": "шт.",
      "retail": 4000
    },
    {
      "id": "160",
      "category": "stationery",
      "name": "карандаш 6 шт",
      "unit": "шт.",
      "retail": 2000
    },
    {
      "id": "161",
      "category": "home",
      "name": "кенгуру тряпка",
      "unit": "шт.",
      "retail": 10000,
      "wholesale": {
        "price": 9000,
        "from": 10
      },
      "image": "product-161.webp"
    },
    {
      "id": "162",
      "category": "food",
      "name": "кент разрых",
      "unit": "шт.",
      "retail": 22000,
      "wholesale": {
        "price": 20000,
        "from": 5
      },
      "image": "product-162.webp"
    },
    {
      "id": "163",
      "category": "stationery",
      "name": "клей 15 грамм",
      "unit": "шт.",
      "retail": 40000
    },
    {
      "id": "164",
      "category": "home",
      "name": "клетка",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "165",
      "category": "bags",
      "name": "клубника пакет",
      "unit": "шт.",
      "retail": 12000,
      "wholesale": {
        "price": 11500,
        "from": 10
      },
      "image": "product-165.webp"
    },
    {
      "id": "166",
      "category": "stationery",
      "name": "км ручка",
      "unit": "шт.",
      "retail": 42000,
      "image": "product-166.webp"
    },
    {
      "id": "167",
      "category": "stationery",
      "name": "конверт",
      "unit": "шт.",
      "retail": 10000
    },
    {
      "id": "168",
      "category": "bags",
      "name": "контейнер",
      "unit": "шт.",
      "retail": 13000,
      "wholesale": {
        "price": 12500,
        "from": 10
      }
    },
    {
      "id": "169",
      "category": "bags",
      "name": "контейнер литровка",
      "unit": "шт.",
      "retail": 35000
    },
    {
      "id": "170",
      "category": "home",
      "name": "корейский мачалка",
      "unit": "шт.",
      "retail": 8000,
      "wholesale": {
        "price": 7000,
        "from": 10
      }
    },
    {
      "id": "171",
      "category": "home",
      "name": "кореский губка",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "172",
      "category": "home",
      "name": "кореский мачалка",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "173",
      "category": "home",
      "name": "крем деш",
      "unit": "шт.",
      "retail": 26000
    },
    {
      "id": "174",
      "category": "home",
      "name": "крем дорогой",
      "unit": "шт.",
      "retail": 4000,
      "wholesale": {
        "price": 3800,
        "from": 20
      }
    },
    {
      "id": "175",
      "category": "home",
      "name": "крем корич",
      "unit": "шт.",
      "retail": 26000
    },
    {
      "id": "176",
      "category": "home",
      "name": "крыса",
      "unit": "шт.",
      "retail": 40000,
      "wholesale": {
        "price": 38000,
        "from": 2
      }
    },
    {
      "id": "177",
      "category": "toys",
      "name": "кубик рубик",
      "unit": "шт.",
      "retail": 7000,
      "wholesale": {
        "price": 6500,
        "from": 10
      }
    },
    {
      "id": "178",
      "category": "toys",
      "name": "кукла мал",
      "unit": "шт.",
      "retail": 14000,
      "image": "product-178.webp"
    },
    {
      "id": "179",
      "category": "home",
      "name": "кусачки деш",
      "unit": "шт.",
      "retail": 30000,
      "wholesale": {
        "price": 28000,
        "from": 2
      }
    },
    {
      "id": "180",
      "category": "home",
      "name": "кусачки набор мал",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "181",
      "category": "home",
      "name": "лампочка 100ват",
      "unit": "шт.",
      "retail": 2500,
      "wholesale": {
        "price": 2400,
        "from": 100
      }
    },
    {
      "id": "182",
      "category": "home",
      "name": "лампочка 150 ват",
      "unit": "шт.",
      "retail": 3200,
      "wholesale": {
        "price": 3000,
        "from": 100
      }
    },
    {
      "id": "183",
      "category": "home",
      "name": "лампочка батарея",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "184",
      "category": "home",
      "name": "лампочка батарея тайпси",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "185",
      "category": "toys",
      "name": "лизун",
      "unit": "шт.",
      "retail": 43000
    },
    {
      "id": "186",
      "category": "stationery",
      "name": "линия мал",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "187",
      "category": "toys",
      "name": "липучка",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 18000,
        "from": 2
      },
      "image": "product-187.webp"
    },
    {
      "id": "188",
      "category": "bags",
      "name": "ложка",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "189",
      "category": "stationery",
      "name": "ложка",
      "unit": "шт.",
      "retail": 5000
    },
    {
      "id": "190",
      "category": "toys",
      "name": "лук",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "191",
      "category": "stationery",
      "name": "макс ручка зелен",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "192",
      "category": "stationery",
      "name": "макс ручка ориг синий",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "193",
      "category": "stationery",
      "name": "макс ручка черный",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "194",
      "category": "stationery",
      "name": "максрайтер люва",
      "unit": "шт.",
      "retail": 75000
    },
    {
      "id": "195",
      "category": "home",
      "name": "малхам",
      "unit": "шт.",
      "retail": 58000,
      "image": "product-195.webp"
    },
    {
      "id": "196",
      "category": "home",
      "name": "малыш",
      "unit": "шт.",
      "retail": 11000,
      "wholesale": {
        "price": 10000,
        "from": 24
      }
    },
    {
      "id": "197",
      "category": "home",
      "name": "маркер деш",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "198",
      "category": "chargers",
      "name": "массажер",
      "unit": "шт.",
      "retail": 50000
    },
    {
      "id": "199",
      "category": "home",
      "name": "мачалка бантик",
      "unit": "шт.",
      "retail": 3500
    },
    {
      "id": "200",
      "category": "home",
      "name": "мачалка палчик",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "201",
      "category": "toys",
      "name": "машина пачка",
      "unit": "шт.",
      "retail": 30000
    },
    {
      "id": "202",
      "category": "chargers",
      "name": "машинка 860",
      "unit": "шт.",
      "retail": 60000
    },
    {
      "id": "203",
      "category": "chargers",
      "name": "машинка для волос",
      "unit": "шт.",
      "retail": 95000
    },
    {
      "id": "204",
      "category": "toys",
      "name": "машинка мал",
      "unit": "шт.",
      "retail": 2500
    },
    {
      "id": "205",
      "category": "home",
      "name": "мел",
      "unit": "шт.",
      "retail": 2000
    },
    {
      "id": "206",
      "category": "chargers",
      "name": "модулятор",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "207",
      "category": "toys",
      "name": "монты",
      "unit": "шт.",
      "retail": 96000
    },
    {
      "id": "208",
      "category": "bags",
      "name": "мусор пакет",
      "unit": "шт.",
      "retail": 3000
    },
    {
      "id": "209",
      "category": "home",
      "name": "муха клей",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "210",
      "category": "home",
      "name": "мыло духи",
      "unit": "шт.",
      "retail": 8500,
      "wholesale": {
        "price": 8000,
        "from": 36
      }
    },
    {
      "id": "211",
      "category": "home",
      "name": "мышь клей",
      "unit": "шт.",
      "retail": 25000,
      "image": "product-211.webp"
    },
    {
      "id": "212",
      "category": "toys",
      "name": "мяч мальнкий",
      "unit": "шт.",
      "retail": 8500
    },
    {
      "id": "213",
      "category": "toys",
      "name": "мяч микасса вол",
      "unit": "шт.",
      "retail": 25000,
      "wholesale": {
        "price": 24000,
        "from": 10
      }
    },
    {
      "id": "214",
      "category": "toys",
      "name": "мяч торгиз",
      "unit": "шт.",
      "retail": 3000
    },
    {
      "id": "215",
      "category": "toys",
      "name": "набор автомат",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "216",
      "category": "home",
      "name": "набор кусачки бол",
      "unit": "шт.",
      "retail": 40000
    },
    {
      "id": "217",
      "category": "food",
      "name": "назар арбуз",
      "unit": "шт.",
      "retail": 30000
    },
    {
      "id": "218",
      "category": "food",
      "name": "назар мята",
      "unit": "шт.",
      "retail": 30000
    },
    {
      "id": "219",
      "category": "stationery",
      "name": "наклейка",
      "unit": "шт.",
      "retail": 3500,
      "wholesale": {
        "price": 3000,
        "from": 10
      }
    },
    {
      "id": "220",
      "category": "chargers",
      "name": "напальчик",
      "unit": "шт.",
      "retail": 2000,
      "image": "product-220.webp"
    },
    {
      "id": "221",
      "category": "chargers",
      "name": "наушник деш",
      "unit": "шт.",
      "retail": 6000
    },
    {
      "id": "222",
      "category": "home",
      "name": "нитка бол Черная",
      "unit": "шт.",
      "retail": 36000
    },
    {
      "id": "223",
      "category": "chargers",
      "name": "нитка боль белая",
      "unit": "шт.",
      "retail": 36000
    },
    {
      "id": "224",
      "category": "home",
      "name": "нитка мал белая",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "225",
      "category": "home",
      "name": "нитка мал черная",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "226",
      "category": "home",
      "name": "ниткая мал",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "227",
      "category": "food",
      "name": "новый курт",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "228",
      "category": "stationery",
      "name": "ножницы большие",
      "unit": "шт.",
      "retail": 9000,
      "wholesale": {
        "price": 8000,
        "from": 12
      }
    },
    {
      "id": "229",
      "category": "stationery",
      "name": "ножницы мал",
      "unit": "шт.",
      "retail": 4000,
      "wholesale": {
        "price": 3500,
        "from": 12
      }
    },
    {
      "id": "230",
      "category": "stationery",
      "name": "ножницы сред",
      "unit": "шт.",
      "retail": 7000,
      "wholesale": {
        "price": 6000,
        "from": 12
      }
    },
    {
      "id": "231",
      "category": "home",
      "name": "палесос",
      "unit": "шт.",
      "retail": 7500
    },
    {
      "id": "232",
      "category": "stationery",
      "name": "папка",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "233",
      "category": "home",
      "name": "патрон",
      "unit": "шт.",
      "retail": 3000
    },
    {
      "id": "234",
      "category": "toys",
      "name": "паук машина",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "235",
      "category": "home",
      "name": "пеграмент",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "236",
      "category": "home",
      "name": "пергамент",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "237",
      "category": "home",
      "name": "перчатка Л",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 18000,
        "from": 2
      }
    },
    {
      "id": "238",
      "category": "home",
      "name": "перчатка М",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 18000,
        "from": 2
      }
    },
    {
      "id": "239",
      "category": "home",
      "name": "перчатка зелен",
      "unit": "шт.",
      "retail": 20000,
      "wholesale": {
        "price": 19000,
        "from": 10
      },
      "image": "product-239.webp"
    },
    {
      "id": "240",
      "category": "home",
      "name": "перчатка красная",
      "unit": "шт.",
      "retail": 8000,
      "wholesale": {
        "price": 7500,
        "from": 10
      },
      "image": "product-240.webp"
    },
    {
      "id": "241",
      "category": "home",
      "name": "перчатка синий",
      "unit": "шт.",
      "retail": 16000
    },
    {
      "id": "242",
      "category": "toys",
      "name": "пипка",
      "unit": "шт.",
      "retail": 500,
      "image": "product-242.webp"
    },
    {
      "id": "243",
      "category": "toys",
      "name": "пист обыч",
      "unit": "шт.",
      "retail": 6000
    },
    {
      "id": "244",
      "category": "home",
      "name": "пистолет клей",
      "unit": "шт.",
      "retail": 10000
    },
    {
      "id": "245",
      "category": "home",
      "name": "пистолет клей",
      "unit": "шт.",
      "retail": 30000
    },
    {
      "id": "246",
      "category": "home",
      "name": "пистолет клей шт",
      "unit": "шт.",
      "retail": 6000
    },
    {
      "id": "247",
      "category": "chargers",
      "name": "повербанк 10к",
      "unit": "шт.",
      "retail": 70000,
      "image": "product-247.webp"
    },
    {
      "id": "248",
      "category": "chargers",
      "name": "повербанк 20к",
      "unit": "шт.",
      "retail": 90000
    },
    {
      "id": "249",
      "category": "toys",
      "name": "полиция 02",
      "unit": "шт.",
      "retail": 2500
    },
    {
      "id": "250",
      "category": "stationery",
      "name": "простой карандаш",
      "unit": "шт.",
      "retail": 4000,
      "image": "product-250.webp"
    },
    {
      "id": "251",
      "category": "toys",
      "name": "пузырь сред",
      "unit": "шт.",
      "retail": 43000
    },
    {
      "id": "252",
      "category": "home",
      "name": "пул резинка",
      "unit": "шт.",
      "retail": 4000
    },
    {
      "id": "253",
      "category": "chargers",
      "name": "пуля автоголовка",
      "unit": "шт.",
      "retail": 10000
    },
    {
      "id": "254",
      "category": "home",
      "name": "пчак",
      "unit": "шт.",
      "retail": 5000
    },
    {
      "id": "255",
      "category": "home",
      "name": "раптор",
      "unit": "шт.",
      "retail": 9000
    },
    {
      "id": "256",
      "category": "stationery",
      "name": "расскразка",
      "unit": "шт.",
      "retail": 5500,
      "wholesale": {
        "price": 5000,
        "from": 10
      }
    },
    {
      "id": "257",
      "category": "home",
      "name": "резинка для денег",
      "unit": "шт.",
      "retail": 4000,
      "image": "product-257.webp"
    },
    {
      "id": "258",
      "category": "stationery",
      "name": "резинка стир",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "259",
      "category": "home",
      "name": "резинка черная",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "260",
      "category": "toys",
      "name": "ренж ровер",
      "unit": "шт.",
      "retail": 32000,
      "wholesale": {
        "price": 30000,
        "from": 6
      }
    },
    {
      "id": "261",
      "category": "bags",
      "name": "семочка пакет",
      "unit": "шт.",
      "retail": 12000,
      "wholesale": {
        "price": 11500,
        "from": 4
      }
    },
    {
      "id": "262",
      "category": "toys",
      "name": "скакалка",
      "unit": "шт.",
      "retail": 35000
    },
    {
      "id": "263",
      "category": "home",
      "name": "скоч 40-200",
      "unit": "шт.",
      "retail": 66000
    },
    {
      "id": "264",
      "category": "home",
      "name": "скоч 40-75",
      "unit": "шт.",
      "retail": 30000,
      "image": "product-264.webp"
    },
    {
      "id": "265",
      "category": "home",
      "name": "скоч деньги",
      "unit": "шт.",
      "retail": 8000
    },
    {
      "id": "266",
      "category": "home",
      "name": "скоч для денег",
      "unit": "шт.",
      "retail": 8000,
      "image": "product-266.webp"
    },
    {
      "id": "267",
      "category": "toys",
      "name": "слайм",
      "unit": "шт.",
      "retail": 6000,
      "image": "product-267.webp"
    },
    {
      "id": "268",
      "category": "home",
      "name": "спираль",
      "unit": "шт.",
      "retail": 4500,
      "wholesale": {
        "price": 4000,
        "from": 20
      }
    },
    {
      "id": "269",
      "category": "bags",
      "name": "стакан",
      "unit": "шт.",
      "retail": 5000
    },
    {
      "id": "270",
      "category": "bags",
      "name": "стакан кичи",
      "unit": "шт.",
      "retail": 4000,
      "wholesale": {
        "price": 3800,
        "from": 20
      }
    },
    {
      "id": "271",
      "category": "stationery",
      "name": "старлайн",
      "unit": "шт.",
      "retail": 12000
    },
    {
      "id": "272",
      "category": "stationery",
      "name": "стиралка",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "273",
      "category": "home",
      "name": "стрейч",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "274",
      "category": "home",
      "name": "суба клей",
      "unit": "шт.",
      "retail": 800,
      "wholesale": {
        "price": 750,
        "from": 100
      }
    },
    {
      "id": "275",
      "category": "chargers",
      "name": "тайпси айфон",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-275.webp"
    },
    {
      "id": "276",
      "category": "chargers",
      "name": "тайпси аукм",
      "unit": "шт.",
      "retail": 12000,
      "wholesale": {
        "price": 10000,
        "from": 5
      },
      "image": "product-276.webp"
    },
    {
      "id": "277",
      "category": "chargers",
      "name": "тайпси тайпси",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-277.webp"
    },
    {
      "id": "278",
      "category": "home",
      "name": "тарак большой",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "279",
      "category": "home",
      "name": "тарак мал",
      "unit": "шт.",
      "retail": 12000
    },
    {
      "id": "280",
      "category": "toys",
      "name": "темир пист спорт",
      "unit": "шт.",
      "retail": 85000
    },
    {
      "id": "281",
      "category": "stationery",
      "name": "тетрадь линия",
      "unit": "шт.",
      "retail": 24000
    },
    {
      "id": "282",
      "category": "home",
      "name": "тж2 дорко",
      "unit": "шт.",
      "retail": 70000
    },
    {
      "id": "283",
      "category": "food",
      "name": "трикс ананас",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-283.webp"
    },
    {
      "id": "284",
      "category": "food",
      "name": "трикс апельсин",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "285",
      "category": "food",
      "name": "трикс банан",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-285.webp"
    },
    {
      "id": "286",
      "category": "food",
      "name": "трикс вишня",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-286.webp"
    },
    {
      "id": "287",
      "category": "food",
      "name": "трикс клубника",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-287.webp"
    },
    {
      "id": "288",
      "category": "food",
      "name": "трикс лимон",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-288.webp"
    },
    {
      "id": "289",
      "category": "food",
      "name": "трикс мульти",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "290",
      "category": "food",
      "name": "трикс персик",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-290.webp"
    },
    {
      "id": "291",
      "category": "home",
      "name": "тройник",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "292",
      "category": "bags",
      "name": "трубочка",
      "unit": "шт.",
      "retail": 7000
    },
    {
      "id": "293",
      "category": "home",
      "name": "тряпка 2×2",
      "unit": "шт.",
      "retail": 19000,
      "wholesale": {
        "price": 18000,
        "from": 10
      }
    },
    {
      "id": "294",
      "category": "home",
      "name": "тряпка деш",
      "unit": "шт.",
      "retail": 6000
    },
    {
      "id": "295",
      "category": "home",
      "name": "тряпка мила",
      "unit": "шт.",
      "retail": 15000,
      "wholesale": {
        "price": 12000,
        "from": 5
      }
    },
    {
      "id": "296",
      "category": "home",
      "name": "удлинитель",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "297",
      "category": "home",
      "name": "узун шар",
      "unit": "шт.",
      "retail": 12000
    },
    {
      "id": "298",
      "category": "home",
      "name": "ухочистка",
      "unit": "шт.",
      "retail": 16000,
      "wholesale": {
        "price": 15000,
        "from": 10
      }
    },
    {
      "id": "299",
      "category": "stationery",
      "name": "файл",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-299.webp"
    },
    {
      "id": "300",
      "category": "stationery",
      "name": "фломастер",
      "unit": "шт.",
      "retail": 4500,
      "image": "product-300.webp"
    },
    {
      "id": "301",
      "category": "home",
      "name": "фольга",
      "unit": "шт.",
      "retail": 5000
    },
    {
      "id": "302",
      "category": "home",
      "name": "хна монстер корич",
      "unit": "шт.",
      "retail": 14000,
      "wholesale": {
        "price": 13000,
        "from": 5
      }
    },
    {
      "id": "303",
      "category": "home",
      "name": "хна монстер красный",
      "unit": "шт.",
      "retail": 14000,
      "wholesale": {
        "price": 13000,
        "from": 5
      }
    },
    {
      "id": "304",
      "category": "home",
      "name": "хна монстер черный",
      "unit": "шт.",
      "retail": 14000,
      "wholesale": {
        "price": 13000,
        "from": 5
      }
    },
    {
      "id": "305",
      "category": "stationery",
      "name": "цвет бумага",
      "unit": "шт.",
      "retail": 20000,
      "image": "product-305.webp"
    },
    {
      "id": "306",
      "category": "home",
      "name": "ценник бумага",
      "unit": "шт.",
      "retail": 12000
    },
    {
      "id": "307",
      "category": "home",
      "name": "ценник пистолет",
      "unit": "шт.",
      "retail": 28000,
      "wholesale": {
        "price": 26000,
        "from": 2
      },
      "image": "product-307.webp"
    },
    {
      "id": "308",
      "category": "toys",
      "name": "цепочка",
      "unit": "шт.",
      "retail": 20000
    },
    {
      "id": "309",
      "category": "home",
      "name": "черная резинка",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "310",
      "category": "toys",
      "name": "чи топ",
      "unit": "шт.",
      "retail": 84000
    },
    {
      "id": "311",
      "category": "home",
      "name": "шам",
      "unit": "шт.",
      "retail": 18000
    },
    {
      "id": "312",
      "category": "home",
      "name": "шам",
      "unit": "шт.",
      "retail": 19000,
      "wholesale": {
        "price": 18000,
        "from": 2
      }
    },
    {
      "id": "313",
      "category": "toys",
      "name": "шар деш",
      "unit": "шт.",
      "retail": 22000,
      "wholesale": {
        "price": 20000,
        "from": 2
      }
    },
    {
      "id": "314",
      "category": "toys",
      "name": "шар ориг белый",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "315",
      "category": "toys",
      "name": "шар ориг красный",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "316",
      "category": "toys",
      "name": "шар ориг синий",
      "unit": "шт.",
      "retail": 25000
    },
    {
      "id": "317",
      "category": "bags",
      "name": "шваки",
      "unit": "шт.",
      "retail": 10000
    },
    {
      "id": "318",
      "category": "stationery",
      "name": "шириб боль",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "319",
      "category": "toys",
      "name": "шириб кв",
      "unit": "шт.",
      "retail": 15000
    },
    {
      "id": "320",
      "category": "toys",
      "name": "шириб круг",
      "unit": "шт.",
      "retail": 16000,
      "image": "product-320.webp"
    },
    {
      "id": "321",
      "category": "toys",
      "name": "ширибом золот",
      "unit": "шт.",
      "retail": 15000,
      "image": "product-321.webp"
    },
    {
      "id": "322",
      "category": "home",
      "name": "щетка полос",
      "unit": "шт.",
      "retail": 5000,
      "wholesale": {
        "price": 4500,
        "from": 20
      }
    }
  ]
};
