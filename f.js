// Select HTML elements

const addButtons = document.querySelectorAll(".add-btn");
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const clearButton = document.getElementById("clear-cart");

// Create an empty cart array

let cart = [];


// Add books to cart

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let bookName = button.dataset.name;

        let bookPrice = Number(button.dataset.price);

        // Check if book already exists in cart

        let existingBook = cart.find(function(book) {
            return book.name === bookName;
        });

        if (existingBook) {

            // Increase quantity

            existingBook.quantity++;

        } else {

            // Add new book

            let book = {
                id: Date.now() + Math.random(),
                name: bookName,
                price: bookPrice,
                quantity: 1
            };

            cart.push(book);

        }

        updateCart();

    });

});


// Update cart function

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
        "<li>Your cart is empty! Add some lovely books ♡</li>";

    }

    // Display cart books

    cart.forEach(function(book) {

        let li = document.createElement("li");

        li.innerHTML = `
            <span>
                ${book.name} - ₹${book.price}
                <br>
                Quantity: ${book.quantity}
                <br>
                Subtotal: ₹${book.price * book.quantity}
            </span>

            <button class="remove-btn"
            onclick="removeBook(${book.id})">
            Remove
            </button>
        `;

        cartItems.appendChild(li);

        // Calculate total price

        total = total + (book.price * book.quantity);

    });

    totalElement.textContent = total;

}


// Remove book function

function removeBook(id) {

    cart = cart.filter(function(book) {
        return book.id !== id;
    });

    updateCart();

}


// Clear cart function

clearButton.addEventListener("click", function() {

    cart = [];

    updateCart();

});