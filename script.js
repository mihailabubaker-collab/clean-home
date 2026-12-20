
"use strict";

/* =========================================================
   CLEAN HOME — демонстрационный учебный проект
   Локальная версия без сервера и настоящей оплаты.
========================================================= */

const STORAGE = {
  users: "cleanhome_demo_users",
  session: "cleanhome_demo_session",
  orders: "cleanhome_demo_orders",
  cart: "cleanhome_demo_cart",
  favorites: "cleanhome_demo_favorites",
  theme: "cleanhome_demo_theme",
  reviews: "cleanhome_demo_reviews",
  promo: "cleanhome_demo_promo"
};

const money = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});

const services = {
  regular: { id: "regular", name: "Обычная уборка", price: 3490, perMeter: 65, time: "2–3 часа", description: "Базовая уборка квартиры." },
  general: { id: "general", name: "Генеральная уборка", price: 6290, perMeter: 105, time: "4–6 часов", description: "Глубокая очистка помещений." },
  renovation: { id: "renovation", name: "Уборка после ремонта", price: 9790, perMeter: 155, time: "5–8 часов", description: "Очистка после ремонтных работ." },
  maintenance: { id: "maintenance", name: "Поддерживающая уборка", price: 2790, perMeter: 50, time: "1–2 часа", description: "Лёгкая регулярная уборка." },
  urgent: { id: "urgent", name: "Срочная уборка", price: 4890, perMeter: 90, time: "2–4 часа", description: "Демонстрационная срочная уборка." },
  rental: { id: "rental", name: "Уборка перед сдачей квартиры", price: 5590, perMeter: 85, time: "3–5 часов", description: "Подготовка квартиры к передаче." }
};

const serviceDetails = {
  regular: {
    intro: "Подходит для регулярного поддержания чистоты, когда в квартире в целом порядок и не требуется глубокая очистка сложных загрязнений.",
    tasks: [
      "Удаление пыли с доступных горизонтальных поверхностей, мебели и подоконников.",
      "Пылесос и влажная уборка доступных участков пола.",
      "Протирка дверных ручек, выключателей и других часто используемых поверхностей.",
      "Уборка кухни: протирка рабочих поверхностей, фасадов снаружи и раковины.",
      "Уборка ванной комнаты и туалета: очистка раковины, сантехники и зеркал.",
      "Приведение комнат в аккуратный вид и сбор небольшого бытового мусора."
    ],
    note: "Подойдёт для квартиры, в которой регулярно убираются. Мытьё окон, очистка духовки и холодильника внутри, а также удаление сложных застарелых загрязнений оформляются отдельно."
  },
  general: {
    intro: "Глубокая уборка для случаев, когда давно не проводилась полноценная очистка или хочется тщательно привести в порядок все основные зоны квартиры.",
    tasks: [
      "Всё основное, что входит в обычную уборку.",
      "Более тщательная очистка доступных поверхностей, мебели и внешних фасадов.",
      "Удаление пыли и загрязнений в углах, вдоль плинтусов и в других доступных труднодоступных местах.",
      "Детальная уборка кухни: рабочие поверхности, фартук и внешние поверхности бытовой техники.",
      "Тщательная очистка ванной комнаты и туалета, включая доступные участки плитки и сантехники.",
      "Пылесос и влажная уборка пола по всей доступной площади."
    ],
    note: "Генеральная уборка не включает автоматически внутреннюю очистку духовки, холодильника, шкафов и мытьё окон. Эти работы можно добавить отдельно в дополнительных услугах."
  },
  renovation: {
    intro: "Специальный вариант для квартиры после ремонта. Основная задача — убрать строительную пыль и следы ремонтных работ с доступных поверхностей.",
    tasks: [
      "Сбор и удаление строительной пыли с доступных поверхностей.",
      "Очистка подоконников, дверей, плинтусов и внешних поверхностей мебели.",
      "Удаление лёгких следов строительных загрязнений с подходящих для обработки поверхностей.",
      "Тщательная очистка пола с учётом типа покрытия.",
      "Очистка санузла, кухни и других помещений от осевшей пыли.",
      "Финальная проверка доступных зон и приведение помещения в аккуратный вид."
    ],
    note: "Сложные следы краски, цемента, клея, затирки, монтажная пена и вывоз строительного мусора не входят автоматически в базовое описание и требуют отдельного согласования."
  },
  maintenance: {
    intro: "Лёгкая уборка для поддержания уже существующей чистоты. Удобный вариант, если в квартире регулярно наводят порядок и нужно освежить основные помещения.",
    tasks: [
      "Лёгкое удаление пыли с доступных поверхностей.",
      "Пылесос или влажная уборка пола по необходимости.",
      "Протирка кухонных рабочих поверхностей и раковины.",
      "Быстрая уборка ванной комнаты и туалета.",
      "Протирка зеркал и часто используемых поверхностей.",
      "Аккуратное завершение уборки в основных комнатах."
    ],
    note: "Это поддерживающий формат, а не глубокая очистка. Для застарелых загрязнений, сильного налёта и уборки после ремонта лучше выбрать соответствующую отдельную услугу."
  },
  urgent: {
    intro: "Вариант для ситуации, когда чистота нужна в ближайшее время: например, перед приходом гостей или неожиданной встречей.",
    tasks: [
      "Приоритетная уборка наиболее важных для вас помещений.",
      "Удаление заметной пыли с доступных поверхностей.",
      "Быстрая уборка кухни и санузла.",
      "Пылесос и влажная уборка доступных участков пола.",
      "Приведение основных комнат в аккуратный вид."
    ],
    note: "В учебной версии сайта срочность демонстрируется интерфейсом. Реальный исполнитель и фактическое время прибытия не назначаются."
  },
  rental: {
    intro: "Уборка для подготовки квартиры к передаче арендатору, новым жильцам или владельцу. Помогает привести помещение в опрятное состояние после проживания.",
    tasks: [
      "Удаление пыли с доступных поверхностей, подоконников и мебели.",
      "Очистка кухни, рабочих поверхностей, раковины и внешних фасадов.",
      "Уборка ванной комнаты и туалета, очистка сантехники и зеркал.",
      "Пылесос и влажная уборка полов во всех доступных помещениях.",
      "Протирка дверей, ручек, выключателей и плинтусов.",
      "Финальное приведение комнат в аккуратный вид."
    ],
    note: "Внутренняя очистка шкафов, холодильника и духовки, мытьё окон и удаление сложных загрязнений можно добавить отдельно. Вещи и личные предметы желательно заранее убрать."
  }
};

const extras = [
  { id:"k1",name:"Очистка плиты",category:"kitchen",price:710,time:"30 мин",icon:"♨",desc:"Очистка внешних поверхностей плиты от жира.",chem:"Средство для кухни" },
  { id:"k2",name:"Очистка духовки",category:"kitchen",price:1190,time:"45 мин",icon:"▣",desc:"Удаление загрязнений внутри духовки.",chem:"Обезжириватель" },
  { id:"k3",name:"Очистка вытяжки",category:"kitchen",price:830,time:"35 мин",icon:"≋",desc:"Очистка корпуса и доступных фильтров.",chem:"Средство от жира" },
  { id:"k4",name:"Микроволновая печь",category:"kitchen",price:470,time:"15 мин",icon:"▤",desc:"Очистка камеры и внешней поверхности.",chem:"Нейтральное средство" },
  { id:"k5",name:"Холодильник внутри",category:"kitchen",price:950,time:"35 мин",icon:"▯",desc:"Очистка полок и внутренних поверхностей.",chem:"Пищевая безопасная химия" },
  { id:"k6",name:"Кухонный фартук",category:"kitchen",price:590,time:"20 мин",icon:"▤",desc:"Удаление следов жира и брызг.",chem:"Обезжириватель" },

  { id:"b1",name:"Глубокая очистка ванны",category:"bathroom",price:950,time:"35 мин",icon:"▱",desc:"Очистка ванны и доступных поверхностей.",chem:"Средство для сантехники" },
  { id:"b2",name:"Душевая кабина",category:"bathroom",price:1070,time:"40 мин",icon:"♢",desc:"Очистка стекла, поддона и смесителей.",chem:"Средство от налёта" },
  { id:"b3",name:"Удаление известкового налёта",category:"bathroom",price:710,time:"25 мин",icon:"✧",desc:"Обработка доступных участков с налётом.",chem:"Средство от известкового налёта" },
  { id:"b4",name:"Чистка швов плитки",category:"bathroom",price:1190,time:"50 мин",icon:"▦",desc:"Детальная обработка межплиточных швов.",chem:"Специальный очиститель" },
  { id:"b5",name:"Дезинфекция санузла",category:"bathroom",price:830,time:"25 мин",icon:"✚",desc:"Обработка контактных поверхностей.",chem:"Дезинфицирующее средство" },
  { id:"b6",name:"Полировка смесителей",category:"bathroom",price:470,time:"15 мин",icon:"◈",desc:"Удаление разводов и полировка металла.",chem:"Средство для металла" },

  { id:"r1",name:"Мытьё окон",category:"windows",price:1190,time:"45 мин",icon:"▢",desc:"Мытьё доступных окон изнутри.",chem:"Средство для стёкол" },
  { id:"r2",name:"Мытьё зеркал",category:"rooms",price:350,time:"15 мин",icon:"◇",desc:"Очистка зеркал без разводов.",chem:"Средство для стёкол" },
  { id:"r3",name:"Протирка дверей",category:"rooms",price:470,time:"20 мин",icon:"▯",desc:"Очистка дверных полотен и ручек.",chem:"Универсальное средство" },
  { id:"r4",name:"Удаление пыли с мебели",category:"rooms",price:590,time:"25 мин",icon:"▤",desc:"Протирка открытых поверхностей мебели.",chem:"Средство для мебели" },
  { id:"r5",name:"Уборка внутри шкафов",category:"rooms",price:950,time:"35 мин",icon:"▥",desc:"Очистка пустых доступных полок.",chem:"Нейтральное средство" },
  { id:"r6",name:"Чистка плинтусов",category:"rooms",price:590,time:"25 мин",icon:"▰",desc:"Удаление пыли и загрязнений с плинтусов.",chem:"Универсальное средство" },

  { id:"w1",name:"Балкон и лоджия",category:"windows",price:1430,time:"50 мин",icon:"⌂",desc:"Уборка доступных поверхностей балкона.",chem:"Универсальное средство" },
  { id:"w2",name:"Мытьё подоконников",category:"windows",price:470,time:"20 мин",icon:"▱",desc:"Очистка подоконников и рам.",chem:"Средство для поверхностей" },
  { id:"w3",name:"Мытьё окон снаружи",category:"windows",price:1790,time:"60 мин",icon:"▣",desc:"Демонстрационная услуга для доступных безопасных поверхностей.",chem:"Средство для стёкол" },
  { id:"w4",name:"Москитные сетки",category:"windows",price:590,time:"20 мин",icon:"▦",desc:"Очистка съёмных сеток.",chem:"Мягкое моющее средство" },

  { id:"o1",name:"Глажка белья",category:"other",price:950,time:"40 мин",icon:"♨",desc:"Глажка небольшого набора вещей.",chem:"Без химии" },
  { id:"o2",name:"Смена постельного белья",category:"other",price:470,time:"15 мин",icon:"▱",desc:"Смена комплекта постельного белья.",chem:"Без химии" },
  { id:"o3",name:"Пылесос мягкой мебели",category:"other",price:830,time:"30 мин",icon:"◉",desc:"Сухая очистка доступных поверхностей.",chem:"Без химии" },
  { id:"o4",name:"Уход за комнатными растениями",category:"other",price:350,time:"15 мин",icon:"♧",desc:"Полив по инструкции владельца и протирка листьев.",chem:"Без химии" },
  { id:"o5",name:"Вынос бытового мусора",category:"other",price:350,time:"10 мин",icon:"♲",desc:"Сбор и вынос небольшого пакета мусора.",chem:"Без химии" },
  { id:"o6",name:"Чистка светильников",category:"other",price:710,time:"25 мин",icon:"☼",desc:"Очистка доступных выключенных светильников.",chem:"Мягкое средство" },
  { id:"o7",name:"Очистка радиаторов",category:"other",price:590,time:"20 мин",icon:"▤",desc:"Удаление пыли и доступных загрязнений с радиаторов отопления.",chem:"Мягкое средство" },
  { id:"o8",name:"Уход за обувью",category:"other",price:470,time:"20 мин",icon:"♧",desc:"Бережная очистка внешней поверхности повседневной обуви.",chem:"Средство для ухода за материалами" }
];

let cart = read(STORAGE.cart, []);
let users = read(STORAGE.users, []);
let orders = read(STORAGE.orders, []);
let favorites = read(STORAGE.favorites, []);
let reviews = read(STORAGE.reviews, []);
let session = read(STORAGE.session, null);
let appliedPromo = read(STORAGE.promo, null);
let currentAuthMode = "login";
let checkoutStep = 1;
let selectedRating = 5;
let currentReceipt = null;
let currentProfileTab = "orders";
let activeFilter = "all";
let editingOrderId = null;

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    toast("Не удалось сохранить данные в браузере.", true);
  }
}

function formatPrice(value) {
  return money.format(Math.round(Number(value) || 0));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

function toast(message, error = false) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const item = document.createElement("div");
  item.className = "toast" + (error ? " error" : "");
  item.textContent = message;
  container.append(item);
  setTimeout(() => item.remove(), 3200);
}

function showOverlay() {
  document.getElementById("overlay")?.classList.add("active");
  document.body.classList.add("no-scroll");
}

function hideOverlayIfNothingOpen() {
  const opened = document.querySelector(".side-panel.active, .modal.active");
  if (!opened) {
    document.getElementById("overlay")?.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }
}

function openModal(id) {
  closeAllPanels(false);
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("active");
  showOverlay();
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove("active");
  hideOverlayIfNothingOpen();
}

function openPanel(id) {
  closeAllPanels(false);
  document.getElementById(id)?.classList.add("active");
  showOverlay();
}

function closePanel(id) {
  document.getElementById(id)?.classList.remove("active");
  hideOverlayIfNothingOpen();
}

function closeAllPanels(resetOverlay = true) {
  document.querySelectorAll(".side-panel.active,.modal.active").forEach(el => el.classList.remove("active"));
  if (resetOverlay) {
    document.getElementById("overlay")?.classList.remove("active");
    document.body.classList.remove("no-scroll");
  }
}

function currentUser() {
  if (!session) return null;
  return users.find(user => user.id === session.userId) || null;
}

function persistAll() {
  save(STORAGE.cart, cart);
  save(STORAGE.users, users);
  save(STORAGE.orders, orders);
  save(STORAGE.favorites, favorites);
  save(STORAGE.reviews, reviews);
  save(STORAGE.session, session);
  save(STORAGE.promo, appliedPromo);
}

function setTheme(theme) {
  const root = document.documentElement;
  if (theme === "system") {
    const dark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "dark" : "light";
  } else {
    root.dataset.theme = theme;
  }
  save(STORAGE.theme, theme);
  const button = document.getElementById("themeToggle");
  if (button) {
    button.textContent = theme === "light" ? "☀" : theme === "system" ? "◐" : "☾";
    button.setAttribute("aria-label", `Текущая тема: ${theme === "light" ? "светлая" : theme === "system" ? "системная" : "тёмная"}. Сменить тему`);
    button.setAttribute("title", theme === "light" ? "Светлая тема" : theme === "system" ? "Системная тема" : "Тёмная тема");
  }
  // Keep the selected theme shared by every page of the project.
  document.documentElement.style.colorScheme = root.dataset.theme;
}

function cycleTheme() {
  const current = read(STORAGE.theme, "dark");
  const next = current === "dark" ? "light" : current === "light" ? "system" : "dark";
  setTheme(next);
  toast("Тема изменена.");
}

/* ---------------------- Корзина ---------------------- */

function mainItemPrice(serviceId, area = 50) {
  const service = services[serviceId];
  if (!service) return 0;
  return service.price + Math.max(0, Number(area) - 50) * service.perMeter;
}

function addToCart(id, type = "extra") {
  const source = type === "main" ? services[id] : extras.find(item => item.id === id);
  if (!source) return;

  if (type === "main") {
    const alreadySelected = cart.some(item => item.type === "main" && item.id === id);
    if (alreadySelected) {
      toast("Эта основная услуга уже выбрана.");
      return;
    }
    cart = cart.filter(item => item.type !== "main");
    cart.unshift({ id, type, quantity: 1, area: 50 });
  } else {
    if (cart.some(item => item.id === id && item.type === "extra")) {
      toast("Эта дополнительная услуга уже находится в корзине.", true);
      return;
    }
    cart.push({ id, type, quantity: 1 });
  }

  persistAll();
  renderCart();
  renderExtras();
  syncServiceButtons();
  toast("Добавлено в корзину: " + source.name);
}

function syncServiceButtons() {
  const selected = cart.find(item => item.type === "main")?.id || null;
  document.querySelectorAll("[data-service]").forEach(button => {
    const isSelected = button.dataset.service === selected;
    button.textContent = isSelected ? "В корзине −" : "Выбрать +";
    button.classList.toggle("in-cart", isSelected);
    button.setAttribute("aria-pressed", isSelected ? "true" : "false");
    button.setAttribute("aria-label", isSelected ? "Удалить основную услугу из корзины" : "Добавить основную услугу в корзину");
  });
}

function itemDetails(item) {
  if (item.type === "main") return services[item.id];
  return extras.find(extra => extra.id === item.id);
}

function itemPrice(item) {
  if (item.type === "main") return mainItemPrice(item.id, item.area || 50);
  const detail = itemDetails(item);
  return detail ? detail.price * item.quantity : 0;
}

function subtotal() {
  return cart.reduce((sum, item) => sum + itemPrice(item), 0);
}

function visitFee() {
  // Выезд бесплатный при наличии основной уборки; только доп. услуги — 500 ₽.
  return cart.length && !cart.some(item => item.type === "main") ? 500 : 0;
}

function discountAmount() {
  if (!appliedPromo) return 0;
  const sum = subtotal() + visitFee();
  if (appliedPromo.code === "ПРАКТИКА") return sum;
  if (appliedPromo.code === "CLEAN10") return Math.round(sum * .10);
  if (appliedPromo.code === "WELCOME500") return Math.min(500, sum);
  return 0;
}

function total() {
  return Math.max(0, subtotal() + visitFee() - discountAmount());
}

function changeQuantity(id, amount) {
  const item = cart.find(entry => entry.id === id && entry.type === "extra");
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry !== item);
  if (item.quantity > 20) item.quantity = 20;
  persistAll();
  renderCart();
}

function removeFromCart(id, type) {
  cart = cart.filter(item => !(item.id === id && item.type === type));
  if (!cart.some(item => item.type === "main")) editingOrderId = null;
  persistAll();
  renderCart();
  toast("Позиция удалена.");
}

function updateArea(area) {
  const main = cart.find(item => item.type === "main");
  if (main) main.area = Math.max(10, Math.min(500, Number(area) || 50));
  persistAll();
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartItems");
  if (!list) return;

  const count = cart.reduce((sum, item) => sum + (item.type === "main" ? 1 : item.quantity), 0);
  document.getElementById("cartCount").textContent = count;

  if (!cart.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">▢</div><h3>Корзина пока пуста</h3><p>Добавьте уборку или дополнительные услуги.</p></div>`;
  } else {
    list.innerHTML = cart.map(item => {
      const detail = itemDetails(item);
      if (!detail) return "";
      const quantity = item.type === "main" ? 1 : item.quantity;
      const price = itemPrice(item);
      return `
        <div class="cart-item">
          <div>
            <h4>${escapeHTML(detail.name)}</h4>
            <small>${item.type === "main" ? "Основная уборка" : "Дополнительная услуга"}${item.type === "main" ? ` · ${item.area || 50} м²` : ""}</small>
            ${item.type === "extra" ? `
              <div class="cart-item-controls">
                <strong>1 шт.</strong>
                <button class="remove-item" data-remove="${escapeHTML(item.id)}" data-type="extra">Удалить</button>
              </div>` : ""}
          </div>
          <div class="cart-item-price">
            ${formatPrice(price)}
            <div><button class="remove-item" data-remove="${escapeHTML(item.id)}" data-type="${item.type}">Удалить</button></div>
          </div>
        </div>`;
    }).join("");
  }

  document.getElementById("cartSubtotal").textContent = formatPrice(subtotal());
  const feeRow = document.getElementById("cartVisitFeeRow");
  if (feeRow) {
    feeRow.hidden = !cart.length;
    document.getElementById("cartVisitFee").textContent = visitFee() ? formatPrice(visitFee()) : "Бесплатно";
    document.getElementById("cartVisitHint").textContent = visitFee() ? "Добавьте основную уборку — выезд специалиста станет бесплатным." : "При выборе основной уборки выезд бесплатный.";
  }
  document.getElementById("cartDiscount").textContent = "−" + formatPrice(discountAmount());
  document.getElementById("cartTotal").textContent = formatPrice(total());
  document.getElementById("checkoutPreviewTotal").textContent = formatPrice(total());
  syncServiceButtons();
  renderExtras();
}

function applyPromo() {
  const input = document.getElementById("promoInput");
  const message = document.getElementById("promoMessage");
  const code = input.value.trim().toUpperCase();

  if (!cart.length) {
    message.textContent = "Сначала добавьте услугу в корзину.";
    return;
  }

  if (!["ПРАКТИКА", "CLEAN10", "WELCOME500"].includes(code)) {
    appliedPromo = null;
    save(STORAGE.promo, null);
    message.textContent = "Промокод не найден.";
    renderCart();
    return;
  }

  appliedPromo = { code };
  save(STORAGE.promo, appliedPromo);
  message.textContent = code === "ПРАКТИКА" ? "Скидка 100% применена. Заказ бесплатный!" : code === "CLEAN10" ? "Скидка 10% применена." : "Скидка 500 ₽ применена.";
  renderCart();
  toast("Промокод применён.");
}

/* ---------------- Дополнительные услуги ---------------- */

function renderExtras() {
  const grid = document.getElementById("additionalGrid");
  if (!grid) return;

  const search = (document.getElementById("additionalSearch")?.value || "").trim().toLowerCase();
  const filtered = extras.filter(item => {
    const categoryMatches = activeFilter === "all" || item.category === activeFilter;
    const searchMatches = (item.name + " " + item.desc).toLowerCase().includes(search);
    return categoryMatches && searchMatches;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="profile-empty">Ничего не найдено. Попробуйте другой запрос.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const favorite = favorites.includes(item.id);
    return `
      <article class="extra-card">
        <div class="extra-card-top">
          <span class="extra-icon">${item.icon}</span>
          <button class="extra-favorite ${favorite ? "active" : ""}" data-favorite="${item.id}" type="button" aria-label="Добавить в избранное">${favorite ? "♥" : "♡"}</button>
        </div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.desc)}<br><small>Средство: ${escapeHTML(item.chem)}</small></p>
        <div class="extra-meta">
          <div><strong>${formatPrice(item.price)}</strong><br><small>${escapeHTML(item.time)}</small></div>
          <button class="extra-add ${cart.some(entry => entry.type === "extra" && entry.id === item.id) ? "in-cart" : ""}" data-extra-add="${item.id}" type="button">${cart.some(entry => entry.type === "extra" && entry.id === item.id) ? "В корзине −" : "Добавить +"}</button>
        </div>
      </article>`;
  }).join("");
}

function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  save(STORAGE.favorites, favorites);
  renderExtras();
  if (document.getElementById("profileModal").classList.contains("active")) renderProfileContent();
}

/* ---------------------- Авторизация ---------------------- */

function openAuth(mode = "login") {
  currentAuthMode = mode;
  updateAuthForm();
  openModal("authModal");
}

function updateAuthForm() {
  const register = currentAuthMode === "register";
  document.getElementById("loginTab").classList.toggle("active", !register);
  document.getElementById("registerTab").classList.toggle("active", register);
  document.getElementById("authTitle").textContent = register ? "Создать аккаунт" : "Добро пожаловать";
  document.getElementById("authDescription").textContent = register ? "Придумайте логин и пароль для демонстрационного профиля." : "Войдите, чтобы продолжить оформление заказа.";
  document.getElementById("authSubmitButton").textContent = register ? "Зарегистрироваться" : "Войти";
  document.getElementById("confirmPasswordGroup").hidden = !register;
  document.getElementById("authPasswordConfirm").required = register;
  document.getElementById("authPassword").autocomplete = register ? "new-password" : "current-password";
  document.getElementById("authError").textContent = "";
}

function handleAuth(event) {
  event.preventDefault();
  const login = document.getElementById("authLogin").value.trim();
  const password = document.getElementById("authPassword").value;
  const confirm = document.getElementById("authPasswordConfirm").value;
  const error = document.getElementById("authError");

  if (!/^[A-Za-z0-9_]{3,24}$/.test(login)) {
    error.textContent = "Логин: от 3 до 24 символов, только латиница, цифры и _.";
    return;
  }
  if (password.length < 6 || password.length > 64) {
    error.textContent = "Пароль должен содержать от 6 до 64 символов.";
    return;
  }

  if (currentAuthMode === "register") {
    if (users.some(user => user.login.toLowerCase() === login.toLowerCase())) {
      error.textContent = "Такой логин уже зарегистрирован.";
      return;
    }
    if (password !== confirm) {
      error.textContent = "Пароли не совпадают.";
      return;
    }

    const user = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      login,
      password,
      createdAt: new Date().toISOString(),
      displayName: login
    };
    users.push(user);
    session = { userId: user.id };
    persistAll();
    updateAccountButton();
    closeModal("authModal");
    toast("Аккаунт создан. Добро пожаловать!");
    continueAfterLogin();
  } else {
    const user = users.find(entry => entry.login.toLowerCase() === login.toLowerCase() && entry.password === password);
    if (!user) {
      error.textContent = "Неверный логин или пароль.";
      return;
    }
    session = { userId: user.id };
    save(STORAGE.session, session);
    updateAccountButton();
    closeModal("authModal");
    toast("Вы успешно вошли.");
    continueAfterLogin();
  }
}

function continueAfterLogin() {
  if (window.pendingCheckout) {
    window.pendingCheckout = false;
    startCheckout();
  }
}

function updateAccountButton() {
  const user = currentUser();
  document.getElementById("accountButtonText").textContent = user ? (user.displayName || user.login) : "Войти";
  const profileLogin = document.getElementById("profileLogin");
  if (profileLogin) profileLogin.textContent = user ? (user.displayName || "Личный кабинет") : "Пользователь";
  const avatar = document.getElementById("profileAvatar");
  if (avatar) avatar.textContent = user ? (user.displayName || user.login).trim().charAt(0).toUpperCase() : "U";
}

function deleteAccount() {
  const user = currentUser();
  if (!user) return;
  if (!window.confirm("Удалить аккаунт и связанные с ним демонстрационные заказы? Это действие нельзя отменить.")) return;
  const userId = user.id;
  users = users.filter(item => item.id !== userId);
  orders = orders.filter(item => item.userId !== userId);
  favorites = [];
  session = null;
  persistAll();
  updateAccountButton();
  closeModal("profileModal");
  toast("Демонстрационный аккаунт удалён.");
}

function logout() {
  session = null;
  save(STORAGE.session, null);
  updateAccountButton();
  closeModal("profileModal");
  toast("Вы вышли из аккаунта.");
}

/* ---------------------- Личный кабинет ---------------------- */

function openProfile() {
  const user = currentUser();
  if (!user) return openAuth("login");
  currentProfileTab = "orders";
  document.querySelectorAll(".profile-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.profileTab === currentProfileTab));
  renderProfileContent();
  openModal("profileModal");
}

function renderProfileContent() {
  const user = currentUser();
  const content = document.getElementById("profileContent");
  if (!user || !content) return;

  if (currentProfileTab === "orders") {
    const mine = orders.filter(order => order.userId === user.id).slice().reverse();
    content.innerHTML = mine.length ? mine.map(order => `
      <article class="profile-order">
        <div class="profile-order-top">
          <div><strong>${escapeHTML(order.number)}</strong><br><small>${escapeHTML(order.date)} · ${escapeHTML(order.time)}</small></div>
          <span class="order-status ${order.status === "Выполнен" ? "completed" : "in-progress"}">${escapeHTML(order.status || "В пути")}</span>
        </div>
        <p style="font-size:11px;margin:10px 0 0;color:var(--muted)">${escapeHTML(order.items.map(item => item.name).join(", "))}</p>
        <div class="order-progress">
          <span class="progress-step done">Заказ создан</span>
          <span class="progress-line ${order.status === "Выполнен" ? "done" : ""}"></span>
          <span class="progress-step ${order.status === "Выполнен" ? "done" : "current"}">${order.status === "Выполнен" ? "Уборка выполнена" : "Специалист в пути"}</span>
        </div>
        <label class="complete-order-toggle">
          <input type="checkbox" data-complete-order="${order.id}" ${order.status === "Выполнен" ? "checked" : ""}>
          <span>Отметить заказ как выполненный</span>
        </label>
        <div class="profile-order-top" style="margin-top:9px"><small>${escapeHTML(order.address)}</small><strong>${formatPrice(order.total)}</strong></div>
        <div class="profile-order-actions">
          <button class="small-action" data-repeat="${order.id}">Повторить</button>
          <button class="small-action" data-edit-order="${order.id}">Изменить</button>
          <button class="small-action danger" data-delete-order="${order.id}">Удалить</button>
          <button class="small-action" data-order-receipt="${order.id}">Чек</button>
        </div>
      </article>`).join("") : `<div class="profile-empty">У вас пока нет демонстрационных заказов.</div>`;
  } else if (currentProfileTab === "favorites") {
    const items = favorites.map(id => extras.find(item => item.id === id)).filter(Boolean);
    content.innerHTML = items.length ? items.map(item => `
      <div class="favorite-row"><span>${escapeHTML(item.name)} · ${formatPrice(item.price)}</span>
      <button class="small-action" data-favorite-add="${item.id}">В корзину</button></div>`).join("") : `<div class="profile-empty">В избранном пока ничего нет.</div>`;
  } else {
    content.innerHTML = `
      <form id="profileSettingsForm">
        <div class="form-group"><label for="profileDisplayName">Имя и фамилия</label>
        <input id="profileDisplayName" maxlength="60" value="${escapeHTML(user.displayName || "")}" placeholder="Как к вам обращаться"></div>
        <div class="form-group"><label for="profileAddress">Адрес</label><input id="profileAddress" maxlength="120" value="${escapeHTML(user.address || "")}" placeholder="Улица, дом"></div>
        <div class="form-group"><label for="profileEntrance">Подъезд</label><input id="profileEntrance" inputmode="numeric" pattern="[0-9]*" maxlength="6" value="${escapeHTML(user.entrance || "")}"></div>
        <div class="form-group"><label for="profileFloor">Этаж</label><input id="profileFloor" inputmode="numeric" pattern="[0-9]*" maxlength="6" value="${escapeHTML(user.floor || "")}"></div>
        <div class="form-group"><label for="profileApartment">Квартира</label><input id="profileApartment" inputmode="numeric" pattern="[0-9]*" maxlength="6" value="${escapeHTML(user.apartment || "")}"></div>
        <div class="form-group"><label>Логин аккаунта</label><input value="${escapeHTML(user.login)}" disabled></div>
        <button class="primary-button" type="submit">Сохранить профиль</button>
      </form>
      <p style="color:var(--muted);font-size:10px;margin-top:15px">Учебный профиль хранится только в браузере.</p>`;
  }
}

function saveProfileSettings(event) {
  event.preventDefault();
  const user = currentUser();
  if (!user) return;
  const name = document.getElementById("profileDisplayName").value.trim();
  const entrance = document.getElementById("profileEntrance").value.trim();
  const floor = document.getElementById("profileFloor").value.trim();
  const apartment = document.getElementById("profileApartment").value.trim();
  if ([entrance, floor, apartment].some(value => value && !/^\d+$/.test(value))) return toast("Подъезд, этаж и квартира должны содержать только цифры.", true);
  user.displayName = name || user.login;
  user.address = document.getElementById("profileAddress").value.trim();
  user.entrance = entrance;
  user.floor = floor;
  user.apartment = apartment;
  persistAll();
  updateAccountButton();
  toast("Профиль обновлён.");
  renderProfileContent();
}

function setOrderCompleted(id, completed) {
  const order = orders.find(item => item.id === id);
  if (!order) return;
  order.status = completed ? "Выполнен" : "В пути";
  save(STORAGE.orders, orders);
  renderProfileContent();
  toast(completed ? "Заказ отмечен как выполненный." : "Статус заказа изменён: в пути.");
}

function deleteOrder(id) {
  if (!confirm("Удалить этот демонстрационный заказ?")) return;
  orders = orders.filter(order => order.id !== id);
  save(STORAGE.orders, orders);
  renderProfileContent();
  toast("Заказ удалён.");
}

function repeatOrder(id) {
  const order = orders.find(item => item.id === id);
  if (!order) return;
  cart = order.items.map(item => ({ id: item.id, type: item.type, quantity: item.quantity || 1, area: item.area || 50 }));
  appliedPromo = null;
  persistAll();
  renderCart();
  closeModal("profileModal");
  openPanel("cartPanel");
  toast("Заказ скопирован в корзину.");
}

function editOrder(id) {
  const order = orders.find(item => item.id === id);
  if (!order) return;
  editingOrderId = id;
  cart = order.items.map(item => ({ id: item.id, type: item.type, quantity: item.quantity || 1, area: item.area || 50 }));
  appliedPromo = null;
  persistAll();
  renderCart();
  closeModal("profileModal");
  openPanel("cartPanel");
  toast("Измените позиции и оформите заказ заново. Исходный заказ останется в истории.");
}

function showOrderReceipt(id) {
  const order = orders.find(item => item.id === id);
  if (!order) return;
  currentReceipt = order;
  renderReceipt(order);
  openModal("receiptModal");
}

/* ---------------------- Оформление заказа ---------------------- */

function startCheckout() {
  if (!cart.length) {
    toast("Сначала добавьте услуги в корзину.", true);
    return;
  }
  if (!currentUser()) {
    window.pendingCheckout = true;
    closePanel("cartPanel");
    openAuth("login");
    toast("Для продолжения необходимо войти или зарегистрироваться.");
    return;
  }

  closePanel("cartPanel");
  checkoutStep = 1;
  updateCheckoutStep();
  updateCheckoutPreview();
  openModal("checkoutModal");
}

function updateCheckoutPreview() {
  const area = Number(document.getElementById("apartmentArea").value) || 50;
  updateArea(area);
  document.getElementById("checkoutPreviewTotal").textContent = formatPrice(total());
}

function updateCheckoutStep() {
  document.querySelectorAll(".checkout-page").forEach(page => {
    page.classList.toggle("active", Number(page.dataset.checkoutPage) === checkoutStep);
  });
  document.querySelectorAll(".checkout-step").forEach(step => {
    step.classList.toggle("active", Number(step.dataset.step) <= checkoutStep);
  });
  if (checkoutStep === 3) renderFinalSummary();
}

function validateCheckoutPage(step) {
  if (step === 1) {
    const area = Number(document.getElementById("apartmentArea").value);
    const date = document.getElementById("cleaningDate").value;
    const time = document.getElementById("cleaningTime").value;
    const today = new Date();
    today.setHours(0,0,0,0);

    if (!Number.isFinite(area) || area < 10 || area > 500) {
      toast("Площадь должна быть от 10 до 500 м².", true);
      return false;
    }
    if (!date || new Date(date + "T00:00:00") < today) {
      toast("Выберите сегодняшнюю или будущую дату.", true);
      return false;
    }
    if (!time) {
      toast("Выберите время уборки.", true);
      return false;
    }
    updateArea(area);
  }

  if (step === 2) {
    const address = document.getElementById("address").value.trim();
    const apartment = document.getElementById("apartment").value.trim();
    if (address.length < 4 || !/^\d+$/.test(apartment)) {
      toast("Укажите адрес и номер квартиры только цифрами.", true);
      return false;
    }
  }
  return true;
}

function renderFinalSummary() {
  const main = cart.find(item => item.type === "main");
  const area = main?.area || Number(document.getElementById("apartmentArea").value) || 50;
  const date = document.getElementById("cleaningDate").value;
  const time = document.getElementById("cleaningTime").value;
  const address = document.getElementById("address").value.trim();
  const entrance = document.getElementById("entrance").value.trim();
  const floor = document.getElementById("floor").value.trim();
  const apartment = document.getElementById("apartment").value.trim();
  const comment = document.getElementById("customerComment").value.trim();

  const lines = cart.map(item => {
    const detail = itemDetails(item);
    return `<div class="summary-line"><span>${escapeHTML(detail?.name || "Услуга")} × ${item.type === "main" ? 1 : item.quantity}</span><strong>${formatPrice(itemPrice(item))}</strong></div>`;
  }).join("");

  document.getElementById("finalOrderSummary").innerHTML = `
    ${lines}
    <div class="summary-line"><span>Площадь</span><strong>${area} м²</strong></div>
    <div class="summary-line"><span>Дата и время</span><strong>${escapeHTML(date)} · ${escapeHTML(time)}</strong></div>
    <div class="summary-line"><span>Адрес</span><strong>${escapeHTML(address)}</strong></div>
    <div class="summary-line"><span>Подъезд / этаж / квартира</span><strong>${escapeHTML(entrance || "—")} / ${escapeHTML(floor || "—")} / ${escapeHTML(apartment)}</strong></div>
    ${comment ? `<div class="summary-line"><span>Комментарий</span><strong>${escapeHTML(comment)}</strong></div>` : ""}
    <div class="summary-line"><span>Стоимость услуг</span><strong>${formatPrice(subtotal())}</strong></div>
    <div class="summary-line"><span>Выезд специалиста</span><strong>${visitFee() ? formatPrice(visitFee()) : "Бесплатно"}</strong></div>
    <div class="summary-line"><span>Скидка</span><strong>−${formatPrice(discountAmount())}</strong></div>
    <div class="summary-line"><strong>Итого</strong><strong>${formatPrice(total())}</strong></div>`;
}

function finishDemoPayment() {
  if (!currentUser()) {
    closeModal("checkoutModal");
    openAuth("login");
    return;
  }
  if (!cart.length) {
    closeModal("checkoutModal");
    toast("Корзина пуста.", true);
    return;
  }

  const user = currentUser();
  const main = cart.find(item => item.type === "main");
  const orderItems = cart.map(item => {
    const detail = itemDetails(item);
    return {
      id: item.id,
      type: item.type,
      name: detail?.name || "Услуга",
      quantity: item.type === "main" ? 1 : item.quantity,
      area: item.area || 50,
      price: itemPrice(item)
    };
  });

  const number = "CH-" + String(Date.now()).slice(-8);
  const order = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    number,
    userId: user.id,
    items: orderItems,
    area: main?.area || 50,
    date: document.getElementById("cleaningDate").value,
    time: document.getElementById("cleaningTime").value,
    address: document.getElementById("address").value.trim(),
    entrance: document.getElementById("entrance").value.trim(),
    floor: document.getElementById("floor").value.trim(),
    apartment: document.getElementById("apartment").value.trim(),
    comment: document.getElementById("customerComment").value.trim(),
    subtotal: subtotal(),
    visitFee: visitFee(),
    discount: discountAmount(),
    total: total(),
    promo: appliedPromo?.code || "",
    createdAt: new Date().toISOString(),
    status: "В пути"
  };

  // Последний использованный адрес сохраняется в демонстрационном профиле.
  user.address = order.address;
  user.entrance = order.entrance;
  user.floor = order.floor;
  user.apartment = order.apartment;
  orders.push(order);
  save(STORAGE.orders, orders);
  currentReceipt = order;

  cart = [];
  appliedPromo = null;
  editingOrderId = null;
  persistAll();
  renderCart();
  closeModal("checkoutModal");

  document.getElementById("successOrderNumber").textContent = order.number;
  document.getElementById("successOrderTotal").textContent = formatPrice(order.total);
  openModal("successModal");
}

function renderReceipt(order) {
  const content = document.getElementById("receiptContent");
  const created = new Date(order.createdAt || Date.now()).toLocaleString("ru-RU", {
    day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"
  });
  const cleanDate = order.date
    ? new Date(order.date + "T00:00:00").toLocaleDateString("ru-RU", { day: "2-digit", month: "long", year: "numeric" })
    : "Не указана";
  const user = users.find(item => item.id === order.userId);
  const addressParts = [order.address, order.entrance ? "подъезд " + order.entrance : "",
    order.floor ? "этаж " + order.floor : "", order.apartment ? "квартира " + order.apartment : ""].filter(Boolean);
  const itemRows = (order.items || []).map((item, index) => `
    <tr>
      <td class="receipt-index">${index + 1}</td>
      <td><strong>${escapeHTML(item.name)}</strong><small>${item.type === "main" ? "Основная уборка" : "Дополнительная услуга"}${item.area ? " · " + item.area + " м²" : ""}</small></td>
      <td class="receipt-qty">${Number(item.quantity) || 1}</td>
      <td class="receipt-money">${formatPrice(item.price)}</td>
    </tr>`).join("");

  content.innerHTML = `
    <div class="receipt-brand">
      <div class="receipt-brand-mark">✦</div>
      <div><strong>clean<span>home</span></strong><small>СЕРВИС ЗАБОТЫ О ДОМЕ</small></div>
      <div class="receipt-document-label">ДОКУМЕНТ<br>№ ${escapeHTML(order.number)}</div>
    </div>
    <div class="receipt-title-block">
      <h2 id="receiptTitle">Квитанция заказа</h2>
      <p>Подробная информация о демонстрационном заказе</p>
    </div>
    <div class="receipt-meta-grid">
      <div><small>Номер заказа</small><strong>${escapeHTML(order.number)}</strong></div>
      <div><small>Создан</small><strong>${escapeHTML(created)}</strong></div>
      <div><small>Планируемая уборка</small><strong>${escapeHTML(cleanDate)} · ${escapeHTML(order.time || "—")}</strong></div>
      <div><small>Статус заказа</small><strong>${escapeHTML(order.status || "В пути")}</strong></div>
    </div>
    <div class="receipt-section">
      <h3>Информация о заказчике</h3>
      <div class="receipt-detail-line"><span>Аккаунт</span><strong>${escapeHTML(user?.displayName || user?.login || "Гость")}</strong></div>
      <div class="receipt-detail-line"><span>Адрес уборки</span><strong>${escapeHTML(addressParts.join(", ") || "Не указан")}</strong></div>
      <div class="receipt-detail-line"><span>Площадь</span><strong>${Number(order.area) || 50} м²</strong></div>
      ${order.comment ? `<div class="receipt-detail-line"><span>Комментарий</span><strong>${escapeHTML(order.comment)}</strong></div>` : ""}
    </div>
    <div class="receipt-section">
      <h3>Состав заказа</h3>
      <table class="receipt-items-table">
        <thead><tr><th>№</th><th>Наименование услуги</th><th>Кол.</th><th>Стоимость</th></tr></thead>
        <tbody>${itemRows}</tbody>
      </table>
    </div>
    <div class="receipt-calculation">
      <div><span>Стоимость услуг</span><strong>${formatPrice(order.subtotal)}</strong></div>
      <div><span>Выезд специалиста</span><strong>${order.visitFee ? formatPrice(order.visitFee) : "Бесплатно"}</strong></div>
      ${order.promo ? `<div><span>Промокод</span><strong>${escapeHTML(order.promo)}</strong></div>` : ""}
      <div><span>Скидка</span><strong>−${formatPrice(order.discount)}</strong></div>
      <div class="receipt-grand-total"><span>ИТОГО К ОПЛАТЕ</span><strong>${formatPrice(order.total)}</strong></div>
    </div>
    <div class="receipt-payment-info">
      <div><span>Способ оплаты</span><strong>Демонстрационная онлайн-оплата</strong></div>
      <div><span>Результат</span><strong>${order.total === 0 ? "Заказ оформлен без оплаты (скидка 100%)" : "Имитация оплаты завершена"}</strong></div>
    </div>
    <div class="receipt-footer-note">
      <strong>Важно: учебный документ</strong>
      <p>Clean Home является учебным демонстрационным проектом. Квитанция не является кассовым чеком, подтверждением реальной оплаты или договором оказания услуг. Денежные средства не списывались, реальная уборка не заказана.</p>
      <div class="receipt-thanks">Спасибо, что выбрали Clean Home!</div>
    </div>`;
}

/* ---------------------- Отзывы ---------------------- */

function openReview() {
  selectedRating = 5;
  updateRating();
  document.getElementById("reviewText").value = "";
  document.getElementById("reviewError").textContent = "";
  openModal("reviewModal");
}

function updateRating() {
  document.querySelectorAll("#ratingPicker button").forEach(button => {
    button.classList.toggle("active", Number(button.dataset.rating) <= selectedRating);
  });
}

function submitReview(event) {
  event.preventDefault();
  const text = document.getElementById("reviewText").value.trim();
  if (text.length < 5) {
    document.getElementById("reviewError").textContent = "Напишите немного подробнее.";
    return;
  }
  reviews.push({
    id: Date.now(),
    rating: selectedRating,
    text,
    createdAt: new Date().toISOString(),
    user: currentUser()?.login || "Гость",
    demo: true,
    status: "На проверке"
  });
  save(STORAGE.reviews, reviews);
  closeModal("reviewModal");
  toast("Отзыв отправлен на проверку. Спасибо за обратную связь!");
}

/* ---------------------- Дата ---------------------- */

function setMinimumDate() {
  const input = document.getElementById("cleaningDate");
  if (!input) return;
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  input.min = localDate;
  if (!input.value || input.value < localDate) input.value = localDate;
}

function openServiceDetails(id) {
  const service = services[id];
  const details = serviceDetails[id];
  if (!service || !details) return;

  const card = document.querySelector(`[data-service-details] [data-service="${id}"]`)?.closest(".service-card");
  const image = card?.querySelector(".service-image img");
  const imageBox = document.getElementById("serviceDetailsImage");
  imageBox.innerHTML = image
    ? `<img src="${escapeHTML(image.src)}" alt="${escapeHTML(service.name)}">`
    : "";

  document.getElementById("serviceDetailsTitle").textContent = service.name;
  document.getElementById("serviceDetailsIntro").textContent = details.intro;
  document.getElementById("serviceDetailsMeta").innerHTML =
    `<span>◷ ${escapeHTML(service.time)}</span><span>От ${formatPrice(service.price)}</span>`;
  document.getElementById("serviceDetailsList").innerHTML =
    details.tasks.map(task => `<li>${escapeHTML(task)}</li>`).join("");
  document.getElementById("serviceDetailsNote").textContent = details.note;

  const addButton = document.getElementById("serviceDetailsAdd");
  addButton.dataset.service = id;
  openModal("serviceDetailsModal");
}

/* ---------------------- События ---------------------- */

["entrance", "floor", "apartment"].forEach(id => {
  const field = document.getElementById(id);
  field?.addEventListener("input", () => {
    const cleaned = field.value.replace(/\D/g, "").slice(0, 6);
    if (field.value !== cleaned) field.value = cleaned;
  });
});

document.addEventListener("click", event => {
  const target = event.target;

  const addMain = target.closest("[data-service]");
  if (addMain) {
    const selectedMain = cart.find(item => item.type === "main");
    if (selectedMain?.id === addMain.dataset.service) removeFromCart(selectedMain.id, "main");
    else addToCart(addMain.dataset.service, "main");
    if (addMain.id === "serviceDetailsAdd") closeModal("serviceDetailsModal");
    return;
  }

  const serviceCard = target.closest("[data-service-details]");
  if (serviceCard) {
    const serviceButton = serviceCard.querySelector("[data-service]");
    if (serviceButton) openServiceDetails(serviceButton.dataset.service);
    return;
  }

  const addExtra = target.closest("[data-extra-add]");
  if (addExtra) {
    const alreadyAdded = cart.some(item => item.type === "extra" && item.id === addExtra.dataset.extraAdd);
    if (alreadyAdded) removeFromCart(addExtra.dataset.extraAdd, "extra");
    else addToCart(addExtra.dataset.extraAdd, "extra");
    return;
  }

  const favorite = target.closest("[data-favorite]");
  if (favorite) return toggleFavorite(favorite.dataset.favorite);

  const quantity = target.closest("[data-quantity]");
  if (quantity) return changeQuantity(quantity.dataset.quantity, Number(quantity.dataset.change));

  const remove = target.closest("[data-remove]");
  if (remove) return removeFromCart(remove.dataset.remove, remove.dataset.type);

  const repeat = target.closest("[data-repeat]");
  if (repeat) return repeatOrder(repeat.dataset.repeat);

  const edit = target.closest("[data-edit-order]");
  if (edit) return editOrder(edit.dataset.editOrder);

  const removeOrder = target.closest("[data-delete-order]");
  if (removeOrder) return deleteOrder(removeOrder.dataset.deleteOrder);

  const completeOrder = target.closest("[data-complete-order]");
  if (completeOrder) return setOrderCompleted(completeOrder.dataset.completeOrder, completeOrder.checked);

  const receipt = target.closest("[data-order-receipt]");
  if (receipt) return showOrderReceipt(receipt.dataset.orderReceipt);

  const favoriteAdd = target.closest("[data-favorite-add]");
  if (favoriteAdd) {
    addToCart(favoriteAdd.dataset.favoriteAdd, "extra");
    return;
  }

  const close = target.closest("[data-close]");
  if (close) {
    const name = close.dataset.close;
    closeModal(name);
    closePanel(name === "cart" ? "cartPanel" : name);
    return;
  }

  const profileTab = target.closest("[data-profile-tab]");
  if (profileTab) {
    currentProfileTab = profileTab.dataset.profileTab;
    document.querySelectorAll(".profile-tab").forEach(tab => tab.classList.toggle("active", tab === profileTab));
    renderProfileContent();
  }
});

document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-service-details]")) {
    event.preventDefault();
    const serviceButton = event.target.querySelector("[data-service]");
    if (serviceButton) openServiceDetails(serviceButton.dataset.service);
  }
});
document.getElementById("themeToggle").addEventListener("click", cycleTheme);
document.getElementById("openCartButton").addEventListener("click", () => {
  renderCart();
  openPanel("cartPanel");
});
document.getElementById("accountButton").addEventListener("click", () => currentUser() ? openProfile() : openAuth("login"));
document.getElementById("headerFavoritesButton").addEventListener("click", () => {
  if (!currentUser()) {
    openAuth("login");
    toast("Войдите, чтобы открыть избранное.");
    return;
  }
  currentProfileTab = "favorites";
  document.querySelectorAll(".profile-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.profileTab === "favorites"));
  renderProfileContent();
  openModal("profileModal");
});
document.getElementById("footerAccountButton").addEventListener("click", () => currentUser() ? openProfile() : openAuth("login"));
document.getElementById("footerCartButton").addEventListener("click", () => openPanel("cartPanel"));
document.getElementById("checkoutButton").addEventListener("click", startCheckout);
document.getElementById("applyPromoButton").addEventListener("click", applyPromo);
document.getElementById("loginTab").addEventListener("click", () => { currentAuthMode = "login"; updateAuthForm(); });
document.getElementById("registerTab").addEventListener("click", () => { currentAuthMode = "register"; updateAuthForm(); });
document.getElementById("authForm").addEventListener("submit", handleAuth);
document.getElementById("logoutButton").addEventListener("click", logout);
document.getElementById("deleteAccountButton")?.addEventListener("click", deleteAccount);
document.getElementById("leaveReviewButton").addEventListener("click", openReview);
document.getElementById("reviewForm").addEventListener("submit", submitReview);
document.getElementById("ratingPicker").addEventListener("click", event => {
  const button = event.target.closest("[data-rating]");
  if (!button) return;
  selectedRating = Number(button.dataset.rating);
  updateRating();
});
document.getElementById("profileContent").addEventListener("submit", event => {
  if (event.target.id === "profileSettingsForm") saveProfileSettings(event);
});
document.getElementById("profileContent").addEventListener("input", event => {
  if (["profileEntrance", "profileFloor", "profileApartment"].includes(event.target.id)) {
    event.target.value = event.target.value.replace(/\D/g, "");
  }
});
document.getElementById("additionalSearch").addEventListener("input", renderExtras);
document.getElementById("additionalFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeFilter = button.dataset.category;
  document.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("active", item === button));
  renderExtras();
});
["entrance", "floor", "apartment"].forEach(id => {
  const field = document.getElementById(id);
  field?.addEventListener("input", () => { field.value = field.value.replace(/\D/g, ""); });
});
document.getElementById("apartmentArea").addEventListener("input", updateCheckoutPreview);
document.getElementById("checkoutNext1").addEventListener("click", () => {
  if (validateCheckoutPage(1)) {
    checkoutStep = 2;
    updateCheckoutStep();
  }
});
document.getElementById("checkoutNext2").addEventListener("click", () => {
  if (validateCheckoutPage(2)) {
    checkoutStep = 3;
    updateCheckoutStep();
  }
});
document.getElementById("checkoutBack2").addEventListener("click", () => { checkoutStep = 1; updateCheckoutStep(); });
document.getElementById("checkoutBack3").addEventListener("click", () => { checkoutStep = 2; updateCheckoutStep(); });
document.getElementById("demoPayButton").addEventListener("click", finishDemoPayment);
document.getElementById("viewReceiptButton").addEventListener("click", () => {
  if (!currentReceipt) return;
  closeModal("successModal");
  renderReceipt(currentReceipt);
  openModal("receiptModal");
});
document.getElementById("successCloseButton").addEventListener("click", () => closeModal("successModal"));
document.getElementById("printReceiptButton").addEventListener("click", () => window.print());
document.getElementById("mobileMenuButton").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));

document.getElementById("mainNav").addEventListener("click", event => {
  if (event.target.closest("a")) document.getElementById("mainNav").classList.remove("open");
});

document.getElementById("overlay").addEventListener("click", () => closeAllPanels());
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeAllPanels();
});

/* ---------------------- Запуск ---------------------- */

function init() {
  const theme = read(STORAGE.theme, "dark");
  setTheme(theme);
  updateAccountButton();
  renderExtras();
  renderCart();
  setMinimumDate();

  // Синхронизация даты с часовым поясом устройства.
  window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
    if (read(STORAGE.theme, "dark") === "system") setTheme("system");
  });
  window.addEventListener("storage", event => {
    if (event.key === STORAGE.theme) {
      const sharedTheme = event.newValue ? JSON.parse(event.newValue) : "dark";
      setTheme(sharedTheme);
    }
  });

  // Восстановление только корректных демонстрационных данных.
  if (!Array.isArray(cart)) cart = [];
  // Migrate older carts to the current one-main-service / unique-extras rules.
  const seenExtraIds = new Set();
  let keptMain = false;
  cart = cart.filter(item => {
    if (!item || !item.id || !["main", "extra"].includes(item.type)) return false;
    if (item.type === "main") {
      if (keptMain || !services[item.id]) return false;
      keptMain = true;
      item.quantity = 1;
      return true;
    }
    if (!extras.some(extra => extra.id === item.id) || seenExtraIds.has(item.id)) return false;
    seenExtraIds.add(item.id);
    item.quantity = 1;
    return true;
  });
  if (!Array.isArray(users)) users = [];
  if (!Array.isArray(orders)) orders = [];
  orders.forEach(order => {
    if (!order.status || order.status === "Демонстрационный") order.status = "В пути";
  });
  if (!Array.isArray(favorites)) favorites = [];

  // Если сохранённый сеанс больше не существует — сбрасываем его.
  if (session && !users.some(user => user.id === session.userId)) {
    session = null;
    save(STORAGE.session, null);
  }

  persistAll();
}

init();
