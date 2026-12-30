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