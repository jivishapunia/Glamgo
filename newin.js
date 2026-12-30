
// SEARCH & LOGIN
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
// WISHLIST & CART DATA
let wishlist = JSON.parse(localStorage.getItem('glamgoWishlist')) || [];
let cart = JSON.parse(localStorage.getItem('glamgoCart')) || [];
// CREATE PANELS
const shopPanel = document.createElement('div');
shopPanel.id = 'shop-panel';
shopPanel.style.cssText = `
    display:none;
    position:fixed;
    top:80px;
    right:20px;
    width:350px;
    max-width:90%;
    max-height:75vh;
    overflow-y:auto;
    background:white;
    padding:20px;
    border-radius:12px;
    box-shadow:0 4px 20px rgba(0,0,0,0.2);
    z-index:9999;
    color:#252129;`;
document.body.appendChild(shopPanel);
// PANEL STYLING
const style = document.createElement('style');
style.textContent = `
#shop-panel h2 {
    color:#D63384;
    margin-bottom:15px;
}
.shop-item {
    display:flex;
    align-items:center;
    gap:12px;
    padding:12px 0;
    border-bottom:1px solid #eee;
}
.shop-item img {
    width:65px;
    height:65px;
    object-fit:cover;
    border-radius:8px;
}
.shop-item-info {
    flex:1;
}
.shop-item-info p {
    margin:4px 0;
}
.shop-item button {
    cursor:pointer;
    border:1px solid #D63384;
    background:white;
    color:#D63384;
    padding:4px 9px;
    border-radius:5px;
}
.shop-close {
    float:right;
    cursor:pointer;
    color:#D63384;
    font-size:22px;
}
.shop-total {
    font-weight:bold;
    margin-top:15px;
}`;
document.head.appendChild(style);
// SAVE DATA
function saveData() {
    localStorage.setItem('glamgoWishlist', JSON.stringify(wishlist));
    localStorage.setItem('glamgoCart', JSON.stringify(cart));
}
// GET PRODUCT DETAILS
function getProduct(product) {
    return {
        name: product.querySelector('h3').textContent,
        price: Number(
            product.querySelector('.price').textContent
                .replace(/[₹,]/g, '')
                .trim()
                .split(' ')[0]
        ),
        image: product.querySelector('img').getAttribute('src')
    };
}
// UPDATE PANEL
function renderPanel(type) {
    let items = type === 'cart' ? cart : wishlist;
    shopPanel.innerHTML = `
        <span class="shop-close" id="shop-close">×</span>
        <h2>${type === 'cart' ? 'My Cart' : 'My Wishlist'}</h2>
        <div id="shop-items"></div>`;
    const container = shopPanel.querySelector('#shop-items');
    if (items.length === 0) {
        container.innerHTML = '<p>No items added yet!</p>';
    }
    items.forEach((item, index) => {
        let div = document.createElement('div');
        div.className = 'shop-item';
        div.innerHTML = `
            <img src="${item.image}" alt="">
            <div class="shop-item-info">
                <strong>${item.name}</strong>
                <p>₹${item.price}</p>
                ${
                    type === 'cart'
                    ? `<button data-action="minus" data-index="${index}">−</button>
                       ${item.quantity}
                       <button data-action="plus" data-index="${index}">+</button>`
                    : ''
                }
                <button data-action="remove" data-index="${index}">Remove</button>
            </div>
        `;
        container.appendChild(div);
    });
    if (type === 'cart') {
        let total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

        let totalDiv = document.createElement('p');
        totalDiv.className = 'shop-total';
        totalDiv.textContent = `Total: ₹${total}`;
        container.appendChild(totalDiv);
    }
    document.querySelector('#shop-close').onclick = () => {
        shopPanel.style.display = 'none';
    };
    shopPanel.querySelectorAll('button[data-action]').forEach(button => {
        button.onclick = () => {
            let index = Number(button.dataset.index);
            let action = button.dataset.action;

            if (action === 'remove') {
                items.splice(index, 1);
            } else if (action === 'plus') {
                cart[index].quantity++;
            } else if (action === 'minus') {
                cart[index].quantity--;
                if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
            }
            saveData();
            renderPanel(type);
            updateHearts();
        };
    });
}
// UPDATE HEART BUTTONS
function updateHearts() {
    document.querySelectorAll('.product').forEach(product => {
        let name = getProduct(product).name;
        let heart = product.querySelector('.heart');

        if (heart) {
            heart.textContent = wishlist.some(item => item.name === name)
                ? '♥' : '♡';
        }
    });
}
// PRODUCT HEART CLICK
document.querySelectorAll('.product .heart').forEach(heart => {
    heart.onclick = () => {
        let product = heart.closest('.product');
        let item = getProduct(product);
        let index = wishlist.findIndex(p => p.name === item.name);
        if (index === -1) {
            wishlist.push(item);
        } else {
            wishlist.splice(index, 1);
        }
        saveData();
        updateHearts();
    };
});
// ADD TO CART
document.querySelectorAll('.product .btn').forEach(button => {
    button.onclick = (event) => {
        event.preventDefault();
        let product = button.closest('.product');
        let item = getProduct(product);
        let existing = cart.find(p => p.name === item.name);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        saveData();
        button.textContent = 'Added ✓';
        setTimeout(() => {
            button.textContent = 'Add to Cart';
        }, 1000);
    };
});
// HEADER WISHLIST ICON
document.querySelector('#wishlist-btn').onclick = () => {
    renderPanel('wishlist');
    shopPanel.style.display = 'block';
};
// HEADER CART ICON
document.querySelector('#cart-btn').onclick = () => {
    renderPanel('cart');
    shopPanel.style.display = 'block';
};
// INITIALIZE HEARTS
updateHearts();
