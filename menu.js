const productsGrid = document.querySelector(".products-grid");

console.log(productsGrid);

function showProducts() {
  productsGrid.innerHTML = "<h2>Coffee</h2>";
}
const categories = document.querySelectorAll(".category-card");
categories.forEach(function(category) {
category.addEventListener("click", function() {
    productsGrid.style.display = "grid";
productDetails.style.display = "none";
cartContainer.style.display = "none";
console.log("You clicked a category");
console.log(category.id);
if (category.id === "hot") {
    console.log("I am inside the IF");
productsGrid.innerHTML = `
<div class="product-card" data-description="Rich and strong espresso coffee.">
    <img src="images/espresso.png" alt="Espresso">
        <h2>Espresso</h2>
        <p>45 EGP</p>
    </div>

<div class="product-card" data-description="Smooth coffee with steamed milk and creamy foam.">
    <img src="images/cappuccino.png" alt="Cappuccino">
        <h2>Cappuccino</h2>
        <p>55 EGP</p>
    </div>
`;
}else if (category.id === "cold") {
    productsGrid.innerHTML = `
        <div class="product-card" data-description="Chilled espresso mixed with fresh milk and ice.">
        <img src="images/iced-latte.png" alt="Iced Latte">
            <h2>Iced Latte</h2>
            <p>55 EGP</p>
        </div>

        <div class="product-card" data-description="A chilled blended coffee drink topped with creamy foam.">
        <img src="images/frappe.png" alt="Frappe">
            <h2>Frappe</h2>
            <p>65 EGP</p>
        </div>

       <div class="product-card" data-description="A refreshing mix of fresh lemon and mint.">
        <img src="images/lemon-mint.png" alt="Lemon Mint">
            <h2>Lemon Mint</h2>
            <p>40 EGP</p>
        </div>
    `;
    
}else if (category.id === "sweet") {
    productsGrid.innerHTML = `
       <div class="product-card" data-description="Delicious crepe filled with rich Nutella chocolate.">
        <img src="images/nutella-kreppe.png" alt="Nutella Kreppe">
            <h2>Nutella Kreppe</h2>
            <p>100 EGP</p>
        </div>

        <div class="product-card" data-description="Soft cinnamon roll topped with sweet creamy icing.">
        <img src="images/cinnabon.png" alt="Cinnabon">
            <h2>Cinnabon</h2>
            <p>150 EGP</p>
        </div>

       <div class="product-card" data-description="Fresh soft donut with a delicious sweet topping.">
        <img src="images/donut.png" alt="Donut">
            <h2>Donut</h2>
            <p>120 EGP</p>
        </div>

      <div class="product-card" data-description="A soft and moist cake with a rich flavor.">
        <img src="images/cake.png" alt="Cake">
            <h2>Cake</h2>
            <p>80 EGP</p>
        </div>

        <div class="product-card" data-description="Freshly baked cookies with a crunchy outside and soft center.">
        <img src="images/cookies.png" alt="Cookies">
            <h2>Cookies</h2>
            <p>90 EGP</p>
        </div>
    `;
}else if (category.id === "savory") {
    productsGrid.innerHTML = `
        <div class="product-card" data-description="Fresh mini croissant filled with melted cheese.">
        <img src="images/mini-cheese-croissant.png" alt="Mini Cheese Croissant">
            <h2>Mini Cheese Croissant</h2>
            <p>45 EGP</p>
        </div>

        <div class="product-card" data-description="Mini pizza topped with cheese and fresh ingredients.">
        <img src="images/mini-pizza.png" alt="Mini Pizza">
            <h2>Mini Pizza</h2>
            <p>35 EGP</p>
        </div>

        <div class="product-card" data-description="Delicious mini pies filled with a savory mixture.">
        <img src="images/mini-savory-pies.png" alt="Mini savory-pies">
            <h2>Mini Savory Pies</h2>
            <p>40 EGP</p>
        </div>
    `;
}
});
});

const productDetails = document.getElementById("product-details");

const detailImage = document.getElementById("detail-image");
const detailName = document.getElementById("detail-name");
const detailPrice = document.getElementById("detail-price");
const detailDescription = document.getElementById("detail-description");
productsGrid.addEventListener("click", function(event) {

    const product = event.target.closest(".product-card");

    if (product) {
        detailImage.src = product.querySelector("img").src;
        detailName.textContent = product.querySelector("h2").textContent;
        detailPrice.textContent = product.querySelector("p").textContent;
        detailDescription.textContent = "Freshly brewed coffee with a rich taste.";

        productsGrid.style.display = "none";
        productDetails.style.display = "block";
    }
});

document.getElementById("back-to-menu").addEventListener("click", function() {
    productDetails.style.display = "none";
    productsGrid.style.display = "grid";
});
let cart = [];
const addToCart = document.getElementById("add-to-cart");

addToCart.addEventListener("click", function() {

    cart.push({
        name: detailName.textContent,
        price: parseFloat(detailPrice.textContent),
        image: detailImage.src,
        quantity: 1
    });
    showCart();

    console.log(cart);
});
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartContainer = document.getElementById("cart-container");

function showCart() {
    productsGrid.style.display = "none";
productDetails.style.display = "none";
cartContainer.style.display = "block";
    cartItems.innerHTML = "";
    let total = 0;

cart.forEach(function(item, index) {
    cartItems.innerHTML += `
<p>
    ${item.name} - ${item.price} EGP
    <button onclick="changeQuantity(${index}, -1)">-</button>
    ${item.quantity}
    <button onclick="changeQuantity(${index}, 1)">+</button>
    <button onclick="removeFromCart(${index})">Remove</button>
</p>
    `;

    total += item.price * item.quantity;
});

    cartTotal.textContent = total;
    cartContainer.style.display = "block";
}
const viewCart = document.getElementById("view-cart");

viewCart.addEventListener("click", function() {

    productsGrid.style.display = "none";
    productDetails.style.display = "none";
    cartContainer.style.display = "block";

});
const continueShopping = document.getElementById("continue-shopping");

continueShopping.addEventListener("click", function() {

    cartContainer.style.display = "none";
    productDetails.style.display = "none";
    productsGrid.style.display = "grid";

});
function removeFromCart(index) {

    cart.splice(index, 1);

    showCart();

}
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity < 1) {
        cart[index].quantity = 1;
    }

    showCart();
}
const clearCart = document.getElementById("clear-cart");

clearCart.addEventListener("click", function() {

    cart = [];

    showCart();

});