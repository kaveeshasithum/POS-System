// ==========================================================
// LOCAL STORAGE KEYS
// ==========================================================

const APP_BURGERS_KEY = "burger_menu_items_v1";
const APP_BOTTLES_KEY = "bottle_menu_items_v1";
const CUSTOMERS_STORAGE_KEY = "fastfood_customers_v1";


// ==========================================================
// DEFAULT BURGER ITEMS
// ==========================================================

const INITIAL_BURGERS = [
    { id: "BR001", name: "Classic Beef Burger", price: 1100, desc: "Juicy grilled beef patty with fresh lettuce, tomatoes, and house sauce.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60" },
    { id: "BR002", name: "Crispy Chicken Burger", price: 1000, desc: "Juicy burger with fresh vegetables and tasty sauce.", img: "https://tse1.mm.bing.net/th/id/OIP.bZzh-uiQckyWxnoQuN7OjAHaE8?r=0&pid=Api&h=220&P=0" },
    { id: "BR003", name: "Double Cheese Burger", price: 1500, desc: "Double patties loaded with melted cheddar cheese, pickles, and onions.", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=60" },
    { id: "BR004", name: "BBQ Bacon Burger", price: 1650, desc: "Smoky barbecue sauce, crispy bacon strips, onion rings, and melted cheese.", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&auto=format&fit=crop&q=60" },
    { id: "BR005", name: "Spicy Zinger Burger", price: 1200, desc: "Extra crispy spicy chicken fillet topped with jalapenos and spicy mayo.", img: "https://images.unsplash.com/photo-1615297928064-24977384d0da?w=500&auto=format&fit=crop&q=60" },
    { id: "BR006", name: "Veggie Delight Burger", price: 850, desc: "Healthy crispy vegetable patty with fresh avocado, greens, and herb sauce.", img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500&auto=format&fit=crop&q=60" },
    { id: "BR007", name: "Mushroom Swiss Burger", price: 1400, desc: "Savory sauteed mushrooms with melted Swiss cheese over a tender patty.", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&auto=format&fit=crop&q=60" },
    { id: "BR008", name: "Crispy Fish Burger", price: 1050, desc: "Golden fried fish fillet served with tangy tartar sauce and crisp lettuce.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=60" },
    { id: "BR009", name: "Monster Tower Burger", price: 1950, desc: "Triple-stacked patties with egg, cheese, hash brown, and special sauce.", img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&auto=format&fit=crop&q=60" },
    { id: "BR010", name: "Peri-Peri Grilled Chicken Burger", price: 1350, desc: "Flame-grilled chicken breast marinated in zesty peri-peri sauce with garlic mayo.", img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&auto=format&fit=crop&q=60" },
    { id: "BR011", name: "Hawaiian Teriyaki Burger", price: 1450, desc: "Sweet and savory glazed patty topped with a grilled pineapple ring and Swiss cheese.", img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&auto=format&fit=crop&q=60" },
    { id: "BR012", name: "Egg & Cheese Burger", price: 1250, desc: "Juicy patty topped with a sunny-side-up fried egg, crispy hash brown, and cheddar.", img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=500&auto=format&fit=crop&q=60" },
    { id: "BR013", name: "Tandoori Masala Burger", price: 1300, desc: "Spiced tandoori chicken patty with mint chutney, red onions, and creamy yogurt sauce.", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&auto=format&fit=crop&q=60" },
    { id: "BR014", name: "Crispy Paneer Burger", price: 1150, desc: "Golden-fried spiced cottage cheese patty with crunchy slaw and tangy tandoori mayo.", img: "https://images.unsplash.com/photo-1585238341267-1cfec2046a55?w=500&auto=format&fit=crop&q=60" },
    { id: "BR015", name: "Double Smash Burger", price: 1750, desc: "Two crispy-edged smashed patties with caramelized onions, American cheese, and secret sauce.", img: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?w=500&auto=format&fit=crop&q=60" },
    { id: "BR016", name: "Jalapeno Popper Burger", price: 1550, desc: "Loaded with spicy jalapenos, cream cheese, crispy bacon, and chipotle mayo.", img: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=500&auto=format&fit=crop&q=60" },
    { id: "BR017", name: "Garlic Butter Steak Burger", price: 1600, desc: "Rich roasted garlic herb butter melted over a thick seared beef patty and provolone.", img: "https://images.unsplash.com/photo-1534790566855-4cb788d389ec?w=500&auto=format&fit=crop&q=60" },
    { id: "BR018", name: "Buffalo Ranch Chicken Burger", price: 1350, desc: "Crispy chicken tossed in tangy buffalo hot sauce, cooled down with creamy ranch dressing.", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=60" }
];


// ==========================================================
// DEFAULT BOTTLE ITEMS
// ==========================================================

const INITIAL_BOTTLES = [
    { id: "BO001", name: "Coca-Cola (500ml Bottle)", price: 250, desc: "Chilled 500ml Coca-Cola bottle to pair perfectly with your burger.", img: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&auto=format&fit=crop&q=60" },
    { id: "BO002", name: "Pepsi (500ml Bottle)", price: 250, desc: "Ice-cold 500ml Pepsi bottle with crisp, refreshing cola taste.", img: "https://images.unsplash.com/photo-1553456558-aff63285bdd1?w=500&auto=format&fit=crop&q=60" },
    { id: "BO003", name: "Sprite (500ml Bottle)", price: 250, desc: "Chilled 500ml clear lemon-lime soda bottle.", img: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=500&auto=format&fit=crop&q=60" },
    { id: "BO004", name: "Fanta Orange (500ml Bottle)", price: 250, desc: "Chilled 500ml sparkling orange soda bottle.", img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500&auto=format&fit=crop&q=60" },
    { id: "BO005", name: "7UP (500ml Bottle)", price: 250, desc: "Crisp and bubbly 500ml 7UP soft drink bottle served cold.", img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=500&auto=format&fit=crop&q=60" },
    { id: "BO006", name: "Mountain Dew (500ml Bottle)", price: 250, desc: "Chilled 500ml Mountain Dew bottle with bold citrus refreshment.", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=60" }
];


// ==========================================================
// DEFAULT IMAGES
// ==========================================================

const DEFAULT_BURGER_PHOTO = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60";
const DEFAULT_BOTTLE_PHOTO = "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&auto=format&fit=crop&q=60";


// ==========================================================
// GLOBAL VARIABLES
// ==========================================================

let menuBurgers = [];
let menuBottles = [];
let customersArray = [];
let orderCart = [];


// ==========================================================
// CONVERT VALUE TO NUMBER
// ==========================================================

function toSafeNumber(val, fallback = 0) {
    const cleaned = Number(String(val ?? "").replace(/[^0-9.-]/g, ""));
    return Number.isFinite(cleaned) ? cleaned : fallback;
}


// ==========================================================
// READ & SAVE DATA FROM LOCAL STORAGE
// ==========================================================

function readLinkedStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) {
            localStorage.setItem(key, JSON.stringify(fallback));
            return [...fallback];
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return [...fallback];
        }
        return parsed.map(item => ({
            ...item,
            price: toSafeNumber(item.price, 0)
        }));
    } catch {
        return [...fallback];
    }
}

function loadCustomersArray() {
    try {
        const raw = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify([]));
            return [];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveCustomersArray() {
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customersArray));
}


// ==========================================================
// LOAD MENU & CUSTOMER DATA
// ==========================================================

function syncMenuFromManageStorage() {
    menuBurgers = readLinkedStorage(APP_BURGERS_KEY, INITIAL_BURGERS);
    menuBottles = readLinkedStorage(APP_BOTTLES_KEY, INITIAL_BOTTLES);
    customersArray = loadCustomersArray();
    renderMainMenuCards();
    syncCartWithLatestMenu();
}


// ==========================================================
// AUTO-FILL CUSTOMER & CHECK 25% DISCOUNT ELIGIBILITY
// ==========================================================

function handleCustomerIdInput() {
    customersArray = loadCustomersArray();
    const idVal = (document.getElementById("customerId")?.value || "").trim().toUpperCase();
    const statusEl = document.getElementById("customerStatusText");

    const foundCustomer = customersArray.find(c => String(c.id).toUpperCase() === idVal);

    if (foundCustomer) {
        if (document.getElementById("customerName")) document.getElementById("customerName").value = foundCustomer.name || "";
        if (document.getElementById("customerPhone")) document.getElementById("customerPhone").value = foundCustomer.phone || "";
        if (document.getElementById("customerAddress")) document.getElementById("customerAddress").value = foundCustomer.address || "";

        if (statusEl) {
            if (Number(foundCustomer.ordersCount || 0) > 0) {
                statusEl.innerText = `Returning Customer (${foundCustomer.ordersCount} previous orders) — 25% Discount Applied!`;
                statusEl.className = "text-success d-block mt-1 fw-semibold";
            } else {
                statusEl.innerText = "Registered Customer — 25% Discount applies if order > Rs. 3,000.";
                statusEl.className = "text-warning d-block mt-1";
            }
        }
    } else if (statusEl) {
        statusEl.innerText = idVal ? "New Customer — 25% Discount applies if order > Rs. 3,000." : "";
        statusEl.className = "text-secondary d-block mt-1";
    }

    renderCartBill();
}

function calculateBillDetails() {
    let totalQty = 0;
    let subtotal = 0;

    orderCart.forEach(item => {
        const unitPrice = toSafeNumber(item.price, 0);
        const qty = Math.max(1, toSafeNumber(item.quantity, 1));
        totalQty += qty;
        subtotal += unitPrice * qty;
    });

    const idVal = (document.getElementById("customerId")?.value || "").trim().toUpperCase();
    const foundCustomer = customersArray.find(c => String(c.id).toUpperCase() === idVal);

    const isReturningCustomer = Boolean(foundCustomer && Number(foundCustomer.ordersCount || 0) > 0);
    const isOver3000 = subtotal > 3000;

    let discountAmount = 0;
    let discountReason = "";

    if (subtotal > 0 && (isReturningCustomer || isOver3000)) {
        discountAmount = Math.round(subtotal * 0.25);
        discountReason = isReturningCustomer && isOver3000
            ? "25% Returning + >Rs.3000"
            : isReturningCustomer
                ? "25% Returning Customer"
                : "25% Order > Rs.3000";
    }

    const deliveryFee = orderCart.length > 0 ? 200 : 0;
    const total = Math.max(0, subtotal - discountAmount + deliveryFee);

    return { totalQty, subtotal, discountAmount, discountReason, deliveryFee, total };
}


// ==========================================================
// RENDER BURGER AND BOTTLE CARDS
// ==========================================================

function renderMainMenuCards() {
    const burgerList = document.getElementById("burgerList");
    const drinksList = document.getElementById("bottleList");

    if (burgerList) {
        burgerList.innerHTML = menuBurgers
            .map(item => buildCardHTML(item, "burger"))
            .join("");
    }

    if (drinksList) {
        drinksList.innerHTML = menuBottles
            .map(item => buildCardHTML(item, "bottle"))
            .join("");
    }

    runSearchFilter();
}


// ==========================================================
// BUILD MENU CARD HTML
// ==========================================================

function buildCardHTML(item, type) {
    const btnClass = type === "bottle" ? "btn-order btn-drink" : "btn-order";
    const fallbackImg = type === "bottle" ? DEFAULT_BOTTLE_PHOTO : DEFAULT_BURGER_PHOTO;
    const safeName = String(item.name).replace(/'/g, "\\'");
    const safePrice = toSafeNumber(item.price, 0);

    return `
        <div class="col food-item"
             data-id="${item.id}"
             data-name="${String(item.name).toLowerCase()}"
             data-desc="${String(item.desc || "").toLowerCase()}">
            <div class="card mb-3 h-100">
                <img src="${item.img || fallbackImg}"
                     onerror="this.src='${fallbackImg}'"
                     class="card-img-top food-img"
                     alt="${item.name}">
                <div class="card-body d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-start gap-2">
                        <h5 class="card-title mb-1">${item.name}</h5>
                        <span class="badge bg-dark text-light border border-danger-subtle">
                            ${item.id}
                        </span>
                    </div>
                    <p class="card-text flex-grow-1">
                        ${item.desc || (type === "bottle" ? "Chilled bottled drink." : "Freshly prepared burger.")}
                    </p>
                    <h5 class="price mb-3">
                        Price: Rs. ${safePrice}
                    </h5>
                    <button class="btn ${btnClass}"
                            onclick="addToCart('${item.id}', '${safeName}', ${safePrice})">
                        Order Now
                    </button>
                    <p class="card-text mt-2 mb-0">
                        <small class="card-meta">
                            ID: ${item.id} • Available for delivery
                        </small>
                    </p>
                </div>
            </div>
        </div>
    `;
}


// ==========================================================
// UPDATE CART WITH LATEST MENU DATA
// ==========================================================

function syncCartWithLatestMenu() {
    const allLatest = [...menuBurgers, ...menuBottles];
    orderCart = orderCart
        .filter(c => allLatest.some(m => m.id === c.id))
        .map(c => {
            const latest = allLatest.find(m => m.id === c.id);
            return {
                ...c,
                name: latest.name,
                price: toSafeNumber(latest.price, 0),
                quantity: Math.max(1, toSafeNumber(c.quantity, 1))
            };
        });

    renderCartBill();
}


// ==========================================================
// ADD ITEM TO CART
// ==========================================================

function addToCart(id, name, price) {
    if (arguments.length === 2) {
        price = name;
        name = id;

        const selectedItem = [...menuBurgers, ...menuBottles]
            .find(item => item.name === name);

        if (selectedItem) {
            id = selectedItem.id;
            price = selectedItem.price;
        }
    }

    const numPrice = toSafeNumber(price, 0);
    const existing = orderCart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
        existing.price = numPrice;
    } else {
        orderCart.push({
            id: id,
            name: name,
            price: numPrice,
            quantity: 1
        });
    }

    renderCartBill();
    showAppToast(`${name} added to bill!`);
}


// ==========================================================
// CHANGE ITEM QUANTITY
// ==========================================================

function changeQuantity(index, delta) {
    if (!orderCart[index]) return;

    orderCart[index].quantity =
        toSafeNumber(orderCart[index].quantity, 1) +
        toSafeNumber(delta, 0);

    if (orderCart[index].quantity <= 0) {
        orderCart.splice(index, 1);
    }

    renderCartBill();
}


// ==========================================================
// REMOVE ITEM FROM CART
// ==========================================================

function removeFromCart(index) {
    orderCart.splice(index, 1);
    renderCartBill();
}


// ==========================================================
// CLEAR CART
// ==========================================================

function clearCart() {
    orderCart = [];
    renderCartBill();
    showAppToast("Bill cleared.");
}


// ==========================================================
// RENDER CART BILL
// ==========================================================

function renderCartBill() {
    const cartItemsEl = document.getElementById("cart-items");
    if (!cartItemsEl) return;

    const cartCountEl = document.getElementById("cart-count");
    const badgeEl = document.getElementById("bill-items-badge");
    const subtotalEl = document.getElementById("cart-subtotal");
    const discountRowEl = document.getElementById("discount-row");
    const discountLabelEl = document.getElementById("discount-label");
    const discountEl = document.getElementById("cart-discount");
    const deliveryEl = document.getElementById("delivery-fee");
    const totalEl = document.getElementById("cart-total");

    if (orderCart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="text-center py-5 empty-bill-msg">
                <i class="bi bi-bag-plus display-5 d-block mb-2"></i>
                <p class="mb-0">No items added yet.</p>
                <small>
                    Click "Order Now" on the left to add burgers or drinks to your bill.
                </small>
            </div>
        `;

        if (cartCountEl) cartCountEl.innerText = "0";
        if (badgeEl) badgeEl.innerText = "0 Items";
        if (subtotalEl) subtotalEl.innerText = "Rs. 0";
        if (discountRowEl) discountRowEl.style.setProperty("display", "none", "important");
        if (deliveryEl) deliveryEl.innerText = "Rs. 0";
        if (totalEl) totalEl.innerText = "Rs. 0";
        return;
    }

    let html = '<ul class="list-group list-group-flush w-100">';
    orderCart.forEach((item, idx) => {
        const unitPrice = toSafeNumber(item.price, 0);
        const qty = Math.max(1, toSafeNumber(item.quantity, 1));
        const lineTotal = unitPrice * qty;

        html += `
            <li class="list-group-item d-flex justify-content-between align-items-center px-2 py-2">
                <div class="me-2">
                    <h6 class="mb-0 fw-bold small">${item.id} • ${item.name}</h6>
                    <small class="text-muted">Rs. ${unitPrice} x ${qty} = <strong>Rs. ${lineTotal}</strong></small>
                </div>
                <div class="d-flex align-items-center gap-1">
                    <button class="btn btn-sm btn-outline-light py-0 px-2" onclick="changeQuantity(${idx}, -1)">-</button>
                    <span class="px-1 fw-bold small">${qty}</span>
                    <button class="btn btn-sm btn-outline-light py-0 px-2" onclick="changeQuantity(${idx}, 1)">+</button>
                    <button class="btn btn-sm btn-outline-danger py-0 px-2 ms-1" onclick="removeFromCart(${idx})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </li>
        `;
    });
    html += "</ul>";

    const bill = calculateBillDetails();

    cartItemsEl.innerHTML = html;
    if (cartCountEl) cartCountEl.innerText = String(bill.totalQty);
    if (badgeEl) badgeEl.innerText = `${bill.totalQty} ${bill.totalQty === 1 ? "Item" : "Items"}`;
    if (subtotalEl) subtotalEl.innerText = `Rs. ${bill.subtotal}`;

    if (discountRowEl) {
        if (bill.discountAmount > 0) {
            discountRowEl.style.removeProperty("display");
            if (discountLabelEl) discountLabelEl.innerText = `Discount (${bill.discountReason}):`;
            if (discountEl) discountEl.innerText = `- Rs. ${bill.discountAmount}`;
        } else {
            discountRowEl.style.setProperty("display", "none", "important");
        }
    }

    if (deliveryEl) deliveryEl.innerText = `Rs. ${bill.deliveryFee}`;
    if (totalEl) totalEl.innerText = `Rs. ${bill.total}`;
}


// ==========================================================
// CHECKOUT & SAVE CUSTOMER IN ARRAY
// ==========================================================

function checkout() {
    if (orderCart.length === 0) {
        Swal.fire({
            title: "Empty Bill!",
            text: "Please add a burger or bottled drink first.",
            icon: "warning"
        });
        return;
    }

    const customerId = (document.getElementById("customerId")?.value || "").trim().toUpperCase();
    const customerName = (document.getElementById("customerName")?.value || "").trim();
    const customerPhone = (document.getElementById("customerPhone")?.value || "").trim();
    const customerAddress = (document.getElementById("customerAddress")?.value || "").trim();

    if (!customerId || !customerName || !customerPhone || !customerAddress) {
        Swal.fire({
            title: "Missing Details!",
            text: "Please fill in Customer ID, Name, Phone Number, and Delivery Address.",
            icon: "warning"
        });
        return;
    }

    const bill = calculateBillDetails();

    Swal.fire({
        title: `Total Bill: Rs. ${bill.total}`,
        html: `
            <strong>Customer:</strong> ${customerName} (${customerId})<br>
            ${bill.discountAmount > 0 ? `<span class="text-success"><strong>25% Discount Saved: Rs. ${bill.discountAmount}</strong></span><br>` : ""}
            How would you like to pay? (Card or Cash)
        `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Card",
        cancelButtonText: "Cash"
    }).then((result) => {
        const paymentMethod = result.isConfirmed ? "Card" : "Cash";

        customersArray = loadCustomersArray();
        const existingIndex = customersArray.findIndex(c => String(c.id).toUpperCase() === customerId);

        if (existingIndex !== -1) {
            customersArray[existingIndex].name = customerName;
            customersArray[existingIndex].phone = customerPhone;
            customersArray[existingIndex].address = customerAddress;
            customersArray[existingIndex].ordersCount = Number(customersArray[existingIndex].ordersCount || 0) + 1;
        } else {
            customersArray.push({
                id: customerId,
                name: customerName,
                phone: customerPhone,
                address: customerAddress,
                ordersCount: 1
            });
        }
        saveCustomersArray();

        Swal.fire({
            title: "Payment Successful!",
            html: `
                <div class="text-start small">
                    <strong>Customer ID:</strong> ${customerId}<br>
                    <strong>Name:</strong> ${customerName}<br>
                    <strong>Phone:</strong> ${customerPhone}<br>
                    <strong>Address:</strong> ${customerAddress}<br>
                    <strong>Subtotal:</strong> Rs. ${bill.subtotal}<br>
                    ${bill.discountAmount > 0 ? `<strong>Discount (25%):</strong> - Rs. ${bill.discountAmount}<br>` : ""}
                    <strong>Delivery Fee:</strong> Rs. ${bill.deliveryFee}<br>
                    <strong>Payment Method:</strong> ${paymentMethod}<br>
                    <strong>Total Paid:</strong> Rs. ${bill.total}
                </div>
            `,
            icon: "success"
        });

        orderCart = [];
        renderCartBill();

        if (document.getElementById("customerId")) document.getElementById("customerId").value = "";
        if (document.getElementById("customerName")) document.getElementById("customerName").value = "";
        if (document.getElementById("customerPhone")) document.getElementById("customerPhone").value = "";
        if (document.getElementById("customerAddress")) document.getElementById("customerAddress").value = "";
        if (document.getElementById("customerStatusText")) document.getElementById("customerStatusText").innerText = "";
    });
}


// ==========================================================
// SEARCH FILTER
// ==========================================================

function runSearchFilter() {
    const searchEl = document.getElementById("searchInput");
    if (!searchEl) return;

    const q = searchEl.value.trim().toLowerCase();

    document.querySelectorAll(".food-item").forEach(card => {
        const id = (card.getAttribute("data-id") || "").toLowerCase();
        const name = (card.getAttribute("data-name") || "").toLowerCase();
        const desc = (card.getAttribute("data-desc") || "").toLowerCase();

        card.style.display =
            (!q || id.includes(q) || name.includes(q) || desc.includes(q))
                ? ""
                : "none";
    });
}


// ==========================================================
// SEARCH EVENT
// ==========================================================

const searchBox = document.getElementById("searchInput");
if (searchBox) {
    searchBox.addEventListener("keyup", runSearchFilter);
}


// ==========================================================
// DETECT LOCAL STORAGE CHANGES
// ==========================================================

window.addEventListener("storage", function (e) {
    if (e.key === APP_BURGERS_KEY || e.key === APP_BOTTLES_KEY || e.key === CUSTOMERS_STORAGE_KEY) {
        syncMenuFromManageStorage();
    }
});


// ==========================================================
// UPDATE WHEN RETURNING TO HOME PAGE
// ==========================================================

window.addEventListener("focus", syncMenuFromManageStorage);


// ==========================================================
// SHOW TOAST MESSAGE
// ==========================================================

function showAppToast(message) {
    const msgEl = document.getElementById("toast-message");
    const toastEl = document.getElementById("orderToast");
    if (!msgEl || !toastEl) return;

    msgEl.innerText = message;
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2000 });
    toast.show();
}


// ==========================================================
// INITIALIZE HOME PAGE
// ==========================================================

syncMenuFromManageStorage();
renderCartBill();