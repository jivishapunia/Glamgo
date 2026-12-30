let searchForm = document.querySelector('.search-form');
let loginForm = document.querySelector('#login-panel');
document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    loginForm.classList.remove('active');
};
document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
};
window.onscroll = () => {
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
};
let discount = 0;
const totalAmount = document.querySelector('#totalAmount');
const couponDiscount = document.querySelector('#couponDiscount');
const couponInput = document.querySelector('#coupon');
const couponMessage = document.querySelector('#couponMessage');
// Calculate Total
function updateTotal() {
    let total = 2098 - 300 - discount + 50;

    totalAmount.textContent = `₹${total}`;
}
// Copy Coupon Code
document.querySelector('#copyCoupon').onclick = () => {
    couponInput.value = 'GLAM10';
    couponMessage.style.color = 'green';
    couponMessage.textContent = 'Coupon code copied to the box!';
};
// Apply Coupon
document.querySelector('#applyCoupon').onclick = () => {
    let code = couponInput.value.trim().toUpperCase();
    if (code === 'GLAM10') {
        discount = 100;
        couponMessage.style.color = 'green';
        couponMessage.textContent = 'Coupon applied successfully! ₹100 OFF.';
    } else {
        discount = 0;
        couponMessage.style.color = 'red';
        couponMessage.textContent = 'Invalid coupon code.';

    }
    couponDiscount.textContent = discount > 0 ? `−₹${discount}` : '₹0';
    updateTotal();
};
// Place Order
document.querySelector('#placeOrder').onclick = () => {
    let name = document.querySelector('#name').value.trim();
    let mobile = document.querySelector('#mobile').value.trim();
    let address = document.querySelector('#address').value.trim();
    let city = document.querySelector('#city').value.trim();
    let pincode = document.querySelector('#pincode').value.trim();
    let payment = document.querySelector('input[name="payment"]:checked');
    let terms = document.querySelector('#terms').checked;
    let message = document.querySelector('#orderMessage');
    if (!name || !mobile || !address || !city || !pincode) {
        message.style.color = 'red';
        message.textContent = 'Please fill in your complete delivery address.';
        return;
    }
    if (!/^[0-9]{10}$/.test(mobile)) {
        message.style.color = 'red';
        message.textContent = 'Please enter a valid 10-digit mobile number.';
        return;
    }
    if (!/^[0-9]{6}$/.test(pincode)) {
        message.style.color = 'red';
        message.textContent = 'Please enter a valid 6-digit pincode.';
        return;
    }
    if (!payment) {
        message.style.color = 'red';
        message.textContent = 'Please select a payment method.';
        return;
    }
    if (!terms) {
        message.style.color = 'red';
        message.textContent = 'Please accept Terms & Conditions.';
        return;
    }
    message.style.color = 'green';
    message.textContent =
        `Order placed successfully! Total: ${totalAmount.textContent}. Payment: ${payment.value}.`;
};