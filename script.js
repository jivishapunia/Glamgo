let loginForm = document.querySelector('#login-panel');
document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
};
window.onscroll = () => {
    loginForm.classList.remove('active');
};