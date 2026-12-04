// Data awal produk Toko Pupuk Ali
const dataProdukAwal = [
    {
        id: 1,
        nama: "Pupuk Urea Subsidi & Non-Subsidi",
        gambar: "images/produk/urea.jpg",
        gambarAlt: "Foto representatif pupuk urea",
        kategori: "Pupuk Anorganik",
        deskripsi: "Kandungan Nitrogen tinggi (46%) untuk mempercepat pertumbuhan daun dan batang.",
        harga: 135000,
        satuan: "karung"
    },
    {
        id: 2,
        nama: "NPK Mutiara 16-16-16 (50kg)",
        gambar: "images/produk/npk.jpg",
        gambarAlt: "Foto representatif pupuk NPK",
        kategori: "Pupuk Majemuk",
        deskripsi: "Nutrisi seimbang Nitrogen, Fosfat, dan Kalium untuk masa pertumbuhan hingga berbuah.",
        harga: 780000,
        satuan: "karung"
    },
    {
        id: 3,
        nama: "Pupuk Kompos Granul Super",
        gambar: "images/produk/kompos.jpg",
        gambarAlt: "Foto representatif pupuk kompos",
        kategori: "Pupuk Organik",
        deskripsi: "Memperbaiki struktur tanah yang keras dan mengembalikan kesuburan alami lahan.",
        harga: 45000,
        satuan: "karung"
    },
    {
        id: 4,
        nama: "Pupuk Organik Cair (POC) Buah",
        gambar: "images/produk/poc-buah.jpg",
        gambarAlt: "Foto representatif pupuk organik cair",
        kategori: "Pupuk Cair",
        deskripsi: "Merangsang pembungaan dan mencegah kerontokan buah pada tanaman hortikultura.",
        harga: 65000,
        satuan: "botol"
    },
    {
        id: 5,
        nama: "Pupuk ZA Granul (50kg)",
        gambar: "images/produk/za.jpg",
        gambarAlt: "Foto representatif pupuk ZA",
        kategori: "Pupuk Anorganik",
        deskripsi: "Menyediakan nitrogen dan sulfur untuk membantu pertumbuhan tanaman.",
        harga: 190000,
        satuan: "karung"
    },
    {
        id: 6,
        nama: "Pupuk SP-36 (50kg)",
        gambar: "images/produk/sp36.jpg",
        gambarAlt: "Foto representatif pupuk SP-36",
        kategori: "Pupuk Fosfat",
        deskripsi: "Sumber fosfor untuk mendukung perkembangan akar dan pertumbuhan tanaman.",
        harga: 320000,
        satuan: "karung"
    },
    {
        id: 7,
        nama: "Pupuk KCl (50kg)",
        gambar: "images/produk/kcl.jpg",
        gambarAlt: "Foto representatif pupuk KCl",
        kategori: "Pupuk Kalium",
        deskripsi: "Menyediakan kalium untuk membantu tanaman menghadapi kondisi lingkungan yang beragam.",
        harga: 650000,
        satuan: "karung"
    },
    {
        id: 8,
        nama: "Kapur Dolomit (50kg)",
        gambar: "images/produk/dolomit.jpg",
        gambarAlt: "Foto representatif kapur dolomit",
        kategori: "Pembenah Tanah",
        deskripsi: "Membantu memperbaiki kondisi tanah dan menambah unsur kalsium serta magnesium.",
        harga: 60000,
        satuan: "karung"
    },
    {
        id: 9,
        nama: "Pupuk Organik Cair Daun (1L)",
        gambar: "images/produk/poc-daun.jpg",
        gambarAlt: "Foto representatif pupuk cair untuk daun",
        kategori: "Pupuk Cair",
        deskripsi: "Nutrisi cair untuk membantu perawatan dan pertumbuhan tanaman.",
        harga: 55000,
        satuan: "botol"
    },
    {
        id: 10,
        nama: "Pupuk NPK 15-15-15 (50kg)",
        gambar: "images/produk/npk-15.jpg",
        gambarAlt: "Foto representatif pupuk NPK 15-15-15",
        kategori: "Pupuk Majemuk",
        deskripsi: "Kombinasi nitrogen, fosfor, dan kalium untuk pemupukan berimbang.",
        harga: 760000,
        satuan: "karung"
    }
];

const KUNCI_STORAGE = "produk_toko_pupuk_ali";
const KUNCI_VERSI_PRODUK = "produk_toko_pupuk_ali_versi";
const VERSI_DATA_PRODUK = "3";
const KUNCI_KERANJANG = "keranjang_toko_pupuk_ali";

// Menyimpan produk awal atau menambahkan produk seed yang belum ada di localStorage.
function inisialisasiProduk() {
    const dataTersimpan = localStorage.getItem(KUNCI_STORAGE);
    if (!dataTersimpan) {
        localStorage.setItem(KUNCI_STORAGE, JSON.stringify(dataProdukAwal));
        localStorage.setItem(KUNCI_VERSI_PRODUK, VERSI_DATA_PRODUK);
        return;
    }

    if (localStorage.getItem(KUNCI_VERSI_PRODUK) === VERSI_DATA_PRODUK) return;

    const daftarProduk = JSON.parse(dataTersimpan);
    const produkDefaultById = new Map(dataProdukAwal.map(produk => [produk.id, produk]));
    const idTersimpan = new Set(daftarProduk.map(produk => produk.id));
    let dataBerubah = false;
    const produkTersimpan = daftarProduk.map(produk => {
        const { labelGambar, warnaBg, ...produkBersih } = produk;
        const produkDefault = produkDefaultById.get(produk.id);
        if (produkDefault && !produkBersih.gambar) {
            produkBersih.gambar = produkDefault.gambar;
            produkBersih.gambarAlt = produkDefault.gambarAlt;
        }
        if (labelGambar || warnaBg || (produkDefault && !produk.gambar)) {
            dataBerubah = true;
        }
        return produkBersih;
    });
    const produkTambahan = dataProdukAwal.filter(produk => !idTersimpan.has(produk.id));

    if (dataBerubah || produkTambahan.length > 0) {
        localStorage.setItem(KUNCI_STORAGE, JSON.stringify([...produkTersimpan, ...produkTambahan]));
    }
    localStorage.setItem(KUNCI_VERSI_PRODUK, VERSI_DATA_PRODUK);
}

// Mengambil seluruh data produk yang tersimpan.
function ambilSemuaProduk() {
    const data = localStorage.getItem(KUNCI_STORAGE);
    return data ? JSON.parse(data) : [];
}

// Menambahkan produk baru, menyimpannya, lalu memperbarui katalog.
function tambahProdukBaru(produkBaru) {
    const daftarProduk = ambilSemuaProduk();
    produkBaru.id = Date.now(); // Membuat ID unik otomatis
    daftarProduk.push(produkBaru);
    localStorage.setItem(KUNCI_STORAGE, JSON.stringify(daftarProduk));
    tampilkanProdukKeHTML();
}

// Menghapus produk berdasarkan ID dan memperbarui katalog.
function hapusProduk(idProduk) {
    let daftarProduk = ambilSemuaProduk();
    daftarProduk = daftarProduk.filter(item => item.id !== idProduk);
    localStorage.setItem(KUNCI_STORAGE, JSON.stringify(daftarProduk));
    tampilkanProdukKeHTML();
}

// Membaca data keranjang dari localStorage dan memastikan formatnya berupa array.
function ambilIsiKeranjang() {
    const data = localStorage.getItem(KUNCI_KERANJANG);
    if (!data) return [];

    const keranjang = JSON.parse(data);
    if (!Array.isArray(keranjang)) {
        throw new Error("Data keranjang tidak valid.");
    }
    return keranjang;
}

// Menyimpan isi keranjang dan menyegarkan badge jumlah barang.
function simpanIsiKeranjang(keranjang) {
    localStorage.setItem(KUNCI_KERANJANG, JSON.stringify(keranjang));
    perbaruiBadgeKeranjang();
}

// Memperbarui angka badge dan label aksesibel pada tombol keranjang.
function perbaruiBadgeKeranjang() {
    const badge = document.getElementById("cart-count");
    if (!badge) return;

    const jumlahBarang = ambilIsiKeranjang().reduce((total, item) => total + item.jumlah, 0);
    badge.textContent = jumlahBarang;
    badge.hidden = jumlahBarang === 0;

    const tombolKeranjang = document.querySelector(".cart-btn");
    if (tombolKeranjang) {
        tombolKeranjang.setAttribute(
            "aria-label",
            jumlahBarang > 0 ? `Keranjang belanja, ${jumlahBarang} barang` : "Keranjang belanja"
        );
    }
}

// Mengubah angka menjadi format mata uang Rupiah.
function formatRupiah(nilai) {
    return "Rp " + Number(nilai).toLocaleString("id-ID");
}

// Mengamankan teks sebelum digunakan sebagai konten HTML.
function escapeHTML(nilai) {
    return String(nilai).replace(/[&<>"']/g, karakter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[karakter]);
}

// Menambahkan produk ke keranjang atau menaikkan jumlahnya.
function tambahKeKeranjang(idProduk) {
    const produk = ambilSemuaProduk().find(item => Number(item.id) === Number(idProduk));
    if (!produk) {
        console.error("Produk tidak ditemukan untuk ditambahkan ke keranjang:", idProduk);
        return;
    }

    const keranjang = ambilIsiKeranjang();
    const barang = keranjang.find(item => Number(item.id) === Number(idProduk));
    if (barang) {
        barang.jumlah += 1;
    } else {
        keranjang.push({ id: Number(idProduk), jumlah: 1 });
    }

    simpanIsiKeranjang(keranjang);
}

// Membuka tampilan keranjang dan menampilkan pesan jika fragmennya gagal dimuat.
function bukaKeranjang(event) {
    if (event) event.preventDefault();
    tampilkanKeranjang().catch(error => {
        console.error("Gagal memuat halaman keranjang:", error);
        alert("Gagal memuat halaman keranjang. Pastikan membuka web lewat server lokal.");
    });
}

// Memuat fragmen halaman keranjang dan menampilkan isinya di area utama.
async function tampilkanKeranjang() {
    const kontenUtama = document.getElementById("konten-utama");
    if (!kontenUtama) {
        throw new Error("Area konten utama tidak ditemukan.");
    }

    const response = await fetch("halamanKeranjang.html");
    if (!response.ok) {
        throw new Error("File halamanKeranjang.html tidak dapat dimuat.");
    }

    kontenUtama.innerHTML = await response.text();
    renderIsiKeranjang();
    window.scrollTo(0, 0);
}

// Merender daftar produk, ringkasan harga, dan keadaan kosong pada keranjang.
function renderIsiKeranjang() {
    const halamanKeranjang = document.querySelector(".cart-page");
    if (!halamanKeranjang) return;

    const semuaProduk = ambilSemuaProduk();
    const produkById = new Map(semuaProduk.map(produk => [Number(produk.id), produk]));
    const barangKeranjang = ambilIsiKeranjang()
        .map(barang => ({ ...barang, produk: produkById.get(Number(barang.id)) }))
        .filter(barang => barang.produk);
    const subtotal = barangKeranjang.reduce(
        (total, barang) => total + Number(barang.produk.harga) * barang.jumlah,
        0
    );

    const wadahBarang = halamanKeranjang.querySelector("[data-cart-items]");
    const wadahRingkasan = halamanKeranjang.querySelector("[data-cart-summary-items]");
    const templateBarang = halamanKeranjang.querySelector("[data-cart-item-template]");
    const templateRingkasan = halamanKeranjang.querySelector("[data-cart-summary-template]");
    const templateKosong = halamanKeranjang.querySelector("[data-cart-empty-template]");
    if (!wadahBarang || !wadahRingkasan ||
        !(templateBarang instanceof HTMLTemplateElement) ||
        !(templateRingkasan instanceof HTMLTemplateElement) ||
        !(templateKosong instanceof HTMLTemplateElement)) {
        throw new Error("Struktur halamanKeranjang.html tidak lengkap.");
    }

    wadahBarang.innerHTML = "";
    wadahRingkasan.innerHTML = "";

    if (barangKeranjang.length === 0) {
        wadahBarang.appendChild(document.importNode(templateKosong.content, true));
        const kosong = document.createElement("p");
        kosong.className = "cart-summary-empty";
        kosong.textContent = "Belum ada produk yang dipilih.";
        wadahRingkasan.appendChild(kosong);
    }

    barangKeranjang.forEach(barang => {
        const id = Number(barang.id);
        const jumlah = Number(barang.jumlah);
        const nama = barang.produk.nama;
        const templateItem = document.importNode(templateBarang.content, true);
        const elemenItem = templateItem.querySelector(".cart-item");
        const gambarProduk = elemenItem.querySelector(".cart-product-image");
        gambarProduk.src = barang.produk.gambar;
        gambarProduk.alt = barang.produk.gambarAlt || barang.produk.nama;
        elemenItem.querySelector(".cart-item-details h2").textContent = nama;
        elemenItem.querySelector(".cart-unit-price").textContent =
            `${formatRupiah(barang.produk.harga)} / ${barang.produk.satuan}`;
        elemenItem.querySelector(".cart-quantity").setAttribute("aria-label", `Jumlah ${nama}`);
        elemenItem.querySelector("output").textContent = jumlah;
        elemenItem.querySelector(".cart-item-total strong").textContent =
            formatRupiah(Number(barang.produk.harga) * jumlah);
        elemenItem.querySelector(".cart-quantity-minus").setAttribute("aria-label", `Kurangi jumlah ${nama}`);
        elemenItem.querySelector(".cart-quantity-plus").setAttribute("aria-label", `Tambah jumlah ${nama}`);
        elemenItem.querySelector(".cart-quantity-minus").addEventListener("click", () => ubahJumlahKeranjang(id, -1));
        elemenItem.querySelector(".cart-quantity-plus").addEventListener("click", () => ubahJumlahKeranjang(id, 1));
        elemenItem.querySelector(".cart-remove-button").addEventListener("click", () => hapusDariKeranjang(id));
        wadahBarang.appendChild(templateItem);

        const templateBarisRingkasan = document.importNode(templateRingkasan.content, true);
        templateBarisRingkasan.querySelector(".cart-summary-line span").textContent = `${nama} × ${jumlah}`;
        templateBarisRingkasan.querySelector(".cart-summary-line strong").textContent =
            formatRupiah(Number(barang.produk.harga) * jumlah);
        wadahRingkasan.appendChild(templateBarisRingkasan);
    });

    halamanKeranjang.querySelector("[data-cart-subtotal]").textContent = formatRupiah(subtotal);
    halamanKeranjang.querySelector("[data-cart-total]").textContent = formatRupiah(subtotal);
    halamanKeranjang.querySelector(".cart-checkout-button").disabled = barangKeranjang.length === 0;

    perbaruiBadgeKeranjang();
}

// Mengubah jumlah produk di keranjang; jumlah nol akan menghapus produk tersebut.
function ubahJumlahKeranjang(idProduk, perubahan) {
    const keranjang = ambilIsiKeranjang();
    const barang = keranjang.find(item => Number(item.id) === Number(idProduk));
    if (!barang) return;

    barang.jumlah += perubahan;
    const keranjangTerbaru = keranjang.filter(item => item.jumlah > 0);
    simpanIsiKeranjang(keranjangTerbaru);
    renderIsiKeranjang();
}

// Menghapus satu produk dari keranjang berdasarkan ID.
function hapusDariKeranjang(idProduk) {
    const keranjang = ambilIsiKeranjang()
        .filter(item => Number(item.id) !== Number(idProduk));
    simpanIsiKeranjang(keranjang);
    renderIsiKeranjang();
}

// Menandai checkout sebagai berhasil, menampilkan konfirmasi, lalu mengosongkan keranjang.
function checkoutKeranjang() {
    const produkById = new Map(ambilSemuaProduk().map(produk => [Number(produk.id), produk]));
    const barangKeranjang = ambilIsiKeranjang()
        .map(barang => ({ ...barang, produk: produkById.get(Number(barang.id)) }))
        .filter(barang => barang.produk);

    if (barangKeranjang.length === 0) return;

    const subtotal = barangKeranjang.reduce(
        (total, barang) => total + Number(barang.produk.harga) * barang.jumlah,
        0
    );
    const kontenUtama = document.getElementById("konten-utama");
    const templateBerhasil = document.querySelector("[data-checkout-success-template]");
    if (!kontenUtama || !(templateBerhasil instanceof HTMLTemplateElement)) {
        throw new Error("Tampilan konfirmasi pembelian tidak ditemukan.");
    }

    const tampilanBerhasil = document.importNode(templateBerhasil.content, true);
    const daftarRincian = tampilanBerhasil.querySelector("[data-checkout-items]");
    barangKeranjang.forEach(barang => {
        const baris = document.createElement("p");
        baris.className = "checkout-success-item";
        baris.textContent = `${barang.produk.nama} × ${barang.jumlah} ${barang.produk.satuan}`;
        daftarRincian.appendChild(baris);
    });
    tampilanBerhasil.querySelector("[data-checkout-total]").textContent = formatRupiah(subtotal);

    simpanIsiKeranjang([]);
    kontenUtama.innerHTML = "";
    kontenUtama.appendChild(tampilanBerhasil);
    window.scrollTo(0, 0);
}

// Menampilkan produk dari localStorage ke katalog yang tersedia.
function tampilkanProdukKeHTML() {
    const wadahProduk = document.querySelector(".daftar-produk");
    if (!wadahProduk)
        return;

    // Bersihkan isi lama
    const daftarProduk = ambilSemuaProduk();
    wadahProduk.innerHTML = "";

    const produkUntukDitampilkan = wadahProduk.closest("#produk")
        ? daftarProduk.slice(0, 4)
        : daftarProduk;

    produkUntukDitampilkan.forEach(produk => {
        // Format angka harga ke Rupiah (contoh: 135000 -> 135.000)
        const hargaFormat = produk.harga.toLocaleString("id-ID");

        const kartuHTML = `
            <div class="kartu-produk">
                <div class="gambar-produk">
                    <img src="${escapeHTML(produk.gambar)}"
                        alt="${escapeHTML(produk.gambarAlt || produk.nama)}" loading="lazy">
                </div>
                <div class="info-produk">
                    <span class="kategori">${produk.kategori}</span>
                    <h3>${produk.nama}</h3>
                    <p class="deskripsi">${produk.deskripsi}</p>
                    <div class="harga">Rp ${hargaFormat} <small>/ ${produk.satuan}</small></div>
                    <a href="#" class="btn-beli"
                        onclick="tambahKeKeranjang(${Number(produk.id)}); return false;">Tambah ke Keranjang</a>
                </div>
            </div>
        `;
        wadahProduk.innerHTML += kartuHTML;
    });
}

// Menambahkan produk ke keranjang dari tombol beli pada kartu produk.
function pesanProduk(idProduk) {
    tambahKeKeranjang(idProduk);
}

// Menyiapkan produk, katalog, dan badge setelah dokumen selesai dimuat.
document.addEventListener("DOMContentLoaded", () => {
    inisialisasiProduk();
    tampilkanProdukKeHTML();
    perbaruiBadgeKeranjang();
});
