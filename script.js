// 1. Wait for the page to load
document.addEventListener('DOMContentLoaded', () => {
    
    const buttons = document.querySelectorAll('.select-btn');

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Get the name of the print from the <h3> tag above the button
            const printName = e.target.parentElement.querySelector('h3').innerText;
            
            // Highlight the selection
            alert(`Excellent choice! You have selected the ${printName}. Ready to tailor your Empire fit?`);
            
            // Logic to change button text
            e.target.innerText = "Selected ✓";
            e.target.style.backgroundColor = "#D4AF37"; // Change to Gold
        });
    });

});


document.querySelectorAll('.select-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const cartIcon = document.getElementById('cart-icon');
        const productImage = e.target.parentElement.querySelector('img');

        // 1. Create the 'Flying' clone
        const flyingImg = productImage.cloneNode();
        flyingImg.classList.add('flying-item');
        document.body.appendChild(flyingImg);

        // 2. Get coordinates
        const btnRect = productImage.getBoundingClientRect();
        const cartRect = cartIcon.getBoundingClientRect();

        // 3. Set initial position (at the product)
        flyingImg.style.left = `${btnRect.left}px`;
        flyingImg.style.top = `${btnRect.top}px`;

        // 4. Trigger the flight (using a tiny timeout so the browser notices the change)
        setTimeout(() => {
            flyingImg.style.left = `${cartRect.left}px`;
            flyingImg.style.top = `${cartRect.top}px`;
            flyingImg.style.width = '20px';
            flyingImg.style.height = '20px';
            flyingImg.style.opacity = '0';
        }, 10);

        // 5. Clean up and bounce the cart
        setTimeout(() => {
            flyingImg.remove();
            cartIcon.classList.add('cart-bounce-active');
            setTimeout(() => cartIcon.classList.remove('cart-bounce-active'), 400);
        }, 800);
    });
});

// 1. Slider Logic
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}
setInterval(nextSlide, 5000); // Change image every 5 seconds

// 2. Cart Logic
let cart = [];
const cartCount = document.getElementById('cart-count');

document.querySelectorAll('.select-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const printName = e.target.parentElement.querySelector('h3').innerText;
        cart.push(printName);
        cartCount.innerText = cart.length;
        
        // Visual feedback
        e.target.innerText = "Added to Cart";
        e.target.style.backgroundColor = "#D4AF37";
    });

    // Function to update the cart display
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = ''; // Clear the list first

    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item-row');
        
        itemElement.innerHTML = `
            <span>${item}</span>
            <button class="remove-item" onclick="removeItem(${index})">&times;</button>
        `;
        
        cartItemsContainer.appendChild(itemElement);
    });

    // Update the counter
    document.getElementById('cart-count').innerText = cart.length;
}

// Function to actually remove the item
function removeItem(index) {
    cart.splice(index, 1); // Removes 1 item at that specific position
    updateCartUI(); // Refresh the list
}
});
// logic for the Measurement section

const modal = document.getElementById('measurement-modal');
const checkoutBtn = document.getElementById('checkout-btn'); // From our cart
const closeBtn = document.querySelector('.close-modal');

// Open modal when checkout is clicked
checkoutBtn.addEventListener('click', () => {
    modal.style.display = 'block';
    modal.style.backgroundColor ='transparent';
});

// Close modal when 'X' is clicked
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal if user clicks outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Form Submission
document.getElementById('measurement-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Order Received! Willies Clothing Empire will contact you shortly for a final fitting confirmation.");
    modal.style.display = 'none';
});