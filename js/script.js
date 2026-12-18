// ==========================================
// script.js
// JavaScript untuk website portofolio
// ==========================================

// fungsi untuk cek login
function cekLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // cek username dan password
    if (username == "muhfirzah" && password == "12345678") {
        // simpan status sudah login
        sessionStorage.setItem("sudahLogin", "ya");

        // pindah ke halaman portofolio
        window.location.href = "home.html";
    } else {
        alert("Username atau password salah!");
    }

    // biar halaman tidak reload
    return false;
}

// fungsi untuk logout
function logout() {
    sessionStorage.removeItem("sudahLogin");
    window.location.href = "index.html";
}

// tampilkan tahun sekarang di footer
const tahun = document.getElementById("tahun");

if (tahun) {
    tahun.innerHTML = new Date().getFullYear();
}
