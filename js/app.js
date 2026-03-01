// ===== MINIK KASABA — E-Commerce Application =====

// --- Product Data ---
const PRODUCTS = [
    {
        id: 1,
        name: 'Sevimli Ev',
        category: 'ev',
        price: 49.90,
        image: 'images/house.png',
        blueprint: 'images/blueprint_house.png',
        emoji: '🏠',
        tag: 'popular',
        tagText: 'Popüler',
        description: 'Klasik iki katlı ev maketi. Çiçekli pencereler, kiremitli çatı ve sevimli bir kapı ile.'
    },
    {
        id: 2,
        name: 'Cami',
        category: 'bina',
        price: 69.90,
        image: 'images/mosque.png',
        blueprint: 'images/blueprint_mosque.png',
        emoji: '🕌',
        tag: 'new',
        tagText: 'Yeni',
        description: 'Kubbeli ve minareli muhteşem cami maketi. İslami geometrik desenlerle süslü.'
    },
    {
        id: 3,
        name: 'Okul',
        category: 'bina',
        price: 59.90,
        image: 'images/school.png',
        blueprint: 'images/blueprint_school.png',
        emoji: '🏫',
        tag: '',
        tagText: '',
        description: 'İki katlı okul binası. Saatli kulesi, bayrağı ve çiçek saksılı pencereleri ile.'
    },
    {
        id: 4,
        name: 'İtfaiye',
        category: 'bina',
        price: 59.90,
        image: 'images/firestation.png',
        blueprint: 'images/blueprint_firestation.png',
        emoji: '🚒',
        tag: 'new',
        tagText: 'Yeni',
        description: 'Garaj kapılı itfaiye binası. Yanında minik bir itfaiye aracı ile gelir!'
    },
    {
        id: 5,
        name: 'Park & Bahçe',
        category: 'park',
        price: 39.90,
        image: 'images/park.png',
        blueprint: 'images/blueprint_park.png',
        emoji: '🌳',
        tag: '',
        tagText: '',
        description: 'Ağaçlar, bank, salıncak ve çeşme ile dolu şirin bir park seti.'
    },
    {
        id: 6,
        name: 'Fırın',
        category: 'bina',
        price: 54.90,
        image: 'images/bakery.png',
        blueprint: 'images/blueprint_bakery.png',
        emoji: '🥖',
        tag: '',
        tagText: '',
        description: 'Taze ekmek kokulu kasaba fırını. Vitrininde kurabiye ve pasta desenleri.'
    },
    {
        id: 7,
        name: 'Market',
        category: 'bina',
        price: 54.90,
        image: 'images/market.png',
        blueprint: 'images/blueprint_market.png',
        emoji: '🏪',
        tag: '',
        tagText: '',
        description: 'Kasabanın bakkalı. Renkli tentesi ve meyve kasalarıyla neşeli bir görünüm.'
    },
    {
        id: 8,
        name: 'Hastane',
        category: 'bina',
        price: 64.90,
        image: 'images/hospital.png',
        blueprint: 'images/blueprint_hospital.png',
        emoji: '🏥',
        tag: '',
        tagText: '',
        description: 'Ambulans girişli hastane binası. Hilal sembolü ve acil servis tabelasıyla.'
    },
    {
        id: 9,
        name: 'Çiftlik Evi',
        category: 'ev',
        price: 54.90,
        image: 'images/farmhouse.png',
        blueprint: 'images/blueprint_farmhouse.png',
        emoji: '🏡',
        tag: '',
        tagText: '',
        description: 'Bahçeli ve çitli şirin çiftlik evi. Yanında küçük bir ahır ve saman balyası.'
    },
    {
        id: 10,
        name: 'Oyun Parkı',
        category: 'park',
        price: 44.90,
        image: 'images/playground.png',
        blueprint: 'images/blueprint_playground.png',
        emoji: '🎠',
        tag: 'popular',
        tagText: 'Popüler',
        description: 'Kaydırak, tahterevalli ve atlı karınca. Çocukların favorisi!'
    },
    {
        id: 11,
        name: 'Kasaba Başlangıç Seti',
        category: 'set',
        price: 179.90,
        image: 'images/starter_set.png',
        blueprint: '',
        emoji: '🎁',
        tag: 'bundle',
        tagText: 'Set',
        description: '3 ev + 1 cami + 1 park. Kasabanızın temelini kurun! %25 indirimli özel fiyat.'
    },
    {
        id: 12,
        name: 'Komple Kasaba Seti',
        category: 'set',
        price: 449.90,
        image: 'images/mega_set.png',
        blueprint: '',
        emoji: '🏘️',
        tag: 'bundle',
        tagText: 'Mega Set',
        description: 'Tüm 10 bina + 2 park + özel sticker sayfası. Eksiksiz minik kasaba deneyimi!'
    }
];

// --- State ---
let cart = [];
let uploadedImages = [];
let activeFilter = 'all';

// --- DOM References ---
const productGrid = document.getElementById('products-grid');
const cartBadge = document.getElementById('cart-badge');
const cartCountHeader = document.getElementById('cart-count-header');
const cartItems = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartTotalAmount = document.getElementById('cart-total-amount');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartStickerInfo = document.getElementById('cart-sticker-info');
const cartStickerThumbs = document.getElementById('cart-sticker-thumbs');
const uploadPreviewGrid = document.getElementById('upload-preview-grid');
const toast = document.getElementById('toast');
const header = document.getElementById('header');

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    setupScrollAnimations();
    setupHeaderScroll();
});

// --- Render Products ---
function renderProducts(filter = 'all') {
    const filtered = filter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === filter);

    productGrid.innerHTML = filtered.map((product, index) => `
    <div class="product-card reveal ${product.category}" data-category="${product.category}" style="animation-delay:${index * 0.1}s;">
      <div class="product-image" style="cursor:pointer;" onclick="openProductModal(${product.id})">
        ${product.image
            ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
            : `<div class="product-image-placeholder">${product.emoji}</div>`
        }
        ${product.tag
            ? `<span class="product-tag ${product.tag}">${product.tagText}</span>`
            : ''
        }
        <button class="product-wishlist" aria-label="Favorilere ekle" onclick="event.stopPropagation(); showToast('❤️ Favorilere eklendi!')">♡</button>
      </div>
      <div class="product-info">
        <div class="product-category">${getCategoryLabel(product.category)}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <div class="product-price">
            <span class="currency">₺</span>${product.price.toFixed(2)}
          </div>
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="${product.name} sepete ekle" id="add-cart-${product.id}">
            +
          </button>
        </div>
      </div>
    </div>
  `).join('');

    // Re-observe for scroll animations
    document.querySelectorAll('.product-card.reveal').forEach(el => {
        scrollObserver.observe(el);
    });
}

function getCategoryLabel(cat) {
    const labels = {
        ev: 'Evler',
        bina: 'Binalar',
        park: 'Park & Bahçe',
        set: 'Özel Setler'
    };
    return labels[cat] || cat;
}

// --- Cart Functions ---
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
    showToast(`✅ "${product.name}" sepete eklendi!`);

    // Bump animation on cart badge
    cartBadge.classList.remove('bump');
    void cartBadge.offsetWidth;
    cartBadge.classList.add('bump');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
        return;
    }
    updateCart();
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartBadge.textContent = totalItems;
    cartCountHeader.textContent = totalItems;

    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
        cartItems.innerHTML = '';
        cartItems.appendChild(cartEmpty);
    } else {
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';

        cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          ${item.image
                ? `<img src="${item.image}" alt="${item.name}">`
                : item.emoji
            }
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₺${(item.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-qty">
            <button onclick="changeQty(${item.id}, -1)" aria-label="Adet azalt">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.id}, 1)" aria-label="Adet artır">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Ürünü kaldır">🗑️</button>
      </div>
    `).join('');
    }

    cartTotalAmount.textContent = `₺${totalPrice.toFixed(2)}`;

    // Show sticker info if images uploaded
    if (uploadedImages.length > 0) {
        cartStickerInfo.style.display = 'block';
        cartStickerThumbs.innerHTML = uploadedImages.map((img, i) => `
      <div class="cart-sticker-thumb">
        <img src="${img}" alt="Sticker ${i + 1}">
      </div>
    `).join('');
    } else {
        cartStickerInfo.style.display = 'none';
    }

    // Save to localStorage
    localStorage.setItem('minikKasabaCart', JSON.stringify(cart));
}

// --- Cart Drawer Open/Close ---
function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

// --- Toast Notification ---
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// --- Sticker Upload ---
function handleStickerUpload(files) {
    Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/')) return;
        if (file.size > 5 * 1024 * 1024) {
            showToast('⚠️ Dosya boyutu 5MB\'dan küçük olmalı.');
            return;
        }
        if (uploadedImages.length >= 6) {
            showToast('⚠️ En fazla 6 fotoğraf yükleyebilirsiniz.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            uploadedImages.push(e.target.result);
            renderUploadPreviews();
            updateCart();
            showToast('📸 Fotoğraf başarıyla yüklendi!');
        };
        reader.readAsDataURL(file);
    });
}

function removeUploadedImage(index) {
    uploadedImages.splice(index, 1);
    renderUploadPreviews();
    updateCart();
}

function renderUploadPreviews() {
    uploadPreviewGrid.innerHTML = uploadedImages.map((img, i) => `
    <div class="upload-preview-item">
      <img src="${img}" alt="Sticker fotoğraf ${i + 1}">
      <button class="remove-btn" onclick="removeUploadedImage(${i})" aria-label="Fotoğrafı kaldır">✕</button>
    </div>
  `).join('');
}

// --- Event Listeners ---
function setupEventListeners() {
    // Cart button
    document.getElementById('cart-btn').addEventListener('click', openCart);
    document.getElementById('cart-close').addEventListener('click', closeCart);
    document.getElementById('cart-overlay').addEventListener('click', closeCart);

    // Escape key closes cart
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCart();
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.filter;
            renderProducts(activeFilter);
        });
    });

    // Sticker file input
    const stickerInput = document.getElementById('sticker-file-input');
    stickerInput.addEventListener('change', (e) => {
        handleStickerUpload(e.target.files);
        e.target.value = '';
    });

    // Drag and drop
    const uploadArea = document.getElementById('sticker-upload-area');
    uploadArea.addEventListener('click', () => stickerInput.click());

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        handleStickerUpload(e.dataTransfer.files);
    });

    // Checkout button
    document.getElementById('cart-checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) return;
        showToast('🎉 Siparişiniz alındı! Teşekkürler!');
        cart = [];
        updateCart();
        closeCart();
    });

    // Mobile menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    mobileBtn.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'rgba(253, 246, 236, 0.98)';
        navLinks.style.backdropFilter = 'blur(20px)';
        navLinks.style.flexDirection = 'column';
        navLinks.style.padding = '24px';
        navLinks.style.gap = '20px';
        navLinks.style.boxShadow = '0 8px 32px rgba(0,0,0,0.1)';
        navLinks.style.borderRadius = '0 0 24px 24px';
        navLinks.style.zIndex = '999';
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        });
    });

    // Load cart from localStorage
    const savedCart = localStorage.getItem('minikKasabaCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCart();
        } catch (e) {
            // ignore
        }
    }
}

// --- Header Scroll Effect ---
function setupHeaderScroll() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// --- Scroll Reveal Animations ---
let scrollObserver;

function setupScrollAnimations() {
    scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px 50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        scrollObserver.observe(el);
    });

    // Safety fallback: reveal all elements after 2s if observer didn't fire
    setTimeout(() => {
        document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
            el.classList.add('visible');
        });
    }, 2000);
}

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// --- Assembly Steps Data ---
const ASSEMBLY_STEPS = [
    {
        image: 'images/step_unbox.png',
        title: 'Zarfı Aç',
        desc: 'Paketinizi açın. İçinden dümdüz kesilmiş karton kağıt parçaları çıkacak. Tüm parçaların tamam olduğunu kontrol edin.'
    },
    {
        image: 'images/step_separate.png',
        title: 'Parçaları Ayır',
        desc: 'Önceden kesilmiş parçaları birbirinden nazikçe ayırın. Makas gerekmez — perforasyon çizgilerinden kolayca kopar!'
    },
    {
        image: 'images/step_fold.png',
        title: 'Katlama Çizgilerini Katla',
        desc: 'Noktalı çizgiler boyunca katlayın. Pilyaj (kıvırlat) çizgileri sayesinde düzgün katlanır. İç veya dışa katlama yönlerini takip edin.'
    },
    {
        image: 'images/step_assemble.png',
        title: 'Kulakçıkları Geçir',
        desc: 'Katlanan kulakçıkları (tab) karşılık gelen yuvalara (slot) geçirin. Yapıştırıcı gerektirmez — geçmeli sistem ile sağlam durur!'
    },
    {
        image: 'images/step_color.png',
        title: 'Boya ve Süsle!',
        desc: 'Monte edilen maketi dilediğiniz renklerle boyayın! Kuru boya, keçeli kalem veya suluboya kullanabilirsiniz. Sticker\'larınızı yapıştırarak kişiselleştirin.'
    }
];

// Product-specific tips for each product
const PRODUCT_TIPS = {
    1: { tip: '💡 İpucu: Önce alt kat duvarlarını birleştirin, ardından üst katı yerleştirin. Çiçek kapları en son takılır.', time: '5 dk' },
    2: { tip: '💡 İpucu: Kubbeyi takarken nazik olun. Minareyi en son dikin — geometrik desenleri boyamak için en iyi zaman montajdan önce!', time: '8 dk' },
    3: { tip: '💡 İpucu: Saat kulesini ayrı monte edip en sona takın. Bayrak direğini dikkatli kıvırın.', time: '7 dk' },
    4: { tip: '💡 İpucu: Garaj kapısını açılır-kapanır bırakabilirsiniz. İtfaiye aracını ayrı monte edin.', time: '8 dk' },
    5: { tip: '💡 İpucu: Ağaçları dik tutmak için tabanlarını iyice kıvırın. Çeşme en süslü parça — yavaş yavaş katlanır.', time: '10 dk' },
    6: { tip: '💡 İpucu: Vitrin camını şeffaf bırakın, içindeki pasta ve ekmek çizimleri görünsün. Tenteyi en son takın.', time: '6 dk' },
    7: { tip: '💡 İpucu: Meyve kasalarını ayrı monte edip dükkanın önüne yerleştirin. Tente kumaşını renkli boyayın!', time: '6 dk' },
    8: { tip: '💡 İpucu: Ambulans girişini açık bırakabilirsiniz. Hilal sembolünü kırmızı boyamayı unutmayın!', time: '9 dk' },
    9: { tip: '💡 İpucu: Çiftlik evi ve ahırı ayrı ayrı monte edin. Çiti son olarak etrafına yerleştirin.', time: '8 dk' },
    10: { tip: '💡 İpucu: Salıncakları asmak için ipleri yavaşça kıvırın. Kaydırağı eğimli tutmak için tabanı sabitleyin.', time: '12 dk' },
    11: { tip: '💡 İpucu: Setin içindeki tüm parçaları önce ayıklayın, sonra bina bina monte edin. En kolay olandan başlayın!', time: '25 dk' },
    12: { tip: '💡 İpucu: Bu mega set bir aile projesi! Her aile üyesine bir bina verin, birlikte kasabayı kurun.', time: '60+ dk' }
};

// --- Modal State ---
let currentModalProduct = null;
let currentAssemblyStep = 0;

// --- Open Product Modal ---
let showingBlueprint = false;

function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    currentModalProduct = product;
    currentAssemblyStep = 0;
    showingBlueprint = false;

    // Fill modal content
    const modalImage = document.getElementById('product-modal-image');
    const imgSrc = product.image;
    modalImage.innerHTML = product.image
        ? `<img src="${product.image}" alt="${product.name}">`
        : `<div style="font-size:6rem;text-align:center;padding:60px 0;">${product.emoji}</div>`;

    // Blueprint toggle button
    const gallery = document.querySelector('.product-modal-gallery');
    const existingToggle = gallery.querySelector('.blueprint-toggle');
    if (existingToggle) existingToggle.remove();

    if (product.blueprint) {
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'blueprint-toggle';
        toggleBtn.innerHTML = '📐 Krokiyi Gör';
        toggleBtn.onclick = () => toggleBlueprint();
        gallery.appendChild(toggleBtn);
    }

    document.getElementById('product-modal-category').textContent = getCategoryLabel(product.category);
    document.getElementById('product-modal-name').textContent = product.name;
    document.getElementById('product-modal-desc').textContent = product.description;
    document.getElementById('product-modal-price').innerHTML = `<span style="font-size:1.2rem;">₺</span>${product.price.toFixed(2)}`;

    // Render assembly dots
    const dotsContainer = document.getElementById('assembly-dots');
    dotsContainer.innerHTML = ASSEMBLY_STEPS.map((_, i) =>
        `<div class="assembly-dot ${i === 0 ? 'active' : ''}" data-step="${i}" onclick="goToAssemblyStep(${i})"></div>`
    ).join('');

    // Show first step
    renderAssemblyStep(0);

    // Show modal
    document.getElementById('product-modal-overlay').classList.add('active');
    document.getElementById('product-modal').classList.add('active');
    document.body.style.overflow = 'hidden';

    // Scroll modal to top
    document.getElementById('product-modal').scrollTop = 0;
}

// --- Toggle Blueprint / Product Image ---
function toggleBlueprint() {
    if (!currentModalProduct) return;
    showingBlueprint = !showingBlueprint;

    const modalImage = document.getElementById('product-modal-image');
    const toggleBtn = document.querySelector('.blueprint-toggle');

    if (showingBlueprint && currentModalProduct.blueprint) {
        modalImage.innerHTML = `<img src="${currentModalProduct.blueprint}" alt="${currentModalProduct.name} - Kroki" style="background:white;">`;
        if (toggleBtn) {
            toggleBtn.innerHTML = '🏠 Ürünü Gör';
            toggleBtn.classList.add('active');
        }
    } else {
        modalImage.innerHTML = `<img src="${currentModalProduct.image}" alt="${currentModalProduct.name}">`;
        showingBlueprint = false;
        if (toggleBtn) {
            toggleBtn.innerHTML = '📐 Krokiyi Gör';
            toggleBtn.classList.remove('active');
        }
    }
}

// --- Close Product Modal ---
function closeProductModal() {
    document.getElementById('product-modal-overlay').classList.remove('active');
    document.getElementById('product-modal').classList.remove('active');
    document.body.style.overflow = '';
    currentModalProduct = null;
}

// --- Render Assembly Step ---
function renderAssemblyStep(stepIndex) {
    const step = ASSEMBLY_STEPS[stepIndex];
    const tips = currentModalProduct ? PRODUCT_TIPS[currentModalProduct.id] : null;

    const stepImage = document.getElementById('assembly-step-image');
    stepImage.innerHTML = `<img src="${step.image}" alt="${step.title}">`;

    document.getElementById('assembly-step-badge').textContent = `Adım ${stepIndex + 1}/${ASSEMBLY_STEPS.length}`;
    document.getElementById('assembly-step-name').textContent = step.title;

    let descHtml = step.desc;
    // On last step, add product-specific tip
    if (stepIndex === ASSEMBLY_STEPS.length - 1 && tips) {
        descHtml += `<br><br><strong>${tips.tip}</strong><br><small>⏱️ Tahmini montaj süresi: ${tips.time}</small>`;
    }
    // On first step, add estimated time
    if (stepIndex === 0 && tips) {
        descHtml += `<br><br><small>⏱️ Toplam tahmini süre: <strong>${tips.time}</strong></small>`;
    }
    document.getElementById('assembly-step-desc').innerHTML = descHtml;

    // Update dots
    document.querySelectorAll('.assembly-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === stepIndex);
    });

    // Update navigation buttons
    document.getElementById('assembly-prev').disabled = stepIndex === 0;
    document.getElementById('assembly-next').disabled = stepIndex === ASSEMBLY_STEPS.length - 1;

    currentAssemblyStep = stepIndex;
}

// --- Assembly Navigation ---
function goToAssemblyStep(index) {
    if (index >= 0 && index < ASSEMBLY_STEPS.length) {
        renderAssemblyStep(index);
    }
}

function nextAssemblyStep() {
    if (currentAssemblyStep < ASSEMBLY_STEPS.length - 1) {
        renderAssemblyStep(currentAssemblyStep + 1);
    }
}

function prevAssemblyStep() {
    if (currentAssemblyStep > 0) {
        renderAssemblyStep(currentAssemblyStep - 1);
    }
}

// --- Modal Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // Close modal
    document.getElementById('product-modal-close').addEventListener('click', closeProductModal);
    document.getElementById('product-modal-overlay').addEventListener('click', closeProductModal);

    // Add to cart from modal
    document.getElementById('product-modal-add').addEventListener('click', () => {
        if (currentModalProduct) {
            addToCart(currentModalProduct.id);
        }
    });

    // Assembly navigation
    document.getElementById('assembly-prev').addEventListener('click', prevAssemblyStep);
    document.getElementById('assembly-next').addEventListener('click', nextAssemblyStep);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!currentModalProduct) return;
        if (e.key === 'Escape') closeProductModal();
        if (e.key === 'ArrowRight') nextAssemblyStep();
        if (e.key === 'ArrowLeft') prevAssemblyStep();
    });
});
