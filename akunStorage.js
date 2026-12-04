const KUNCI_AKUN = "akun_toko_pupuk_ali";
const KUNCI_SESI = "user_aktif_toko_pupuk_ali";

// Mengambil semua daftar akun yang tersimpan di localStorage
function ambilSemuaAkun() {
    const data = localStorage.getItem(KUNCI_AKUN);
    return data ? JSON.parse(data) : [];
}

// 1. Fungsi Register (Mendaftarkan Akun Baru)
function prosesRegister(event) {
    event.preventDefault();

    const nama = document.getElementById("reg-nama").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const whatsapp = document.getElementById("reg-wa").value.trim();
    const password = document.getElementById("reg-password").value;
    const konfirmasi = document.getElementById("reg-konfirmasi").value;

    // Validasi kecocokan kata sandi
    if (password !== konfirmasi) {
        alert("Konfirmasi kata sandi tidak cocok!");
        return;
    }

    const daftarAkun = ambilSemuaAkun();

    // Cek apakah email atau nomor WA sudah pernah didaftarkan
    const sudahAda = daftarAkun.some(akun => akun.email === email || akun.whatsapp === whatsapp);
    if (sudahAda) {
        alert("Email atau Nomor WhatsApp sudah terdaftar. Silakan langsung masuk.");
        return;
    }

    // Buat objek akun baru
    const akunBaru = {
        id: Date.now(),
        nama: nama,
        email: email,
        whatsapp: whatsapp,
        password: password
    };

    // Simpan ke localStorage
    daftarAkun.push(akunBaru);
    localStorage.setItem(KUNCI_AKUN, JSON.stringify(daftarAkun));
    alert("Pendaftaran berhasil! Silakan masuk menggunakan akun baru Anda.");
    
    // Kembali ke halaman login
    window.location.href = "index.html"; 
}

// 2. Fungsi Login (Mencocokkan Input dengan Data di localStorage)
function prosesLogin(event) {
    event.preventDefault();

    const inputIdentitas = document.getElementById("email").value.trim();
    const inputPassword = document.getElementById("password").value;

    const daftarAkun = ambilSemuaAkun();

    // Cari akun berdasarkan email atau nomor WhatsApp beserta password-nya
    const akunCocok = daftarAkun.find(
        akun => (akun.email === inputIdentitas || akun.whatsapp === inputIdentitas) && akun.password === inputPassword
    );

    if (akunCocok) {
        // Simpan status login pengguna ke localStorage
        localStorage.setItem(KUNCI_SESI, JSON.stringify(akunCocok));
        alert("Selamat datang kembali, " + akunCocok.nama + "!");
        window.location.href = "index.html";
    } else {
        alert("Email atau Kata Sandi salah! Pastikan Anda sudah mendaftar.");
    }
}
