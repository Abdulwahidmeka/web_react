// Wait until page loads
document.addEventListener("DOMContentLoaded", ready);

function ready() {

    // Remove item
    for (let i = 0; i < (document.getElementsByClassName("btn-danger")).length; i++) {
        (document.getElementsByClassName("btn-danger"))[i].addEventListener("click", removeCartItem);
    }

    // Quantity change
    const quantityInputs = document.getElementsByClassName("cart-quantity-input");
    for (let i = 0; i < quantityInputs.length; i++) {
        quantityInputs[i].addEventListener("change", quantityChanged);
    }

    // Add to cart
    const addToCartButtons = document.getElementsByClassName("shop-item-button");
    for (let i = 0; i < addToCartButtons.length; i++) {
        addToCartButtons[i].addEventListener("click", addToCartClicked);
    }

    // Purchase button
    document.getElementsByClassName("btn-purchase")[0]
        .addEventListener("click", purchaseClicked);
}

// Purchase
function purchaseClicked() {
    alert("Thank you for your purchase!");
    const cartItems = document.getElementsByClassName("cart-items")[0];
    cartItems.innerHTML = "";
    updateCartTotal();
}

// Remove item
function removeCartItem(event) {
    const buttonClicked = event.target;
    buttonClicked.parentElement.parentElement.remove();
    updateCartTotal();
}

// Quantity change
function quantityChanged(event) {
    const input = event.target;
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1;
    }
    updateCartTotal();
}

// Add to cart
function addToCartClicked(event) {
    const button = event.target;
    const shopItem = button.parentElement.parentElement;

    const title = shopItem.getElementsByClassName("shop-item-title")[0].innerText;
    const price = shopItem.getElementsByClassName("shop-item-price")[0].innerText;
    const imageSrc = shopItem.getElementsByClassName("shop-item-image")[0].src;

    addItemToCart(title, price, imageSrc);
    updateCartTotal();
}

// Create cart item
function addItemToCart(title, price, imageSrc) {
    const cartItems = document.getElementsByClassName("cart-items")[0];

    // Prevent duplicate items
    const cartItemNames = cartItems.getElementsByClassName("cart-item-title");
    for (let i = 0; i < cartItemNames.length; i++) {
        if (cartItemNames[i].innerText === title) {
            alert("Item already added!");
            return;
        }
    }

    const cartRow = document.createElement("div");
    cartRow.classList.add("cart-row");

    const cartRowContents = `
        <div class="cart-item cart-column">
            <img class="cart-item-image" src="${imageSrc}" width="50" height="50">
            <span class="cart-item-title">${title}</span>
        </div>

        <span class="cart-price cart-column">${price}</span>

        <div class="cart-quantity cart-column">
            <input class="cart-quantity-input" type="number" value="1">
            <button class="btn btn-danger" type="button">REMOVE</button>
        </div>
    `;

    cartRow.innerHTML = cartRowContents;
    cartItems.append(cartRow);

    cartRow.getElementsByClassName("btn-danger")[0]
        .addEventListener("click", removeCartItem);

    cartRow.getElementsByClassName("cart-quantity-input")[0]
        .addEventListener("change", quantityChanged);
}

// Update total
function updateCartTotal() {
    const cartItemContainer = document.getElementsByClassName("cart-items")[0];
    const cartRows = cartItemContainer.getElementsByClassName("cart-row");

    let total = 0;

    for (let i = 0; i < cartRows.length; i++) {
        const cartRow = cartRows[i];

        const priceElement = cartRow.getElementsByClassName("cart-price")[0];
        const quantityElement = cartRow.getElementsByClassName("cart-quantity-input")[0];

        const price = parseFloat(priceElement.innerText.replace("$", ""));
        const quantity = quantityElement.value;

        total += price * quantity;
    }

    total = Math.round(total * 100) / 100;

    document.getElementsByClassName("cart-total-price")[0].innerText = "$" + total;
}