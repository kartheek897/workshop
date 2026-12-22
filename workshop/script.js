
// NEXORA E-COMMERCE JAVASCRIPT

let cart = [];
let cartCount = 0;

// ADD PRODUCT TO CART
function addToCart(name, price) {

    let existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    alert(name + " added to your cart!");
}

// UPDATE CART
function updateCart() {

    cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    document.getElementById("cartCount").innerText = cartCount;
    document.getElementById("cartItems").innerText = cartCount;

    displayCart();
}

// DISPLAY CART ITEMS
function displayCart() {

    let cartSection = document.getElementById("cartDetails");

    if (!cartSection) return;

    cartSection.innerHTML = "";

    cart.forEach((item, index) => {

        cartSection.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeProduct(${index})">Remove</button>
            </div>
        `;

    });

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    let totalElement = document.getElementById("cartTotal");

    if (totalElement) {
        totalElement.innerText = "₹" + total;
    }
}

// CHANGE PRODUCT QUANTITY
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE PRODUCT
function removeProduct(index) {

    cart.splice(index, 1);
    updateCart();
}

// SEARCH PRODUCTS
function searchProducts() {

    let search = document
        .getElementById("search")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(product => {

        let name = product
            .querySelector("h3")
            .innerText.toLowerCase();

        product.style.display =
            name.includes(search) ? "block" : "none";

    });
}

// CHECKOUT
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with NEXORA!");

    cart = [];
    updateCart();
}
