/* =========================================
   NOIR - Men's Fashion
   JavaScript
========================================= */


/* =========================================
   PRODUCTS DATA
========================================= */

const products = [

    {
        id: 1,
        name: "Premium Oversized T-Shirt",
        category: "tshirts",
        price: 549,
        oldPrice: 700,
        rating: 5,
        image: "images/product-1.jpg",
        badge: "SALE"
    },

    {
        id: 2,
        name: "Classic Oxford Shirt",
        category: "shirts",
        price: 899,
        oldPrice: 1100,
        rating: 5,
        image: "images/product-2.jpg",
        badge: "SALE"
    },

    {
        id: 3,
        name: "Relaxed Fit Pants",
        category: "pants",
        price: 799,
        oldPrice: 950,
        rating: 4,
        image: "images/product-3.jpg",
        badge: ""
    },

    {
        id: 4,
        name: "Premium Bomber Jacket",
        category: "jackets",
        price: 1499,
        oldPrice: 1800,
        rating: 5,
        image: "images/product-4.jpg",
        badge: "NEW"
    },

    {
        id: 5,
        name: "Essential Black T-Shirt",
        category: "tshirts",
        price: 499,
        oldPrice: 650,
        rating: 5,
        image: "images/product-5.jpg",
        badge: ""
    },

    {
        id: 6,
        name: "Linen Summer Shirt",
        category: "shirts",
        price: 999,
        oldPrice: 1200,
        rating: 4,
        image: "images/product-6.jpg",
        badge: "NEW"
    },

    {
        id: 7,
        name: "Straight Fit Denim",
        category: "pants",
        price: 1099,
        oldPrice: 1300,
        rating: 5,
        image: "images/product-7.jpg",
        badge: ""
    },

    {
        id: 8,
        name: "Minimal Leather Jacket",
        category: "jackets",
        price: 1899,
        oldPrice: 2200,
        rating: 5,
        image: "images/product-8.jpg",
        badge: "NEW"
    }

];


/* =========================================
   DOM ELEMENTS
========================================= */

const productsGrid = document.getElementById("productsGrid");

const newProductsGrid =
    document.getElementById("newProductsGrid");

const cartBtn =
    document.getElementById("cartBtn");

const cartSidebar =
    document.getElementById("cartSidebar");

const closeCart =
    document.getElementById("closeCart");

const overlay =
    document.getElementById("overlay");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const menuBtn =
    document.getElementById("menuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");

const languageBtn =
    document.getElementById("languageBtn");

const newsletterForm =
    document.getElementById("newsletterForm");


/* =========================================
   CART
========================================= */

let cart = JSON.parse(
    localStorage.getItem("noirCart")
) || [];


/* =========================================
   DISPLAY PRODUCTS
========================================= */

function displayProducts(productList, container) {

    if (!container) return;

    container.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                ${
                    product.badge
                        ? `<span class="product-badge">
                            ${product.badge}
                           </span>`
                        : ""
                }

                <div class="product-actions">

                    <button
                        class="product-action wishlist-product"
                        data-id="${product.id}"
                        aria-label="Add to wishlist"
                    >
                        ♡
                    </button>

                    <button
                        class="product-action quick-view"
                        data-id="${product.id}"
                        aria-label="Quick view"
                    >
                        👁
                    </button>

                </div>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

            </div>


            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <div class="product-rating">
                    ${"★".repeat(product.rating)}
                    <span style="color:#ccc;">
                        ${"★".repeat(5 - product.rating)}
                    </span>
                </div>

                <div class="product-price">

                    ${
                        product.oldPrice
                            ? `<span class="old-price">
                                ${product.oldPrice} EGP
                               </span>`
                            : ""
                    }

                    ${product.price} EGP

                </div>

                <button
                    class="primary-btn add-cart-btn"
                    data-id="${product.id}"
                    style="width:100%; margin-top:15px;"
                >
                    Add To Cart
                </button>

            </div>
        `;

        container.appendChild(card);

    });

}


/* =========================================
   INITIAL PRODUCTS
========================================= */

displayProducts(
    products.slice(0, 4),
    productsGrid
);

displayProducts(
    products,
    newProductsGrid
);


/* =========================================
   ADD TO CART
========================================= */

document.addEventListener("click", function (event) {

    const button =
        event.target.closest(".add-cart-btn");

    if (!button) return;

    const productId =
        Number(button.dataset.id);

    addToCart(productId);

});


function addToCart(productId) {

    const product =
        products.find(item => item.id === productId);

    if (!product) return;


    const existingProduct =
        cart.find(item => item.id === productId);


    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }


    saveCart();

    updateCart();

    openCart();

}


/* =========================================
   SAVE CART
========================================= */

function saveCart() {

    localStorage.setItem(
        "noirCart",
        JSON.stringify(cart)
    );

}


/* =========================================
   UPDATE CART
========================================= */

function updateCart() {

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

        cartCount.textContent = "0";

        cartTotal.textContent = "0 EGP";

        return;
    }


    let total = 0;

    let itemsCount = 0;


    cart.forEach(item => {

        total += item.price * item.quantity;

        itemsCount += item.quantity;


        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.style.cssText = `
            display:flex;
            gap:15px;
            margin-bottom:20px;
            padding-bottom:20px;
            border-bottom:1px solid #eee;
        `;


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
                style="
                    width:80px;
                    height:100px;
                    object-fit:cover;
                "
            >

            <div style="flex:1;">

                <h4 style="
                    font-size:14px;
                    margin-bottom:8px;
                ">
                    ${item.name}
                </h4>

                <p style="
                    font-size:13px;
                    margin-bottom:10px;
                ">
                    ${item.price} EGP
                </p>

                <div style="
                    display:flex;
                    align-items:center;
                    gap:10px;
                ">

                    <button
                        class="quantity-btn"
                        data-id="${item.id}"
                        data-action="decrease"
                    >
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        class="quantity-btn"
                        data-id="${item.id}"
                        data-action="increase"
                    >
                        +
                    </button>

                </div>

            </div>

            <button
                class="remove-cart"
                data-id="${item.id}"
                style="font-size:18px;"
            >
                ✕
            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    cartCount.textContent = itemsCount;

    cartTotal.textContent =
        `${total.toLocaleString()} EGP`;

}


/* =========================================
   CART QUANTITY
========================================= */

document.addEventListener("click", function (event) {

    const button =
        event.target.closest(".quantity-btn");

    if (!button) return;


    const productId =
        Number(button.dataset.id);

    const action =
        button.dataset.action;


    const item =
        cart.find(product => product.id === productId);

    if (!item) return;


    if (action === "increase") {

        item.quantity += 1;

    }


    if (action === "decrease") {

        item.quantity -= 1;

        if (item.quantity <= 0) {

            cart =
                cart.filter(
                    product => product.id !== productId
                );

        }

    }


    saveCart();

    updateCart();

});


/* =========================================
   REMOVE FROM CART
========================================= */

document.addEventListener("click", function (event) {

    const button =
        event.target.closest(".remove-cart");

    if (!button) return;


    const productId =
        Number(button.dataset.id);


    cart =
        cart.filter(
            product => product.id !== productId
        );


    saveCart();

    updateCart();

});


/* =========================================
   OPEN CART
========================================= */

function openCart() {

    cartSidebar.classList.add("active");

    overlay.classList.add("active");

}


/* =========================================
   CLOSE CART
========================================= */

function closeCartSidebar() {

    cartSidebar.classList.remove("active");

    overlay.classList.remove("active");

}


cartBtn.addEventListener(
    "click",
    openCart
);


closeCart.addEventListener(
    "click",
    closeCartSidebar
);


overlay.addEventListener(
    "click",
    closeCartSidebar
);


/* =========================================
   MOBILE MENU
========================================= */

menuBtn.addEventListener("click", function () {

    mobileMenu.classList.toggle("active");

});


document.querySelectorAll(
    ".mobile-menu a"
).forEach(link => {

    link.addEventListener(
        "click",
        () => mobileMenu.classList.remove("active")
    );

});


/* =========================================
   LANGUAGE SWITCHER
========================================= */

let currentLanguage = "en";


languageBtn.addEventListener(
    "click",
    changeLanguage
);


function changeLanguage() {

    currentLanguage =
        currentLanguage === "en"
            ? "ar"
            : "en";


    document
        .querySelectorAll("[data-en]")
        .forEach(element => {

            element.textContent =
                element.dataset[currentLanguage];

        });


    if (currentLanguage === "ar") {

        document.body.classList.add("rtl");

        document.documentElement.lang = "ar";

        document.documentElement.dir = "rtl";

        languageBtn.textContent = "EN";

    } else {

        document.body.classList.remove("rtl");

        document.documentElement.lang = "en";

        document.documentElement.dir = "ltr";

        languageBtn.textContent = "AR";

    }

}


/* =========================================
   PRODUCT FILTER
========================================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );


            this.classList.add("active");


            const filter =
                this.dataset.filter;


            if (filter === "all") {

                displayProducts(
                    products,
                    newProductsGrid
                );

                return;

            }


            const filteredProducts =
                products.filter(
                    product =>
                        product.category === filter
                );


            displayProducts(
                filteredProducts,
                newProductsGrid
            );

        }
    );

});


/* =========================================
   WISHLIST / FAVORITES
========================================= */

let wishlist = JSON.parse(
    localStorage.getItem("noirWishlist")
) || [];


/* =========================
   SAVE WISHLIST
========================= */

function saveWishlist() {

    localStorage.setItem(
        "noirWishlist",
        JSON.stringify(wishlist)
    );

}


/* =========================
   UPDATE HEARTS
========================= */

function updateWishlistButtons() {

    document
        .querySelectorAll(".wishlist-product")
        .forEach(button => {

            const productId =
                Number(button.dataset.id);

            if (wishlist.includes(productId)) {

                button.textContent = "♥";

                button.classList.add("active");

            } else {

                button.textContent = "♡";

                button.classList.remove("active");

            }

        });

}


/* =========================
   ADD / REMOVE FAVORITE
========================= */

document.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(
                ".wishlist-product"
            );

        if (!button) return;


        const productId =
            Number(button.dataset.id);


        if (wishlist.includes(productId)) {

            // Remove
            wishlist =
                wishlist.filter(
                    id => id !== productId
                );

        } else {

            // Add
            wishlist.push(productId);

        }


        saveWishlist();

        updateWishlistButtons();

    }
);


/* =========================
   FAVORITES BUTTON
========================= */

const wishlistBtn =
    document.getElementById("wishlistBtn");


wishlistBtn.addEventListener(
    "click",
    function () {

        showWishlist();

    }
);


/* =========================
   SHOW WISHLIST
========================= */

function showWishlist() {

    if (wishlist.length === 0) {

        alert(
            "Your wishlist is empty."
        );

        return;

    }


    const favoriteProducts =
        products.filter(product =>
            wishlist.includes(product.id)
        );


    let message =
        "❤️ Your Favorites:\n\n";


    favoriteProducts.forEach(product => {

        message +=
            `${product.name} - ${product.price} EGP\n`;

    });


    alert(message);

}


/* =========================
   INITIALIZE WISHLIST
========================= */

updateWishlistButtons();

document.addEventListener("click", function (event) {

    const button =
        event.target.closest(".wishlist-product");

    if (!button) return;


    button.classList.toggle("active");


    if (button.classList.contains("active")) {

        button.textContent = "♥";

    } else {

        button.textContent = "♡";

    }

});


/* =========================================
   QUICK VIEW
========================================= */

document.addEventListener("click", function (event) {

    const button =
        event.target.closest(".quick-view");

    if (!button) return;


    const productId =
        Number(button.dataset.id);


    const product =
        products.find(
            item => item.id === productId
        );


    if (!product) return;


    alert(
        `${product.name}\n\nPrice: ${product.price} EGP`
    );

});


/* =========================================
   NEWSLETTER
========================================= */

newsletterForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const email =
            document.getElementById(
                "emailInput"
            ).value;


        if (!email) return;


        alert(
            `Thank you for subscribing!\n${email}`
        );


        newsletterForm.reset();

    }
);


/* =========================================
   CHECKOUT
========================================= */

document.addEventListener("click", function (event) {

    if (
        event.target.classList.contains(
            "checkout-btn"
        )
    ) {

        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;
        }


        alert(
            "Checkout page coming soon."
        );

    }

});


/* =========================================
   INITIALIZE
========================================= */

updateCart();
/* =========================================
   SEARCH
========================================= */

const searchBtn = document.getElementById("searchBtn");


// Create search box
const searchBox = document.createElement("div");

searchBox.className = "search-box";

searchBox.innerHTML = `
    <div class="search-container">

        <input
            type="text"
            id="searchInput"
            placeholder="Search products..."
            autocomplete="off"
        >

        <button id="closeSearch">
            ✕
        </button>

    </div>

    <div
        class="search-results"
        id="searchResults"
    ></div>
`;

document.body.appendChild(searchBox);


// Open search
searchBtn.addEventListener("click", function () {

    searchBox.classList.add("active");

    document.getElementById("searchInput").focus();

});


// Close search
document.addEventListener("click", function (event) {

    if (
        event.target.id === "closeSearch"
    ) {

        searchBox.classList.remove("active");

    }

});


// Search products
const searchInput =
    document.getElementById("searchInput");

const searchResults =
    document.getElementById("searchResults");


searchInput.addEventListener(
    "input",
    function () {

        const searchValue =
            this.value
                .toLowerCase()
                .trim();


        if (!searchValue) {

            searchResults.innerHTML = "";

            return;

        }


        const results =
            products.filter(product =>

                product.name
                    .toLowerCase()
                    .includes(searchValue)

                ||

                product.category
                    .toLowerCase()
                    .includes(searchValue)

            );


        if (results.length === 0) {

            searchResults.innerHTML = `
                <p class="no-results">
                    No products found.
                </p>
            `;

            return;

        }


        searchResults.innerHTML = "";


        results.forEach(product => {

            const result =
                document.createElement("div");

            result.className = "search-result";


            result.innerHTML = `

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div>

                    <h4>
                        ${product.name}
                    </h4>

                    <p>
                        ${product.price} EGP
                    </p>

                </div>

            `;


            result.addEventListener(
                "click",
                function () {

                    searchBox.classList.remove("active");

                    document
                        .getElementById("shop")
                        .scrollIntoView({
                            behavior: "smooth"
                        });

                }
            );


            searchResults.appendChild(result);

        });

    }
);