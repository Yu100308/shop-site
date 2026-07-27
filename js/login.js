// 正しいパスワード
const PASSWORD = "27411558";

// ログイン処理
function login() {

    const input = document.getElementById("password").value;
    const ageCheck = document.getElementById("ageCheck");
    const error = document.getElementById("error");

    // 年齢確認
    if (!ageCheck.checked) {
        error.textContent = "18歳以上であることを確認してください。";
        return;
    }

    // パスワード確認
    if (input === PASSWORD) {

        sessionStorage.setItem("login", "true");
        location.href = "shop.html";

    } else {

        error.textContent = "パスワードが違います。";

    }

}

// Enterキーでもログイン
document.getElementById("password").addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        login();
    }

});

// パスワード表示・非表示切り替え
function togglePassword() {

    const password = document.getElementById("password");
    const eye = document.getElementById("eyeIcon");

    if (password.type === "password") {

        // パスワードを表示
        password.type = "text";
        eye.className = "fa-solid fa-eye";

    } else {

        // パスワードを非表示
        password.type = "password";
        eye.className = "fa-solid fa-eye-slash";

    }

}