let menu = [
    { 
        nama: "Ice Coffee",
        harga: 18000,
        kategori: "kopi"
    },
    {
        nama: "Cappucino",
        harga: 20000,
        kategori: "Kopi"
    },
    {
        nama: "Chicken Rice Bowl",
        harga: 30000,
        kategori: "Makanan"
    },
    {
        nama: "Chocolate Cake",
        harga: 15000,
        kategori: "Dessert"
    }
];

let keranjang = [];
function tampilMenu(kategori) {
    let daftar = document.getElementById("daftarMenu");

    daftar.innerHTML = "";

    for (let i = 0; i < menu.length; i++) {

        if (kategori == "Semua" ||
            menu[i].kategori == kategori) {

            daftar.innerHTML += `
                <div class="menu">
                    <h3>${menu[i].nama}</h3>
                    <p>Rp${menu[i].harga}</p>
                    <button onclick="tambahKeranjang(${i})">
                        Tambah
                    </button>
                </div>
            `;
        }
    }
}

tampilMenu("Semua");
function tambahKeranjang(index) {

    keranjang.push(menu[index]);

    tampilKeranjang();
}

function tampilKeranjang() {

    let isi = document.getElementById("isiKeranjang");
    let totalHarga = 0;

    isi.innerHTML = "";

    for (let i = 0; i < keranjang.length; i++) {

        isi.innerHTML += `
            <p>
                ${keranjang[i].nama}
                - Rp${keranjang[i].harga}
                <button onclick="hapusMenu(${i})">
                    Hapus
                </button>
            </p>
        `;

        totalHarga += keranjang[i].harga;
    }

    document.getElementById("total").innerHTML =
        "Total: Rp" + totalHarga;
}

function hapusMenu(index) {

    keranjang.splice(index, 1);

    tampilKeranjang();
}

function bukaCheckout() {

    if (keranjang.length == 0) {
        alert("Keranjang masih kosong!");
    } else {
        document.getElementById("checkout").style.display =
            "block";
    }
}

document.getElementById("formCheckout").onsubmit =
function(event) {

    event.preventDefault();

    let namaPembeli =
        document.getElementById("nama").value;

    let pembayaran =
        document.getElementById("pembayaran").value;

    let totalHarga = 0;
    let daftarPesanan = "";

    for (let i = 0; i < keranjang.length; i++) {

        daftarPesanan +=
            "<p>" + keranjang[i].nama + "</p>";

        totalHarga += keranjang[i].harga;
    }

    document.getElementById("isiStruk").innerHTML = `
        <p>Nama: ${namaPembeli}</p>
        ${daftarPesanan}
        <p>Pembayaran: ${pembayaran}</p>
        <h3>Total: Rp${totalHarga}</h3>
        <p>Terima kasih sudah memesan!</p>
    `;

    document.getElementById("struk").style.display ="block";

    document.getElementById("checkout").style.display ="none";

    keranjang = [];

    tampilKeranjang();
};

function kirimPesan() {

    let pertanyaan =
        document.getElementById("pertanyaan").value;

    let pesan =
        document.getElementById("pesanChat");

    if (pertanyaan == "") {
        alert("Tulis pertanyaan terlebih dahulu!");
        return;
    }

    pesan.innerHTML +=
        "<p><b>Kamu:</b> " + pertanyaan + "</p>";

    fetch("/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: pertanyaan
        })
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        pesan.innerHTML +=
            "<p><b>Bot:</b> " + data.reply + "</p>";
    })
    .catch(function() {
        pesan.innerHTML +=
            "<p>Chatbot sedang tidak tersedia.</p>";
    });

    document.getElementById("pertanyaan").value = "";
}

