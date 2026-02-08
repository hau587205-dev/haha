function checkPassword() {
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let error = document.getElementById("error");

    if (password !== confirmPassword) {
        error.innerText = "Mật khẩu không khớp!";
        return false; // chặn submit
    }

    alert("Đăng ký thành công!");
    return true; // cho submit
}
