document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    // Đăng nhập mẫu: username là 'admin', password là '123'
    if (username === 'admin' && password === '123') {
        message.textContent = 'Đăng nhập thành công!';
        message.style.color = 'green';
    } else {
        message.textContent = 'Sai tài khoản hoặc mật khẩu!';
        message.style.color = 'red';
    }
});