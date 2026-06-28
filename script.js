// ============================================================
//  DATA PRODUK (25 PRODUK - 5 PER KATEGORI)
// ============================================================
const products = [
    // ===== LAMPU (5) =====
    {
        id: 1, name: 'Lampu Leo', category: 'lampu', price: 299000, priceFormatted: 'Rp 299k',
        icon: 'fa-lamp', image: 'img/1.jpg',
        desc: 'Lampu meja dengan bias warna pastel, mood booster.', featured: true
    },
    {
        id: 2, name: 'Lampu Gantung Moon', category: 'lampu', price: 399000, priceFormatted: 'Rp 399k',
        icon: 'fa-moon', image: 'img/2.jpg',
        desc: 'Lampu gantung bentuk bulan, vibe dreamy.', featured: false
    },
    {
        id: 9, name: 'Lampu Meja Minimalis', category: 'lampu', price: 179000, priceFormatted: 'Rp 179k',
        icon: 'fa-lightbulb', image: 'img/3.jpg',
        desc: 'Lampu meja desain minimalis dengan kaki kayu.', featured: false
    },
    {
        id: 10, name: 'Lampu Tidur Sakura', category: 'lampu', price: 259000, priceFormatted: 'Rp 259k',
        icon: 'fa-sun', image: 'img/4.jpg',
        desc: 'Lampu tidur dengan cahaya hangat seperti matahari terbenam.', featured: false
    },
    {
        id: 11, name: 'Lampu Dinding Hexagon', category: 'lampu', price: 349000, priceFormatted: 'Rp 349k',
        icon: 'fa-cube', image: 'img/5.jpg',
        desc: 'Lampu dinding berbentuk hexagon, cocok untuk ruang modern.', featured: false
    },

    // ===== POSTER (5) =====
    {
        id: 3, name: 'Poster Blok', category: 'poster', price: 149000, priceFormatted: 'Rp 149k',
        icon: 'fa-painting-roller', image: 'img/6.jpg',
        desc: 'Set poster abstrak 3 potong, warna pop.', featured: true
    },
    {
        id: 4, name: 'Poster City Pop', category: 'poster', price: 179000, priceFormatted: 'Rp 179k',
        icon: 'fa-city', image: 'img/7.jpg',
        desc: 'Poster pemandangan kota dengan sentuhan pop art.', featured: false
    },
    {
        id: 12, name: 'Poster Flora Tropis', category: 'poster', price: 129000, priceFormatted: 'Rp 129k',
        icon: 'fa-leaf', image: 'img/8.jpg',
        desc: 'Poster dengan ilustrasi flora tropis yang segar.', featured: false
    },
    {
        id: 13, name: 'Poster Vintage Music', category: 'poster', price: 159000, priceFormatted: 'Rp 159k',
        icon: 'fa-music', image: 'img/9.jpg',
        desc: 'Poster bergaya vintage dengan tema musik klasik.', featured: false
    },
    {
        id: 14, name: 'Poster Quote Motivasi', category: 'poster', price: 99000, priceFormatted: 'Rp 99k',
        icon: 'fa-quote-right', image: 'img/10.jpg',
        desc: 'Poster dengan quote motivasi dan desain minimalis.', featured: false
    },

    // ===== TANAMAN (5) =====
    {
        id: 5, name: 'Planter Mimo', category: 'tanaman', price: 199000, priceFormatted: 'Rp 199k',
        icon: 'fa-plant', image: 'img/11.jpg',
        desc: 'Pot tanaman geometris, cocok buat sudut instagramable.', featured: true
    },
    {
        id: 6, name: 'Vas Bunga Minimalis', category: 'tanaman', price: 159000, priceFormatted: 'Rp 159k',
        icon: 'fa-flower', image: 'img/12.jpg',
        desc: 'Vas keramik putih minimalis untuk bunga segar.', featured: false
    },
    {
        id: 15, name: 'Tanaman Hias Monstera', category: 'tanaman', price: 289000, priceFormatted: 'Rp 289k',
        icon: 'fa-seedling', image: 'img/13.jpg',
        desc: 'Tanaman Monstera dalam pot keramik cantik.', featured: false
    },
    {
        id: 16, name: 'Terrarium Kaca', category: 'tanaman', price: 219000, priceFormatted: 'Rp 219k',
        icon: 'fa-glass-whiskey', image: 'img/14.jpg',
        desc: 'Terrarium mini dalam wadah kaca dengan tanaman sukulen.', featured: false
    },
    {
        id: 17, name: 'Gantung Tanaman Macrame', category: 'tanaman', price: 189000, priceFormatted: 'Rp 189k',
        icon: 'fa-tree', image: 'img/15.jpg',
        desc: 'Tempat gantung tanaman dari anyaman macrame.', featured: false
    },

    // ===== JAM (5) =====
    {
        id: 7, name: 'Jam Dinding Pop', category: 'jam', price: 249000, priceFormatted: 'Rp 249k',
        icon: 'fa-clock', image: 'img/16.jpg',
        desc: 'Jam dinding warna-warni, bahan akrilik.', featured: true
    },
    {
        id: 18, name: 'Jam Meja Kayu', category: 'jam', price: 199000, priceFormatted: 'Rp 199k',
        icon: 'fa-hourglass-half', image: 'img/17.jpg',
        desc: 'Jam meja minimalis dengan bingkai kayu alami.', featured: false
    },
    {
        id: 19, name: 'Jam Dinding Retro', category: 'jam', price: 279000, priceFormatted: 'Rp 279k',
        icon: 'fa-clock', image: 'img/18.jpg',
        desc: 'Jam dinding bergaya retro dengan angka Romawi.', featured: false
    },
    {
        id: 20, name: 'Jam Meja Digital', category: 'jam', price: 159000, priceFormatted: 'Rp 159k',
        icon: 'fa-digital-tachograph', image: 'img/19.jpg',
        desc: 'Jam meja digital dengan tampilan LED modern.', featured: false
    },
    {
        id: 21, name: 'Jam Dinding Minimalis', category: 'jam', price: 189000, priceFormatted: 'Rp 189k',
        icon: 'fa-clock', image: 'img/20.jpg',
        desc: 'Jam dinding dengan desain minimalis dan warna monokrom.', featured: false
    },

    // ===== KARPET (5) =====
    {
        id: 8, name: 'Karpet Ziggy', category: 'karpet', price: 459000, priceFormatted: 'Rp 459k',
        icon: 'fa-rug', image: 'img/21.jpg',
        desc: 'Karpet bulu dengan motif garis-garis bold.', featured: true
    },
    {
        id: 22, name: 'Karpet Bulu Abu-abu', category: 'karpet', price: 529000, priceFormatted: 'Rp 529k',
        icon: 'fa-rug', image: 'img/22.jpg',
        desc: 'Karpet bulu premium dengan warna abu-abu elegan.', featured: false
    },
    {
        id: 23, name: 'Karpet Geometris', category: 'karpet', price: 399000, priceFormatted: 'Rp 399k',
        icon: 'fa-th', image: 'img/23.jpg',
        desc: 'Karpet dengan motif geometris berwarna-warni.', featured: false
    },
    {
        id: 24, name: 'Karpet Natural Bambu', category: 'karpet', price: 349000, priceFormatted: 'Rp 349k',
        icon: 'fa-leaf', image: 'img/24.jpg',
        desc: 'Karpet anyaman bambu alami, cocok untuk ruang tropis.', featured: false
    },
    {
        id: 25, name: 'Karpet Oval Pastel', category: 'karpet', price: 479000, priceFormatted: 'Rp 479k',
        icon: 'fa-circle', image: 'img/25.jpg',
        desc: 'Karpet oval dengan warna pastel yang lembut.', featured: false
    }
];

// ============================================================
//  CART
// ============================================================
let cart = [];

// ============================================================
//  FUNGSI UTAMA
// ============================================================

// ---- CEK LOGIN ----
function isUserLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// ---- GET 5 PRODUK UNGGULAN ----
function getFeaturedProducts() {
    const featured = [];
    const categories = ['lampu', 'poster', 'tanaman', 'jam', 'karpet'];
    categories.forEach(cat => {
        const product = products.find(p => p.category === cat && p.featured === true);
        if (product) featured.push(product);
        else {
            const fallback = products.find(p => p.category === cat);
            if (fallback) featured.push(fallback);
        }
    });
    return featured;
}

// ---- RENDER 5 PRODUK UNGGULAN ----
function renderFeaturedProducts() {
    const container = document.getElementById('featuredGrid');
    if (!container) return;
    const featuredProducts = getFeaturedProducts();
    const placeholderClasses = ['pink', 'mint', 'yellow', 'purple', 'pink'];
    container.innerHTML = featuredProducts.map((product, index) => `
        <div class="product-card" data-category="${product.category}" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div class="product-placeholder ${placeholderClasses[index % placeholderClasses.length]}" style="display:none;">
                <i class="fas ${product.icon}"></i>
            </div>
            <h3>${product.name}</h3>
            <div class="price">${product.priceFormatted}</div>
            <div class="desc">${product.desc}</div>
            <button class="btn-add" onclick="addToCart(${product.id})"><i class="fas fa-plus"></i> Tambah</button>
        </div>
    `).join('');
}

// ---- RENDER SEMUA PRODUK ----
function renderProducts(productsData, containerId = 'productGrid') {
    const container = document.getElementById(containerId);
    if (!container) return;
    const placeholderClasses = ['pink', 'mint', 'yellow', 'purple', 'pink', 'mint', 'yellow', 'purple', 'pink', 'mint'];
    container.innerHTML = productsData.map((product, index) => `
        <div class="product-card" data-category="${product.category}" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div class="product-placeholder ${placeholderClasses[index % placeholderClasses.length]}" style="display:none;">
                <i class="fas ${product.icon}"></i>
            </div>
            <h3>${product.name}</h3>
            <div class="price">${product.priceFormatted}</div>
            <div class="desc">${product.desc}</div>
            <button class="btn-add" onclick="addToCart(${product.id})"><i class="fas fa-plus"></i> Tambah</button>
        </div>
    `).join('');
}

// ---- GET PRODUCTS BY CATEGORY ----
function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
}

// ---- SETUP FILTER ----
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns.length) return;
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;
            renderProducts(getProductsByCategory(filter), 'productGrid');
        });
    });
}

// ---- TAMBAH KE KERANJANG ----
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, priceFormatted: product.priceFormatted, icon: product.icon, qty: 1 });
    }
    updateCartUI();
    showToast(`🛒 "${product.name}" ditambahkan ke keranjang!`);
}

// ---- HAPUS DARI KERANJANG ----
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// ---- UPDATE QUANTITY ----
function updateQty(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += change;
    if (item.qty <= 0) removeFromCart(productId);
    else updateCartUI();
}

// ---- HITUNG TOTAL ----
function getTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

// ---- UPDATE UI KERANJANG ----
function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'block' : 'none';
    }
    const itemsContainer = document.getElementById('cartItems');
    if (itemsContainer) {
        if (cart.length === 0) {
            itemsContainer.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Keranjang kamu masih kosong.<br>Yuk, belanja dekorasi!</p></div>`;
        } else {
            itemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-icon"><i class="fas ${item.icon}"></i></div>
                    <div class="cart-item-info"><h4>${item.name}</h4><p>${item.priceFormatted}</p></div>
                    <div class="cart-item-qty">
                        <button onclick="updateQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-times"></i></button>
                </div>
            `).join('');
        }
    }
    const totalElement = document.getElementById('cartTotal');
    if (totalElement) totalElement.textContent = `Rp ${getTotal().toLocaleString('id-ID')}`;
}

// ---- TOGGLE CART ----
function toggleCart() {
    const overlay = document.getElementById('cartOverlay');
    if (overlay) {
        overlay.classList.toggle('open');
        document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
    }
}
function closeCart() {
    const overlay = document.getElementById('cartOverlay');
    if (overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }
}

// ---- CHECKOUT ----
function checkout() {
    if (!isUserLoggedIn()) {
        showToast('⚠️ Silakan login terlebih dahulu untuk melanjutkan checkout!');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }
    if (cart.length === 0) {
        showToast('⚠️ Keranjang masih kosong!');
        return;
    }
    window.location.href = 'checkout.html';
}

// ---- PROSES PEMBAYARAN ----
function processPayment(event) {
    event.preventDefault();
    if (!isUserLoggedIn()) {
        showToast('⚠️ Silakan login terlebih dahulu!');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }
    const name = document.getElementById('fullName')?.value;
    const email = document.getElementById('email')?.value;
    const address = document.getElementById('address')?.value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked');
    if (!name || !email || !address) { showToast('⚠️ Harap isi semua data!'); return; }
    if (!paymentMethod) { showToast('⚠️ Pilih metode pembayaran!'); return; }
    showToast('⏳ Memproses pembayaran...');
    setTimeout(() => {
        const total = getTotal();
        alert(`✅ Pembayaran Berhasil! 🎉\n\nTerima kasih sudah berbelanja di Studio Leo Space!\n──────────────────────────\nNama: ${name}\nEmail: ${email}\nAlamat: ${address}\nMetode: ${paymentMethod.value}\nTotal: Rp ${total.toLocaleString('id-ID')}\n──────────────────────────\nPesanan akan segera diproses.\n#StudioLeoSpace #LeoFam`);
        cart = [];
        updateCartUI();
        closeCart();
        event.target.reset();
        if (window.location.pathname.includes('checkout')) window.location.href = 'index.html';
    }, 1500);
}

// ---- RENDER CHECKOUT SUMMARY ----
function renderCheckoutSummary() {
    const container = document.getElementById('checkoutSummary');
    if (!container) return;
    if (window.location.pathname.includes('checkout.html') && !isUserLoggedIn()) {
        container.innerHTML = `
            <div class="cart-empty" style="padding:30px 0;">
                <i class="fas fa-lock" style="font-size:3rem; color:var(--pink);"></i>
                <p style="font-size:1.1rem; margin-top:12px;">Silakan login terlebih dahulu</p>
                <p style="color:var(--text-light); font-size:0.95rem;">Untuk melanjutkan checkout, kamu harus masuk ke akun.</p>
                <a href="login.html" class="btn-primary" style="margin-top:16px; display:inline-flex;"><i class="fas fa-sign-in-alt"></i> Login Sekarang</a>
            </div>
        `;
        const checkoutForm = document.querySelector('.checkout-form form');
        if (checkoutForm) checkoutForm.style.display = 'none';
        return;
    }
    const checkoutForm = document.querySelector('.checkout-form form');
    if (checkoutForm) checkoutForm.style.display = 'block';
    if (cart.length === 0) {
        container.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Keranjang kosong. <a href="produk.html">Belanja sekarang</a></p></div>`;
        return;
    }
    container.innerHTML = `
        ${cart.map(item => `<div class="checkout-item"><span>${item.name} × ${item.qty}</span><span>Rp ${(item.price * item.qty).toLocaleString('id-ID')}</span></div>`).join('')}
        <div class="checkout-total"><span>Total</span><span>Rp ${getTotal().toLocaleString('id-ID')}</span></div>
    `;
    const totalInput = document.getElementById('totalHidden');
    if (totalInput) totalInput.value = getTotal();
}

// ---- VALIDASI CHECKOUT PAGE ----
function validateCheckoutPage() {
    if (window.location.pathname.includes('checkout.html')) {
        const isLoggedIn = isUserLoggedIn();
        const formContent = document.getElementById('checkoutFormContent');
        const loginMessage = document.getElementById('loginRequiredMessage');
        if (!isLoggedIn) {
            if (formContent) formContent.style.display = 'none';
            if (loginMessage) loginMessage.style.display = 'block';
            return false;
        } else {
            if (formContent) formContent.style.display = 'block';
            if (loginMessage) loginMessage.style.display = 'none';
            return true;
        }
    }
    return true;
}

// ---- SHOW TOAST ----
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    toast.classList.add('show');
    clearTimeout(toast.timeout);
    toast.timeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- NEWSLETTER ----
function subscribeNewsletter() {
    const input = document.getElementById('emailInput');
    if (input && input.value.trim() !== '') {
        showToast('📬 Terima kasih sudah bergabung #LeoFam!');
        input.value = '';
    } else if (input) showToast('📧 Masukkan email dulu ya!');
}

// ---- HANDLE LOGIN ----
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;
    if (!email || !password) { showToast('⚠️ Harap isi semua field!'); return; }
    showToast('⏳ Memproses login...');
    setTimeout(() => {
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');
        showToast('✅ Login berhasil! Selamat datang kembali, #LeoFam!');
        document.getElementById('loginForm').reset();
        checkLoginStatus();
        setTimeout(() => window.location.href = 'profil.html', 1500);
    }, 1500);
}

// ---- HANDLE REGISTER ----
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName')?.value;
    const email = document.getElementById('registerEmail')?.value;
    const phone = document.getElementById('registerPhone')?.value;
    const password = document.getElementById('registerPassword')?.value;
    const confirmPassword = document.getElementById('registerConfirmPassword')?.value;
    const agreeTerms = document.getElementById('agreeTerms')?.checked;
    if (!name || !email || !password || !confirmPassword) { showToast('⚠️ Harap isi semua field yang wajib!'); return; }
    if (password.length < 8) { showToast('⚠️ Password minimal 8 karakter!'); return; }
    if (password !== confirmPassword) { showToast('⚠️ Password tidak sama!'); return; }
    if (!agreeTerms) { showToast('⚠️ Harap setujui Syarat & Ketentuan!'); return; }
    showToast('⏳ Mendaftarkan akun...');
    setTimeout(() => {
        const userData = { name, email, phone: phone || '-', registeredAt: new Date().toISOString() };
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');
        showToast('✅ Pendaftaran berhasil! Selamat datang di #LeoFam!');
        document.getElementById('registerForm').reset();
        checkLoginStatus();
        setTimeout(() => window.location.href = 'profil.html', 1500);
    }, 1500);
}

// ---- SWITCH AUTH TAB ----
function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.toggle('active', f.id === tab + 'Form'));
    const title = document.getElementById('authTitle');
    const subtitle = document.getElementById('authSubtitle');
    const footer = document.getElementById('authFooter');
    if (tab === 'login') {
        title.textContent = 'Masuk ke Akun';
        subtitle.textContent = 'Selamat datang kembali, #LeoFam!';
        footer.innerHTML = 'Belum punya akun? <a href="#" onclick="switchAuthTab(\'register\')">Daftar sekarang</a>';
    } else {
        title.textContent = 'Buat Akun Baru';
        subtitle.textContent = 'Bergabunglah dengan #LeoFam!';
        footer.innerHTML = 'Sudah punya akun? <a href="#" onclick="switchAuthTab(\'login\')">Masuk di sini</a>';
    }
}

// ---- TOGGLE PASSWORD ----
function togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const icon = button.querySelector('i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ---- CHECK LOGIN STATUS ----
function checkLoginStatus() {
    const isLoggedIn = isUserLoggedIn();
    const userEmail = localStorage.getItem('userEmail');
    const loginLink = document.getElementById('loginBtn');
    const profileLink = document.getElementById('profileBtn');
    if (isLoggedIn && userEmail) {
        if (loginLink) loginLink.style.display = 'none';
        if (profileLink) {
            profileLink.style.display = 'inline-flex';
            const userName = userEmail.split('@')[0];
            profileLink.innerHTML = `<i class="fas fa-user"></i> ${userName}`;
            profileLink.href = 'profil.html';
            profileLink.onclick = null;
        }
    } else {
        if (loginLink) {
            loginLink.style.display = 'inline-flex';
            loginLink.innerHTML = `<i class="fas fa-sign-in-alt"></i> Login`;
            loginLink.href = 'login.html';
            loginLink.onclick = null;
        }
        if (profileLink) profileLink.style.display = 'none';
    }
}

// ---- HANDLE LOGOUT ----
function handleLogout() {
    if (confirm('Yakin ingin keluar dari akun?')) {
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userData');
        localStorage.setItem('isLoggedIn', 'false');
        showToast('👋 Berhasil keluar! Sampai jumpa lagi.');
        checkLoginStatus();
        setTimeout(() => window.location.href = 'index.html', 1000);
    }
}

// ---- LOAD PROFILE DATA ----
function loadProfileData() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    const userEmail = localStorage.getItem('userEmail');
    if (userData) {
        document.getElementById('profileName').textContent = userData.name || '#LeoFam';
        document.getElementById('profileEmail').textContent = userData.email || userEmail || 'user@example.com';
        document.getElementById('editName').value = userData.name || '';
        document.getElementById('editEmail').value = userData.email || userEmail || '';
        document.getElementById('editPhone').value = userData.phone || '';
    } else if (userEmail) {
        document.getElementById('profileEmail').textContent = userEmail;
        document.getElementById('editEmail').value = userEmail;
    }
}

// ---- UPDATE PROFILE ----
function updateProfile(event) {
    event.preventDefault();
    const name = document.getElementById('editName')?.value;
    const email = document.getElementById('editEmail')?.value;
    const phone = document.getElementById('editPhone')?.value;
    const address = document.getElementById('editAddress')?.value;
    if (!name || !email) { showToast('⚠️ Nama dan Email wajib diisi!'); return; }
    const userData = { name, email, phone: phone || '-', address: address || '-', updatedAt: new Date().toISOString() };
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('userEmail', email);
    localStorage.setItem('isLoggedIn', 'true');
    document.getElementById('profileName').textContent = name;
    document.getElementById('profileEmail').textContent = email;
    showToast('✅ Profil berhasil diperbarui!');
    checkLoginStatus();
}

// ---- KIRIM PESAN ----
function sendMessage(event) {
    event.preventDefault();
    showToast('📨 Pesan terkirim! Kami akan balas segera.');
    event.target.reset();
}

// ---- TOGGLE MENU ----
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) navLinks.classList.toggle('open');
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    // Validasi checkout page
    validateCheckoutPage();

    // Render 5 produk unggulan
    renderFeaturedProducts();

    // Render semua produk
    const grid = document.getElementById('productGrid');
    if (grid) {
        renderProducts(products, 'productGrid');
        setupFilters();
    }

    // Update cart
    updateCartUI();

    // Render checkout summary
    renderCheckoutSummary();

    // Load profile data
    if (window.location.pathname.includes('profil.html')) {
        loadProfileData();
        if (!isUserLoggedIn()) {
            showToast('⚠️ Silakan login terlebih dahulu.');
            setTimeout(() => window.location.href = 'login.html', 1500);
        }
    }

    // Check login status
    checkLoginStatus();

    // Auto switch tab di login
    const urlParams = new URLSearchParams(window.location.search);
    const tab = urlParams.get('tab');
    if (tab === 'register') switchAuthTab('register');

    // Close cart saat klik overlay
    const overlay = document.getElementById('cartOverlay');
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) closeCart();
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeCart();
        });
    }

    // Close menu saat klik di luar
    document.addEventListener('click', function(event) {
        const nav = document.getElementById('navLinks');
        const hamburger = document.querySelector('.hamburger');
        if (nav && hamburger && !hamburger.contains(event.target) && !nav.contains(event.target)) {
            nav.classList.remove('open');
        }
    });

    // Proteksi akses langsung ke checkout
    if (window.location.pathname.includes('checkout.html') && !isUserLoggedIn()) {
        showToast('⚠️ Silakan login terlebih dahulu untuk checkout!');
        setTimeout(() => window.location.href = 'login.html', 1500);
    }
});

// ============================================================
//  DATA PESANAN & WISHLIST
// ============================================================

// Data pesanan contoh
const orders = [
    {
        id: 1,
        name: 'Lampu Leo',
        icon: 'fa-lamp',
        price: 'Rp 299k',
        date: '15 Jan 2026',
        status: 'dikirim',
        statusText: 'Dikirim'
    },
    {
        id: 2,
        name: 'Poster Blok',
        icon: 'fa-painting-roller',
        price: 'Rp 149k',
        date: '10 Jan 2026',
        status: 'diproses',
        statusText: 'Diproses'
    },
    {
        id: 3,
        name: 'Planter Mimo',
        icon: 'fa-plant',
        price: 'Rp 199k',
        date: '5 Jan 2026',
        status: 'selesai',
        statusText: 'Selesai'
    }
];

// Data wishlist awal (diambil dari localStorage)
let wishlist = [];

// ============================================================
//  FUNGSI PROFILE PAGES
// ============================================================

// ---- SWITCH PROFILE PAGE ----
function switchProfilePage(page) {
    // Update menu aktif
    document.querySelectorAll('.profile-menu a').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });

    // Tampilkan halaman yang dipilih
    document.querySelectorAll('.profile-page').forEach(p => {
        p.classList.toggle('active', p.id === 'page-' + page);
    });

    // Update subtitle
    const subtitles = {
        profil: 'Kelola akun dan data diri kamu.',
        pesanan: 'Lihat riwayat pesanan kamu.',
        wishlist: 'Produk favorit yang ingin kamu miliki.',
        pengaturan: 'Atur preferensi akun kamu.'
    };
    document.getElementById('pageSubtitle').textContent = subtitles[page] || 'Kelola akun dan pesanan kamu.';

    // Render konten sesuai halaman
    if (page === 'pesanan') renderOrders();
    if (page === 'wishlist') renderWishlist();

    // Simpan halaman aktif
    localStorage.setItem('profilePage', page);
}

// ---- RENDER PESANAN ----
function renderOrders() {
    const container = document.getElementById('orderList');
    if (!container) return;

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-bag"></i>
                <h4>Belum Ada Pesanan</h4>
                <p>Yuk, mulai belanja dekorasi favoritmu!</p>
                <a href="produk.html" class="btn-primary" style="margin-top:16px; display:inline-flex;">
                    <i class="fas fa-store"></i> Belanja Sekarang
                </a>
            </div>
        `;
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-item-detail">
            <div class="order-icon"><i class="fas ${order.icon}"></i></div>
            <div class="order-info">
                <h4>${order.name}</h4>
                <p class="order-date">📅 ${order.date}</p>
            </div>
            <span class="order-status ${order.status}">${order.statusText}</span>
            <div class="order-price">${order.price}</div>
        </div>
    `).join('');
}

// ---- RENDER WISHLIST ----
function renderWishlist() {
    const container = document.getElementById('wishlistGrid');
    if (!container) return;

    // Load wishlist dari localStorage
    wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-heart" style="color:var(--pink);"></i>
                <h4>Wishlist Kosong</h4>
                <p>Belum ada produk yang kamu sukai.</p>
                <a href="produk.html" class="btn-primary" style="margin-top:16px; display:inline-flex;">
                    <i class="fas fa-store"></i> Lihat Produk
                </a>
            </div>
        `;
        return;
    }

    container.innerHTML = wishlist.map((item, index) => `
        <div class="wishlist-item">
            <div class="wishlist-icon"><i class="fas ${item.icon || 'fa-star'}"></i></div>
            <h4>${item.name}</h4>
            <div class="price">${item.price || 'Rp 0'}</div>
            <button class="btn-add" onclick="addToCart(${item.id})" style="font-size:0.85rem; padding:8px 12px; margin-bottom:8px;">
                <i class="fas fa-plus"></i> Tambah
            </button>
            <button class="btn-remove-wishlist" onclick="removeFromWishlist(${index})">
                <i class="fas fa-times"></i> Hapus
            </button>
        </div>
    `).join('');
}

// ---- TAMBAH KE WISHLIST ----
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Cek apakah sudah ada di wishlist
    if (wishlist.some(item => item.id === productId)) {
        showToast('❤️ Produk sudah ada di wishlist!');
        return;
    }

    wishlist.push({
        id: product.id,
        name: product.name,
        price: product.priceFormatted,
        icon: product.icon
    });

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    showToast(`❤️ "${product.name}" ditambahkan ke wishlist!`);
    renderWishlist();
}

// ---- HAPUS DARI WISHLIST ----
function removeFromWishlist(index) {
    const item = wishlist[index];
    wishlist.splice(index, 1);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    showToast(`🗑️ "${item.name}" dihapus dari wishlist.`);
    renderWishlist();
}

// ---- TAMBAHKAN TOMBOL WISHLIST DI PRODUK ----
// (Tambahkan ini ke renderProducts jika ingin tombol wishlist di produk)

// ============================================================
//  UPDATE INIT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    // ... kode existing ...

    // === Render profile pages ===
    const savedPage = localStorage.getItem('profilePage') || 'profil';
    switchProfilePage(savedPage);

    // === Load wishlist ===
    wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    // ... kode existing lainnya ...
});