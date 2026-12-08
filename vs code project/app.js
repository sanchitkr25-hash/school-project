// ===================================
// 1. CART SYSTEM
// ===================================

let cart = [];

// Selecting HTML elements
const cartLink = document.getElementById("cartLink");
const cartWindow = document.getElementById("cartWindow");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");


// Open cart
cartLink.addEventListener("click", function(e) {
    e.preventDefault();
    cartWindow.classList.toggle("show");
});


// Close cart
closeCart.addEventListener("click", function() {
    cartWindow.classList.remove("show");
});


// ===================================
// 2. ADD PRODUCTS TO CART
// ===================================

document.querySelectorAll(".buyButton").forEach(button => {

    button.addEventListener("click", function() {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        let existing = cart.find(item => item.name === name);

        if (existing) {

            existing.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        updateCart();

    });

});


// ===================================
// 3. UPDATE CART
// ===================================

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        // Create cart item
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("cartItem");

        const productName = document.createElement("strong");
        productName.textContent = item.name;

        const productPrice = document.createElement("p");
        productPrice.textContent =
            `$${item.price} x ${item.quantity}`;

        const subtotal = document.createElement("p");
        subtotal.textContent = `Subtotal: $${itemTotal}`;

        // Remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.classList.add("removeBtn");

        removeButton.addEventListener("click", function() {
            removeItem(index);
        });

        itemDiv.appendChild(productName);
        itemDiv.appendChild(productPrice);
        itemDiv.appendChild(subtotal);
        itemDiv.appendChild(removeButton);

        cartItems.appendChild(itemDiv);

    });

    // Update total and cart count
    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;

}


// ===================================
// 4. REMOVE PRODUCTS
// ===================================

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// ===================================
// 5. BUY NOW / CHECKOUT
// ===================================

const buyNow = document.getElementById("buyNow");

buyNow.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");
        return;

    }

    // Ask for delivery address
    let address = prompt("Enter your delivery address:");

    // Stop if cancelled or empty
    if (address === null || address.trim() === "") {

        alert("Please enter a valid delivery address.");
        return;

    }

    // Calculate order total
    let total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    // Order confirmation
    alert(
        "ORDER CONFIRMED!\n\n" +
        "Delivery Address: " + address.trim() + "\n\n" +
        "Total Amount: $" + total.toFixed(2) + "\n\n" +
        "Payment Method: Cash on Delivery\n\n" +
        "Thank you for shopping with NITROGEN!"
    );

    // Empty cart after confirmation
    cart = [];

    updateCart();

    cartWindow.classList.remove("show");

});


// ===================================
// 6. SLIDER SYSTEM
// ===================================

const wrapper = document.querySelector(".sliderWrapper");
const slides = document.querySelectorAll(".sliderItem");

const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

const dotsContainer = document.querySelector(".sliderDots");

let currentIndex = 0;


// Create navigation dots
slides.forEach((slide, index) => {

    const dot = document.createElement("span");

    dot.classList.add("dot");

    dot.addEventListener("click", function() {

        currentIndex = index;

        updateSlider();

        restartAutoSlide();

    });

    dotsContainer.appendChild(dot);

});

const dots = document.querySelectorAll(".dot");


// Update slider position
function updateSlider() {

wrapper.style.transform =
    `translateX(-${currentIndex * 100}vw)`;

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentIndex
        );

    });

}


// Next slide
function nextSlide() {

    currentIndex++;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    updateSlider();

}


// Previous slide
function previousSlide() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }

    updateSlider();

}


// Arrow button events
next.addEventListener("click", function() {

    nextSlide();

    restartAutoSlide();

});

prev.addEventListener("click", function() {

    previousSlide();

    restartAutoSlide();

});


// ===================================
// 7. AUTOMATIC SLIDING
// ===================================

let autoSlide;

function startAutoSlide() {

    autoSlide = setInterval(function() {

        nextSlide();

    }, 5000);

}

function restartAutoSlide() {

    clearInterval(autoSlide);

    startAutoSlide();

}


// Start slider
updateSlider();
startAutoSlide();


// ===================================
// 8. NAVIGATION MENU & FOOTER LINK JUMPING
// ===================================

function jumpToSlide(targetId) {
    let target = document.getElementById(targetId);
    if (target) {
        let slide = target.closest(".sliderItem");
        currentIndex = Array.from(slides).indexOf(slide);
        updateSlider();
        restartAutoSlide();
        
        // Smooth scroll back to top of the slider
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

// Top Navbar Links
document.querySelectorAll(".navBottom a").forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        let targetId = this.getAttribute("href").substring(1);
        jumpToSlide(targetId);

    });

});

// Footer Product Links
document.querySelectorAll(".footerLink").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        let targetId = this.getAttribute("data-target");
        jumpToSlide(targetId);
    });
});