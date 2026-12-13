

// DATA PRODUK

const products = [

    { id: 1, name: "Trail Running Shoes", price: 450000 },
    { id: 2, name: "Trekking Shoes", price: 550000 },
    { id: 3, name: "Crampon Shoes", price: 650000 },

    { id: 4, name: "Hydropack", price: 180000 },
    { id: 5, name: "Carrier Outdoor", price: 350000 },
    { id: 6, name: "Daypack", price: 220000 },

    { id: 7, name: "Gorpcore Jacket", price: 400000 },
    { id: 8, name: "Puffer Jacket", price: 500000 },
    { id: 9, name: "Windbreaker Jacket", price: 380000 },

    { id: 10, name: "Dome Camping", price: 850000 },
    { id: 11, name: "Tunnel Tent", price: 1200000 },
    { id: 12, name: "A-Frame Tent", price: 750000 }

];



// DATA KERANJANG


let cart = [];



// FORMAT RUPIAH


function formatRupiah(number) {

    return new Intl.NumberFormat('id-ID', {

        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0

    }).format(number);

}



// FILTER KATEGORI


let filterTimeout;

function filterGallery(category) {

    const items = document.querySelectorAll('.gallery-item');

    const buttons = document.querySelectorAll('.filter-btn');


    // MENGUBAH WARNA TOMBOL AKTIF

    buttons.forEach(button => {

        const isActive = button.dataset.filter === category;

        button.classList.toggle('is-active', isActive);

        button.setAttribute(
            'aria-pressed',
            String(isActive)
        );

    });


    // MEMBATALKAN ANIMASI SEBELUMNYA

    clearTimeout(filterTimeout);


    // MENYEMBUNYIKAN PRODUK LAMA

    items.forEach(item => {

        item.classList.add('hide');

    });


    // MENAMPILKAN PRODUK SESUAI KATEGORI

    filterTimeout = setTimeout(() => {

        items.forEach(item => {

            const isMatch =
                category === 'all' ||
                item.dataset.category === category;

            item.hidden = !isMatch;

        });


        // ANIMASI PRODUK BARU

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                items.forEach(item => {

                    if (!item.hidden) {

                        item.classList.remove('hide');

                    }

                });

            });

        });

    }, 300);

}



// TAMBAH PRODUK KE KERANJANG


function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;


    // CEK PRODUK YANG SUDAH ADA

    const existingProduct = cart.find(item => item.id === id);


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            ...product,
            quantity: 1

        });

    }


    renderCart();

}



// TAMPILKAN KERANJANG

function renderCart() {

    const cartItems = document.getElementById('cart-items');

    const cartTotal = document.getElementById('cart-total');

    const cartCount = document.getElementById('cart-count');


    if (!cartItems || !cartTotal || !cartCount) return;


    cartItems.innerHTML = '';


    let total = 0;

    let totalItems = 0;


    // JIKA KERANJANG KOSONG

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <p class="text-gray-500">

                Keranjang masih kosong.

            </p>

        `;

    }


    // MENAMPILKAN PRODUK

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;


        total += subtotal;

        totalItems += item.quantity;


        cartItems.innerHTML += `

            <div class="flex flex-wrap justify-between items-center gap-4 border-b border-gray-300 pb-4">

                <div>

                    <h3 class="font-semibold text-[#1B4332]">

                        ${item.name}

                    </h3>

                    <p class="text-gray-600 text-sm">

                        ${formatRupiah(item.price)}

                    </p>

                </div>


                <div class="flex items-center gap-3">

                    <button

                        onclick="changeQuantity(${index}, -1)"

                        class="bg-gray-200 px-3 py-1 rounded"

                        aria-label="Kurangi ${item.name}">

                        -

                    </button>


                    <span>

                        ${item.quantity}

                    </span>


                    <button

                        onclick="changeQuantity(${index}, 1)"

                        class="bg-gray-200 px-3 py-1 rounded"

                        aria-label="Tambah ${item.name}">

                        +

                    </button>


                    <button

                        onclick="removeItem(${index})"

                        class="text-red-600 font-semibold ml-2">

                        Hapus

                    </button>

                </div>


                <span class="font-semibold">

                    ${formatRupiah(subtotal)}

                </span>

            </div>

        `;

    });


    // UPDATE TOTAL HARGA DAN JUMLAH PRODUK

    cartTotal.textContent = formatRupiah(total);

    cartCount.textContent = totalItems;

}



// UBAH JUMLAH PRODUK

function changeQuantity(index, amount) {

    if (!cart[index]) return;


    cart[index].quantity += amount;


    // HAPUS JIKA JUMLAH PRODUK 0

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    renderCart();

}


// HAPUS PRODUK


function removeItem(index) {

    if (!cart[index]) return;


    cart.splice(index, 1);


    renderCart();

}


// CHECKOUT WHATSAPP


function checkout() {

    // CEK KERANJANG KOSONG

    if (cart.length === 0) {

        alert('Keranjang masih kosong!');

        return;

    }


    let message = "Halo GALLANT STORE, saya ingin memesan:\n\n";

    let total = 0;


    // MEMBUAT DETAIL PESANAN

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;


        message += `${item.name} x${item.quantity} = ${formatRupiah(subtotal)}\n`;

    });


    // TOTAL PEMBELIAN

    message += `\nTotal: ${formatRupiah(total)}`;


    // NOMOR WHATSAPP

    const phone = "6285726362281";


    // MEMBUKA WHATSAPP

    const whatsappURL =

        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;


    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

}


// NAVBAR MOBILE


const menuToggle = document.getElementById('menu-toggle');

const navbarMenu = document.getElementById('navbar-menu');


if (menuToggle && navbarMenu) {


    // MEMBUKA DAN MENUTUP MENU

    menuToggle.addEventListener('click', () => {

        navbarMenu.classList.toggle('hidden');


        const isExpanded = !navbarMenu.classList.contains('hidden');


        menuToggle.setAttribute(

            'aria-expanded',

            String(isExpanded)

        );

    });


    // MENUTUP MENU SETELAH LINK DIPILIH

    navbarMenu.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            if (window.innerWidth < 768) {

                navbarMenu.classList.add('hidden');

                menuToggle.setAttribute(
                    'aria-expanded',
                    'false'
                );

            }

        });

    });

}



// EVENT TOMBOL KATEGORI


document.querySelectorAll('.filter-btn').forEach(button => {

    button.addEventListener('click', () => {

        filterGallery(button.dataset.filter);

    });

});


// INISIALISASI WEBSITE

// MENAMPILKAN KERANJANG AWAL

renderCart();

