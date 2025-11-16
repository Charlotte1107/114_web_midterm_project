// ---- 飲料資料：8 杯 + 詳細介紹、中杯 / 大杯價格、熱量 ----
const drinks = [
  {
    id: 1,
    name: "經典紅茶",
    engName: "Classic Black Tea",
    priceM: 35,
    priceL: 45,
    category: "茶",
    ingredients: ["錫蘭紅茶", "過濾水", "二砂糖"],
    caloriesM: 60,
    caloriesL: 90,
    detail:
      "以錫蘭紅茶低溫浸泡，茶香滑順不澀口，是最耐喝的日常基本款，搭配各種甜度都適合。"
  },
  {
    id: 2,
    name: "珍珠歐蕾",
    engName: "Pearl Au Lait",
    priceM: 55,
    priceL: 65,
    category: "奶茶",
    ingredients: ["紅茶", "鮮奶", "黑糖珍珠", "二砂糖"],
    caloriesM: 320,
    caloriesL: 420,
    detail:
      "每日新鮮熬煮的黑糖珍珠，搭配濃醇鮮奶與紅茶茶底，口感Q彈、香甜順口，是人氣第一名。"
  },
  {
    id: 3,
    name: "烏龍青茶",
    engName: "Oolong Green Tea",
    priceM: 40,
    priceL: 50,
    category: "茶",
    ingredients: ["烏龍茶葉", "過濾水"],
    caloriesM: 5,
    caloriesL: 8,
    detail:
      "半發酵烏龍茶帶有淡淡焙香與花香，茶感厚實卻不苦澀，適合喜歡茶香又想喝清爽的人。"
  },
  {
    id: 4,
    name: "檸檬青茶",
    engName: "Lemon Green Tea",
    priceM: 65,
    priceL: 75,
    category: "茶",
    ingredients: ["綠茶", "新鮮檸檬汁", "果糖"],
    caloriesM: 140,
    caloriesL: 190,
    detail:
      "新鮮現榨檸檬汁搭配綠茶茶底，酸甜比例抓得剛剛好，是夏天解膩、搭配炸物的最佳選擇。"
  },
  {
    id: 5,
    name: "四季春青茶",
    engName: "Four Seasons Spring Tea",
    priceM: 40,
    priceL: 50,
    category: "茶",
    ingredients: ["四季春茶葉", "過濾水"],
    caloriesM: 5,
    caloriesL: 8,
    detail:
      "以四季春茶葉現煮，茶湯帶有淡雅花香與果香，口感清新溫和，是許多客人每天一杯的首選。"
  },
  {
    id: 6,
    name: "鐵觀音奶茶",
    engName: "Tieguanyin Milk Tea",
    priceM: 60,
    priceL: 70,
    category: "奶茶",
    ingredients: ["鐵觀音茶葉", "奶精或鮮奶", "二砂糖"],
    caloriesM: 260,
    caloriesL: 330,
    detail:
      "濃厚鐵觀音茶底結合奶香，入口先是滑順奶味，接著回甘茶香在口中慢慢散開，茶感控必點。"
  },
  {
    id: 7,
    name: "蜂蜜檸檬綠",
    engName: "Honey Lemon Green Tea",
    priceM: 55,
    priceL: 65,
    category: "特調",
    ingredients: ["綠茶", "台灣蜂蜜", "新鮮檸檬汁"],
    caloriesM: 150,
    caloriesL: 210,
    detail:
      "使用台灣蜂蜜與新鮮檸檬調製，不額外加糖，酸甜自然、喉嚨清爽，是女生們很喜歡的一款。"
  },
  {
    id: 8,
    name: "寒天冬瓜檸檬",
    engName: "Agar Winter Melon Lemon",
    priceM: 60,
    priceL: 70,
    category: "特調",
    ingredients: ["冬瓜茶", "新鮮檸檬汁", "寒天晶球"],
    caloriesM: 180,
    caloriesL: 230,
    detail:
      "冬瓜香氣搭配檸檬酸甜，再加入Q彈寒天晶球，喝起來既有口感又消暑，適合喜歡豐富口感的人。"
  }
];

const cart = []; // { id, name, size, price, sugar, ice, quantity }

// ---- DOM 選取 ----
const drinkList = document.querySelector("#drinkList");
const cartBody = document.querySelector("#cartBody");
const cartTotalEl = document.querySelector("#cartTotal");
const cartEmptyText = document.querySelector("#cartEmptyText");
const orderForm = document.querySelector("#orderForm");
const orderResult = document.querySelector("#orderResult");
const btnStartOrder = document.querySelector("#btnStartOrder");
const searchInput = document.querySelector("#searchInput");
const themeToggleBtn = document.querySelector("#themeToggle");
const pickupTimeSelect = document.querySelector("#pickupTime");
const pickupTimeDisplay = document.querySelector("#pickupTimeDisplay");
const pickupTimeError = document.querySelector("#pickupTimeError");
const btnOpenTimeModal = document.querySelector("#btnOpenTimeModal");
const timeOptionList = document.querySelector("#timeOptionList");
const btnConfirmTime = document.querySelector("#btnConfirmTime");
const paymentError = document.querySelector("#paymentError");

const pickupTypeRadios = document.querySelectorAll("input[name='pickupType']");
const storeSelect = document.querySelector("#storeSelect");
const deliveryAddressGroup = document.querySelector("#deliveryAddressGroup");
const deliveryAddressInput = document.querySelector("#deliveryAddress");

const storeButtons = document.querySelectorAll(".select-store-btn");

// 飲料介紹 Modal
const drinkModalElement = document.querySelector("#drinkModal");
const drinkModalImg = document.querySelector("#drinkModalImg");
const drinkModalTitle = document.querySelector("#drinkModalTitle");
const drinkModalSubTitle = document.querySelector("#drinkModalSubTitle");
const drinkModalPrice = document.querySelector("#drinkModalPrice");
const drinkModalIngredients = document.querySelector("#drinkModalIngredients");
const drinkModalCalories = document.querySelector("#drinkModalCalories");
const drinkModalDesc = document.querySelector("#drinkModalDesc");

let drinkModal;
let currentModalDrink = null;

// 取餐時間 Modal
let timeModal;
let selectedTimeValue = "";

// 英文模式
const langToggleBtn = document.querySelector("#langToggle");
let currentLang = "zh";

// i18n 字典
const i18n = {
  zh: {
    nav_brand: "清涼一夏飲料店",
    nav_about: "關於我們",
    nav_menu: "飲料菜單",
    nav_stores: "門市資訊",
    nav_order: "線上訂餐",
    section_menu_title: "人氣飲料菜單",
    section_stores_title: "門市資訊",
    section_order_title: "線上訂餐",
    order_current: "目前訂單",
    label_cart_empty: "目前尚未加入任何飲料。",
    order_tips_title: "訂購小提醒",
    label_name: "姓名*",
    label_phone: "電話*",
    label_pickup_time: "取餐時間*",
    label_pickup_type: "取餐方式*",
    pickup_self: "外帶自取",
    pickup_delivery: "外送上門",
    label_store: "取餐門市*",
    label_delivery_address: "外送地址",
    label_delivery_area: "外送區域",
    label_payment: "付款方式*",
    payment_cash: "現金",
    payment_card: "刷卡",
    label_notice_prefix: "我已閱讀並同意",
    notice_link_text: "線上點餐公告事項",
    label_note: "備註",
    btn_submit: "送出訂單",
    order_tips_1: "請再確認甜度、冰塊與杯型是否正確。",
    order_tips_2: "若需大量訂購或改時，請直接聯繫門市人員。",
    order_tips_3: "實際取餐時間仍會依門市現場狀況調整。",
    msg_pickupTime_hint: "請選擇 11:00~22:00 的取餐時間。",
    store_placeholder: "請選擇門市",
    payment_error: "請選擇付款方式。",
    order_info_title: "取餐資訊"
  },
  en: {
    nav_brand: "Cool Summer Tea",
    nav_about: "About",
    nav_menu: "Menu",
    nav_stores: "Stores",
    nav_order: "Order",
    section_menu_title: "Popular Drinks",
    section_stores_title: "Store Info",
    section_order_title: "Online Order",
    order_current: "Current Order",
    label_cart_empty: "No drinks in the cart yet.",
    order_tips_title: "Ordering Tips",
    label_name: "Name*",
    label_phone: "Phone*",
    label_pickup_time: "Pickup Time*",
    label_pickup_type: "Pickup Method*",
    pickup_self: "Pick up in store",
    pickup_delivery: "Delivery",
    label_store: "Store*",
    label_delivery_address: "Delivery Address",
    label_delivery_area: "Delivery Area",
    label_payment: "Payment*",
    payment_cash: "Cash",
    payment_card: "Card",
    label_notice_prefix: "I have read and agree to",
    notice_link_text: "Online Order Notice",
    label_note: "Note",
    btn_submit: "Submit Order",
    order_tips_1: "Please double-check sugar level, ice level and cup size.",
    order_tips_2: "For bulk orders or time changes, please contact the store staff directly.",
    order_tips_3: "Actual pickup time may vary depending on the store’s situation.",
    msg_pickupTime_hint: "Please choose a pickup time between 11:00 and 22:00.",
    store_placeholder: "Please choose a store",
    payment_error: "Please select a payment method.",
    order_info_title: "Pickup Info"
  }
};

// 門市 / 區域 map（用來知道門市是中區 / 北區 / 西屯）
const storeDeliveryMap = {
  station: ["central"],
  yizhong: ["north"],
  fengjia: ["xitun"]
};

const storeNameMap = {
  station: "台中車站店（中區）",
  yizhong: "一中街店（北區）",
  fengjia: "逢甲夜市店（西屯）"
};

const areaNameMap = {
  central: "中區",
  north: "北區",
  xitun: "西屯區"
};

// ---- 初始化 ----
document.addEventListener("DOMContentLoaded", () => {
  // 深色模式
  initTheme();

  // 語系初始化
  const savedLang = localStorage.getItem("lang") || "zh";
  applyLang(savedLang);

  // 飲料卡片 & 取餐時間
  renderDrinkCards(drinks);
  generateTimeOptions();

  if (paymentError) paymentError.style.display = "none";
  if (pickupTimeError) pickupTimeError.style.display = "none";

  // 取餐時間 Modal 初始化
  const timeModalElement = document.querySelector("#timeModal");
  if (timeModalElement) {
    timeModal = new bootstrap.Modal(timeModalElement);
  }
  if (btnOpenTimeModal) {
    btnOpenTimeModal.addEventListener("click", () => {
      if (timeModal) timeModal.show();
    });
  }
  if (pickupTimeDisplay) {
    pickupTimeDisplay.addEventListener("click", () => {
      if (timeModal) timeModal.show();
    });
  }
  if (btnConfirmTime) {
    btnConfirmTime.addEventListener("click", () => {
      if (!selectedTimeValue) return;
      pickupTimeSelect.value = selectedTimeValue;
      const opt = pickupTimeSelect.querySelector(
        `option[value="${selectedTimeValue}"]`
      );
      const label = opt ? opt.textContent : selectedTimeValue;
      if (pickupTimeDisplay) pickupTimeDisplay.value = label;
      if (pickupTimeError) pickupTimeError.style.display = "none";
      if (timeModal) timeModal.hide();
    });
  }

  // 飲料介紹 Modal 初始化
  if (drinkModalElement) {
    drinkModal = new bootstrap.Modal(drinkModalElement);
  }

  // 取餐方式切換
  if (pickupTypeRadios.length > 0) {
    pickupTypeRadios.forEach((radio) => {
      radio.addEventListener("change", handlePickupTypeChange);
    });
    handlePickupTypeChange();
  }

  // 門市資訊卡片上的「選擇此門市」
  if (storeButtons.length > 0 && storeSelect) {
    storeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const storeValue = btn.dataset.store;
        storeSelect.value = storeValue;
        const orderSection = document.querySelector("#order");
        if (orderSection) {
          orderSection.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  // 語言切換按鈕
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const nextLang = currentLang === "zh" ? "en" : "zh";
      localStorage.setItem("lang", nextLang);
      applyLang(nextLang);
    });
  }
});

// 「開始訂購」按鈕捲動到訂餐區
btnStartOrder.addEventListener("click", () => {
  document.querySelector("#order").scrollIntoView({ behavior: "smooth" });
});

// 搜尋飲料
searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.trim();
  const filtered = drinks.filter((d) => d.name.includes(keyword));
  renderDrinkCards(filtered);
});

// 深色模式切換
themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeToggleText(isDark);
});

// ---- 深色模式相關 ----
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  const shouldDark = savedTheme === "dark";
  if (shouldDark) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
  updateThemeToggleText(shouldDark);
}

function updateThemeToggleText(isDark) {
  if (!themeToggleBtn) return;
  themeToggleBtn.textContent = isDark ? " 淺色" : " 深色";
}

// ---- 語系套用 ----
function applyLang(lang) {
  currentLang = lang === "en" ? "en" : "zh";
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-Hant";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const text = i18n[currentLang][key];
    if (text) el.textContent = text;
  });

  // placeholder
  if (searchInput) {
    searchInput.placeholder =
      currentLang === "en" ? "Search drink name" : "搜尋飲料名稱";
  }
  if (pickupTimeDisplay) {
    pickupTimeDisplay.placeholder =
      currentLang === "en" ? "Please choose pickup time" : "請選擇取餐時間";
  }
  if (deliveryAddressInput) {
    deliveryAddressInput.placeholder =
      currentLang === "en" ? "Enter delivery address" : "請輸入外送地址";
  }
  const noteInput = document.querySelector("#note");
  if (noteInput) {
    noteInput.placeholder =
      currentLang === "en"
        ? "e.g. less ice, no pearls, need a bag..."
        : "例：少冰、不要珍珠、要塑膠袋…";
  }

  if (langToggleBtn) {
    langToggleBtn.textContent = currentLang === "en" ? "中" : "EN";
  }

  // 重新渲染飲料卡片＆購物車，讓按鈕文字跟語系同步
  const keyword = searchInput ? searchInput.value.trim() : "";
  const filtered = keyword
    ? drinks.filter((d) => d.name.includes(keyword))
    : drinks;

  renderDrinkCards(filtered);
  renderCart();
}

// ---- 取餐方式切換 ----
function handlePickupTypeChange() {
  const selectedRadio = document.querySelector(
    "input[name='pickupType']:checked"
  );
  const value = selectedRadio ? selectedRadio.value : "self";

  if (value === "delivery") {
    if (deliveryAddressGroup) deliveryAddressGroup.classList.remove("d-none");
    if (deliveryAddressInput) {
      deliveryAddressInput.setAttribute("required", "required");
      deliveryAddressInput.classList.remove("is-invalid", "is-valid");
    }
  } else {
    if (deliveryAddressGroup) deliveryAddressGroup.classList.add("d-none");
    if (deliveryAddressInput) {
      deliveryAddressInput.removeAttribute("required");
      deliveryAddressInput.value = "";
      deliveryAddressInput.classList.remove("is-invalid", "is-valid");
    }
  }
}

// ---- 產生飲料卡片 ----
function renderDrinkCards(list) {
  drinkList.innerHTML = "";
  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.textContent =
      currentLang === "en" ? "No matching drinks found." : "查無符合的飲料。";
    empty.className = "text-muted";
    drinkList.appendChild(empty);
    return;
  }

  list.forEach((drink) => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-3";

    const card = document.createElement("article");
    card.className = "card h-100 shadow-sm";

    const img = document.createElement("img");
    img.src = `assets/drinks/${drink.id}.jpg`;
    img.alt = drink.name;
    img.className = "card-img-top";
    img.style.cursor = "pointer";
    img.addEventListener("click", () => openDrinkModal(drink));

    const body = document.createElement("div");
    body.className = "card-body d-flex flex-column";

    const title = document.createElement("h5");
    title.className = "card-title";

    const displayName =
      currentLang === "en" && drink.engName ? drink.engName : drink.name;

    title.textContent = displayName;

    const price = document.createElement("p");
    price.className = "card-text mb-2";
    const diff = drink.priceL - drink.priceM;
    price.textContent = `NT$ ${drink.priceM}（大杯 +${diff}）`;

    // 杯型選擇
    const sizeSelect = document.createElement("select");
    sizeSelect.className = "form-select form-select-sm mb-2";

    const sizeOptions =
      currentLang === "en"
        ? [
            { value: "M", label: "Medium" },
            { value: "L", label: "Large (+10)" }
          ]
        : [
            { value: "M", label: "中杯" },
            { value: "L", label: "大杯 +10" }
          ];

    sizeOptions.forEach(({ value, label }) => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      sizeSelect.appendChild(opt);
    });

    // 甜度選擇
    const sugarSelect = document.createElement("select");
    sugarSelect.className = "form-select form-select-sm mb-2";

    const sugarOptions =
      currentLang === "en"
        ? ["Regular sugar", "Less sugar", "Half sugar", "Light sugar", "No sugar"]
        : ["正常糖", "少糖", "半糖", "微糖", "無糖"];

    sugarOptions.forEach((label) => {
      const opt = document.createElement("option");
      opt.value = label;
      opt.textContent = label;
      sugarSelect.appendChild(opt);
    });

    // 冰塊選擇
    const iceSelect = document.createElement("select");
    iceSelect.className = "form-select form-select-sm mb-2";

    const iceOptions =
      currentLang === "en"
        ? [
            "Regular ice",
            "Less ice",
            "Light ice",
            "No ice",
            "Room temperature",
            "Hot"
          ]
        : ["正常冰", "少冰", "微冰", "去冰", "常溫", "熱"];

    iceOptions.forEach((label) => {
      const opt = document.createElement("option");
      opt.value = label;
      opt.textContent = label;
      iceSelect.appendChild(opt);
    });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-primary mt-auto";
    btn.textContent = currentLang === "en" ? "Add to cart" : "加入訂單";
    btn.addEventListener("click", () => {
      addToCart(
        drink,
        sizeSelect.value,
        sugarSelect.value,
        iceSelect.value
      );
    });

    body.appendChild(title);
    body.appendChild(price);
    body.appendChild(sizeSelect);
    body.appendChild(sugarSelect);
    body.appendChild(iceSelect);
    body.appendChild(btn);

    card.appendChild(img);
    card.appendChild(body);
    col.appendChild(card);
    drinkList.appendChild(col);
  });
}

// ---- 開啟飲料介紹 Modal ----
function openDrinkModal(drink) {
  currentModalDrink = drink;
  if (drinkModalTitle) drinkModalTitle.textContent = drink.name;
  if (drinkModalSubTitle)
    drinkModalSubTitle.textContent = drink.engName || "";
  if (drinkModalPrice)
    drinkModalPrice.textContent = `中杯 NT$ ${drink.priceM}｜大杯 NT$ ${drink.priceL}`;

  if (drinkModalImg) {
    drinkModalImg.src = `assets/drinks/${drink.id}.jpg`;
    drinkModalImg.alt = drink.name;
  }

  if (drinkModalIngredients) {
    drinkModalIngredients.innerHTML = "";
    if (drink.ingredients && drink.ingredients.length > 0) {
      drink.ingredients.forEach((ing) => {
        const li = document.createElement("li");
        li.textContent = ing;
        drinkModalIngredients.appendChild(li);
      });
    }
  }

  if (drinkModalCalories) {
    drinkModalCalories.textContent = `熱量參考：中杯約 ${drink.caloriesM} kcal， 大杯約 ${drink.caloriesL} kcal（實際數值依門市標示為主）。`;
  }

  if (drinkModalDesc) {
    drinkModalDesc.textContent = drink.detail || "";
  }

  if (drinkModal) drinkModal.show();
}

// ---- 加入購物車 ----
function addToCart(drink, size, sugar, ice) {
  const isLarge = size === "L";
  const unitPrice = isLarge ? drink.priceL : drink.priceM;

  const existed = cart.find(
    (item) =>
      item.id === drink.id &&
      item.size === size &&
      item.sugar === sugar &&
      item.ice === ice
  );

  if (existed) {
    existed.quantity += 1;
  } else {
    cart.push({
      id: drink.id,
      name: drink.name,
      size,
      price: unitPrice,
      sugar,
      ice,
      quantity: 1
    });
  }
  renderCart();
}

// ---- 渲染購物車 ----
function renderCart() {
  cartBody.innerHTML = "";

  if (cart.length === 0) {
    cartEmptyText.style.display = "block";
    cartTotalEl.textContent = "0";
    return;
  } else {
    cartEmptyText.style.display = "none";
  }

  let total = 0;

  cart.forEach((item, index) => {
    const tr = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = item.name;

    const tdSize = document.createElement("td");
    const isLarge = item.size === "L";
    tdSize.textContent =
      currentLang === "en"
        ? isLarge
          ? "Large"
          : "Medium"
        : isLarge
        ? "大杯"
        : "中杯";

    const tdSugar = document.createElement("td");
    tdSugar.textContent = item.sugar;

    const tdIce = document.createElement("td");
    tdIce.textContent = item.ice;

    const tdQty = document.createElement("td");
    const inputQty = document.createElement("input");
    inputQty.type = "number";
    inputQty.min = "1";
    inputQty.value = item.quantity;
    inputQty.className = "form-control form-control-sm";
    inputQty.addEventListener("change", (e) => {
      const value = parseInt(e.target.value, 10);
      item.quantity = value > 0 ? value : 1;
      renderCart();
    });
    tdQty.appendChild(inputQty);

    const tdSub = document.createElement("td");
    const subTotal = item.price * item.quantity;
    tdSub.textContent = subTotal;
    total += subTotal;

    const tdRemove = document.createElement("td");
    const btnRemove = document.createElement("button");
    btnRemove.type = "button";
    btnRemove.className = "btn btn-outline-danger btn-sm";
    btnRemove.textContent = currentLang === "en" ? "Remove" : "刪除";
    btnRemove.addEventListener("click", () => {
      cart.splice(index, 1);
      renderCart();
    });
    tdRemove.appendChild(btnRemove);

    tr.appendChild(tdName);
    tr.appendChild(tdSize);
    tr.appendChild(tdSugar);
    tr.appendChild(tdIce);
    tr.appendChild(tdQty);
    tr.appendChild(tdSub);
    tr.appendChild(tdRemove);

    cartBody.appendChild(tr);
  });

  cartTotalEl.textContent = total;
}

// ---- 產生 11:00 ~ 22:00 的時間選項（每 30 分鐘） ----
function generateTimeOptions() {
  if (!pickupTimeSelect) return;

  pickupTimeSelect.innerHTML = "";
  if (timeOptionList) timeOptionList.innerHTML = "";
  selectedTimeValue = "";
  if (btnConfirmTime) btnConfirmTime.disabled = true;

  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.disabled = true;
  placeholderOption.selected = true;
  placeholderOption.textContent = "請選擇取餐時間";
  pickupTimeSelect.appendChild(placeholderOption);

  const startHour = 11;
  const endHour = 22;
  const stepMinutes = 30;

  for (let h = startHour; h <= endHour; h++) {
    for (let m = 0; m < 60; m += stepMinutes) {
      if (h === endHour && m > 0) break;

      const hourStr = h.toString().padStart(2, "0");
      const minuteStr = m.toString().padStart(2, "0");
      const value = `${hourStr}:${minuteStr}`;

      let label = value;
      if (h === startHour && m === 0) {
        label += "（開店）";
      } else if (h === endHour && m === 0) {
        label += "（最後取餐）";
      }

      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      pickupTimeSelect.appendChild(option);

      if (timeOptionList) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "list-group-item list-group-item-action";
        btn.textContent = label;
        btn.dataset.value = value;
        btn.addEventListener("click", () => {
          const active = timeOptionList.querySelector(".active");
          if (active) active.classList.remove("active");
          btn.classList.add("active");
          selectedTimeValue = value;
          if (btnConfirmTime) btnConfirmTime.disabled = false;
        });
        timeOptionList.appendChild(btn);
      }
    }
  }
}

// ---- 表單驗證 & 送出 ----
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  orderResult.innerHTML = "";
  if (paymentError) paymentError.style.display = "none";
  orderForm.classList.remove("was-validated");
  // 1. 檢查購物車
  if (cart.length === 0) {
    alert(currentLang === "en" ? "Please add at least one drink." : "請先加入至少一杯飲料！");
    return;
  }

  // 2. 內建驗證 + 取餐時間檢查
  const timeValue = pickupTimeSelect ? pickupTimeSelect.value : "";
  const isFormValid = orderForm.checkValidity();

  if (!isFormValid || !timeValue) {
    orderForm.classList.add("was-validated");
    if (!timeValue && pickupTimeError) {
      pickupTimeError.style.display = "block";
    }
    return;
  }

  // 3. 付款方式額外檢查
  const paymentChecked = orderForm.querySelector(
    "input[name='payment']:checked"
  );
  if (!paymentChecked) {
    if (paymentError) {
      paymentError.textContent =
        currentLang === "en"
          ? "Please select a payment method."
          : "請選擇付款方式。";
      paymentError.style.display = "block";
    }
    return;
  }

  // 4. 外送地址內容檢查（只有選外送時）
  const pickupType = orderForm.querySelector(
    "input[name='pickupType']:checked"
  )?.value;

  const storeValue = storeSelect ? storeSelect.value : "";

  // 抓出門市的區域名稱（中區 / 北區 / 西屯區）
  let districtName = "";
  if (storeValue) {
    const allowedAreas = storeDeliveryMap[storeValue] || [];
    const firstAreaKey = allowedAreas[0];
    districtName = areaNameMap[firstAreaKey] || "";
  }

  if (pickupType === "delivery") {
    const addr = (deliveryAddressInput ? deliveryAddressInput.value : "").trim();

    const errorMsg =
      currentLang === "en"
        ? `Since the delivery store is "${storeNameMap[storeValue] || ""}", the delivery address must be in Taichung City and contain the district name "${districtName}" (e.g. "Taichung City ${districtName} ...").`
        : `您選擇的取餐門市為「${storeNameMap[storeValue] || ""}」，外送地址僅限台中市，且需包含該區名稱（例如：台中市${districtName}…）。`;

    // 重設外送地址的驗證狀態
    if (deliveryAddressInput) {
      deliveryAddressInput.classList.remove("is-invalid", "is-valid");
    }
    const addrFeedback = deliveryAddressGroup
      ? deliveryAddressGroup.querySelector(".invalid-feedback")
      : null;

    // 範例：台中市中區、台中市北區、台中市西屯區…
    if (!addr.startsWith("台中市") || (districtName && !addr.includes(districtName))) {
      if (deliveryAddressInput) {
        deliveryAddressInput.classList.add("is-invalid");
      }
      if (addrFeedback) {
        addrFeedback.textContent = errorMsg;
      }
      orderResult.innerHTML = `
        <div class="alert alert-danger">
          ${errorMsg}
        </div>
      `;
      return;
    } else {
      if (deliveryAddressInput) {
        deliveryAddressInput.classList.remove("is-invalid");
        deliveryAddressInput.classList.add("is-valid");
      }
      if (addrFeedback) {
        addrFeedback.textContent =
          currentLang === "en"
            ? "Please enter delivery address."
            : "請輸入外送地址。";
      }
    }
  }

  // 5. 取得表單資料
  const formData = new FormData(orderForm);
  const name = formData.get("customerName");
  const phone = formData.get("customerPhone");
  const time = formData.get("pickupTime");
  const paymentText = paymentChecked.value === "cash" ? "現金" : "刷卡";

  const storeText = storeNameMap[storeValue] || "";
  const pickupTypeText = pickupType === "delivery" ? "外送上門" : "外帶自取";
  const deliveryAddress = formData.get("deliveryAddress") || "";

  const itemsText = cart
    .map((item) => {
      const isLarge = item.size === "L";
      const sizeText =
        currentLang === "en"
          ? isLarge
            ? "Large"
            : "Medium"
          : isLarge
          ? "大杯"
          : "中杯";

      return `${item.name}（${sizeText}／${item.sugar}／${item.ice}）x ${item.quantity}`;
    })
    .join("<br>");

  const deliveryLabel = currentLang === "en" ? "Delivery address" : "外送地址";

  orderResult.innerHTML = `
    <div class="alert alert-success">
      <strong>訂單送出成功！</strong><br>
      感謝 ${name} 的訂購，我們將於 <strong>${time}</strong> 前準備好您的飲料。<br>
      取餐方式：${pickupTypeText} ｜ 門市：${storeText}<br>
      聯絡電話：${phone}｜付款方式：${paymentText}<br>
      ${
        pickupType === "delivery"
          ? `${deliveryLabel}：${deliveryAddress}<br>`
          : ""
      }
      <br>
      <u>訂購品項：</u><br>
      ${itemsText}
    </div>
  `;

  // 6. 存到 localStorage
  const orderData = {
    customerName: name,
    customerPhone: phone,
    pickupTime: time,
    payment: paymentChecked.value,
    cart: cart,
    pickupType,
    store: storeValue,
    deliveryAddress,
    deliveryArea: districtName,
    createdAt: new Date().toISOString()
  };
  localStorage.setItem("lastOrder", JSON.stringify(orderData));

  // 7. 清空
  cart.length = 0;
  renderCart();
  orderForm.reset();
  orderForm.classList.remove("was-validated");
  if (pickupTimeDisplay) pickupTimeDisplay.value = "";
  selectedTimeValue = "";
  if (btnConfirmTime) btnConfirmTime.disabled = true;
  if (deliveryAddressInput) {
    deliveryAddressInput.classList.remove("is-invalid", "is-valid");
  }
});
