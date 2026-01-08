let total = 0;
let cartItems = document.getElementById("cartItems");
let totalAmount = document.getElementById("total");

function addToCart(item, price) {
    let li = document.createElement("li");
    li.textContent = `${item} - ₹${price}`;
    cartItems.appendChild(li);

    total += price;
    totalAmount.textContent = total;
}

function placeOrder() {
    if (total === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully! 🍽️");
        cartItems.innerHTML = "";
        total = 0;
        totalAmount.textContent = total;
    }
}
