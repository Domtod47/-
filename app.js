/**
 * King of Durian - Web Application Logic
 * Premium Durian E-commerce & Interactive Platform
 */

// ==========================================================================
// DURIAN DATABASE
// ==========================================================================
const DURIANS = [
  {
    id: 'monthong',
    name: 'ทุเรียนหมอนทอง',
    engName: 'Monthong',
    pricePerKg: 390,
    img: 'assets/images/monthong.png',
    rating: 4.8,
    reviewsCount: 142,
    sweetness: 4,
    creaminess: 4,
    firmness: 3,
    tags: ['ยอดนิยม', 'เนื้อหนาเมล็ดลีบ', 'หวานมันพอดี'],
    description: 'ราชาแห่งทุเรียนไทย ด้วยเนื้อที่หนา เมล็ดลีบ รสชาติหวานมันกลมกล่อม มีกลิ่นหอมอ่อนๆ หวานมันทานง่าย ถูกใจมหาชนทั่วโลก',
    sweetnessLevel: 'high',
    texture: 'firm'
  },
  {
    id: 'kanyao',
    name: 'ทุเรียนก้านยาว',
    engName: 'Kanyao',
    pricePerKg: 690,
    img: 'assets/images/kanyao.png',
    rating: 4.9,
    reviewsCount: 88,
    sweetness: 3,
    creaminess: 5,
    firmness: 2,
    tags: ['พรีเมียมหรู', 'เนื้อละเอียดครีมมี่', 'กลิ่นละมุน'],
    description: 'ทุเรียนราคาแพงระดับพรีเมียม โดดเด่นด้วยก้านที่ยาว ผลกลมสวยงาม เนื้อเนียนละเอียดนุ่มเหนียวคล้ายครีม รสชาติหวานมันกลมกล่อมหอมละมุนอย่างลุ่มลึก',
    sweetnessLevel: 'moderate',
    texture: 'creamy'
  },
  {
    id: 'chanee',
    name: 'ทุเรียนชะนี',
    engName: 'Chanee',
    pricePerKg: 320,
    img: 'assets/images/chanee.png',
    rating: 4.6,
    reviewsCount: 74,
    sweetness: 4,
    creaminess: 4,
    firmness: 2,
    tags: ['กลิ่นหอมชัดเจน', 'รสจัดจ้าน', 'คอทุเรียนชอบ'],
    description: 'สำหรับคอทุเรียนพันธุ์แท้! เนื้อทุเรียนสีเหลืองเข้มสดละเอียด รสชาติหวานจัดผสานความมันเข้มข้นสะใจ กลิ่นหอมฟุ้งเย้ายวนชัดเจนเป็นเอกลักษณ์',
    sweetnessLevel: 'high',
    texture: 'creamy'
  },
  {
    id: 'puangmanee',
    name: 'ทุเรียนพวงมณี',
    engName: 'Puangmanee',
    pricePerKg: 450,
    img: 'assets/images/puangmanee.png',
    rating: 4.7,
    reviewsCount: 95,
    sweetness: 5,
    creaminess: 3,
    firmness: 3,
    tags: ['เนื้อสีส้มทอง', 'หวานฉ่ำแหลม', 'ผลเล็กเนื้อดี'],
    description: 'ทุเรียนลูกเล็กแต่แจ๋ว! เนื้อสัมผัสเหนียวละเอียด ไร้เสี้ยน โดดเด่นด้วยสีส้มทองอมแดงสะดุดตา รสชาติหวานแหลมจัดจ้านล้ำลึกสะใจคนรักทุเรียน',
    sweetnessLevel: 'high',
    texture: 'firm'
  },
  {
    id: 'blackthorn',
    name: 'ทุเรียนหนามดำ (โอฉี่)',
    engName: 'Black Thorn',
    pricePerKg: 950,
    img: 'assets/images/blackthorn.png',
    rating: 5.0,
    reviewsCount: 61,
    sweetness: 4,
    creaminess: 5,
    firmness: 3,
    tags: ['สายพันธุ์หายาก', 'พรีเมียมนำเข้า', 'หวานมันอมขมปลาย'],
    description: 'สุดยอดทุเรียนพันธุ์นำเข้ายอดฮิต ผลทรงเอกลักษณ์ก้นดาวห้าแฉก เนื้อสีทองส้มเข้ม หนาแห้งเนียนนุ่มดุจเนยสด รสชาติหวานมันเข้มข้นแฝงรสขมปลายจางๆ อันเป็นเสน่ห์',
    sweetnessLevel: 'high',
    texture: 'creamy'
  }
];

// ==========================================================================
// INITIAL REVIEWS DATABASE
// ==========================================================================
let REVIEWS = [
  {
    id: 1,
    name: 'คุณณัฐพล สุขสันต์',
    location: 'กรุงเทพมหานคร',
    rating: 5,
    text: 'สั่งหมอนทองแบบกรอบนอกนุ่มในมาทาน ทางร้านคัดมาได้พอดีเป๊ะตามที่สั่งเลยครับ เนื้อดี แห้ง เมล็ดลีบเล็กมาก กลิ่นหอมสุภาพประทับใจสุดๆ เดี๋ยวสั่งซ้ำอีกแน่นอนครับ!',
    date: '3 วันที่แล้ว'
  },
  {
    id: 2,
    name: 'คุณวราภรณ์ วงศ์สว่าง',
    location: 'เชียงใหม่',
    rating: 5,
    text: 'พวงมณีเนื้อส้มทองสวยงามมาก รสชาติหวานแหลมโดนใจคนรักทุเรียน แพ็คเกจสุญญากาศที่ส่งมาดีเยี่ยม ไม่มีกลิ่นออกมารบกวนเลย ส่งเชียงใหม่วันเดียวถึง ปลื้มมากค่ะ',
    date: '1 สัปดาห์ที่แล้ว'
  },
  {
    id: 3,
    name: 'Mr. David Anderson',
    location: 'ภูเก็ต',
    rating: 5,
    text: 'I ordered the premium Kanyao. The texture was incredibly creamy and custard-like, with a unique mild aroma. Best durian experience in Thailand! Delivery was fast and chilled.',
    date: '2 สัปดาห์ที่แล้ว'
  }
];

// ==========================================================================
// STATE VARIABLES
// ==========================================================================
let cart = [];
let activeCustomDurian = null;
let currentCustomWeight = 2.0;
let currentCustomRipeness = 'crispy-soft';
let currentCustomQty = 1;
let selectedReviewRating = 5;

// ==========================================================================
// DOM ELEMENTS REFERENCE
// ==========================================================================
const elements = {
  header: document.getElementById('main-header'),
  cartToggleBtn: document.getElementById('cart-toggle-btn'),
  menuToggleBtn: document.getElementById('menu-toggle-btn'),
  navMenu: document.querySelector('.nav-menu'),
  cartSidebar: document.getElementById('cart-sidebar'),
  cartCloseBtn: document.getElementById('cart-close-btn'),
  cartBadgeCount: document.getElementById('cart-badge-count'),
  cartItemsContainer: document.getElementById('cart-items-list-container'),
  cartSubtotalPrice: document.getElementById('cart-subtotal-price'),
  checkoutStartBtn: document.getElementById('checkout-start-btn'),
  
  // Custom Modal Elements
  customModal: document.getElementById('custom-modal-container'),
  modalBackdropClose: document.getElementById('modal-backdrop-close'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  customModalImg: document.getElementById('custom-modal-img'),
  customModalDurianTitle: document.getElementById('custom-modal-durian-title'),
  customModalPriceUnit: document.getElementById('custom-modal-price-unit'),
  ripenessOptionGroup: document.getElementById('ripeness-option-group'),
  weightOptionGroup: document.getElementById('weight-option-group'),
  customQtyMinus: document.getElementById('custom-qty-minus'),
  customQtyPlus: document.getElementById('custom-qty-plus'),
  customQtyVal: document.getElementById('custom-qty-val'),
  customModalTotalPrice: document.getElementById('custom-modal-total-price'),
  confirmAddCartBtn: document.getElementById('confirm-add-cart-btn'),
  
  // Checkout Modal Elements
  checkoutModal: document.getElementById('checkout-modal-container'),
  checkoutBackdropClose: document.getElementById('checkout-backdrop-close'),
  checkoutCloseBtn: document.getElementById('checkout-close-btn'),
  checkoutMainView: document.getElementById('checkout-main-view'),
  orderSuccessView: document.getElementById('order-success-view'),
  deliveryInfoForm: document.getElementById('delivery-info-form'),
  checkoutSummaryItems: document.getElementById('checkout-summary-items'),
  checkoutSumTotal: document.getElementById('checkout-sum-total'),
  checkoutDeliveryFee: document.getElementById('checkout-delivery-fee'),
  checkoutGrandTotal: document.getElementById('checkout-grand-total'),
  generatedReceipt: document.getElementById('generated-receipt-receipt'),
  receiptPrintBtn: document.getElementById('receipt-print-btn'),
  checkoutSuccessCloseBtn: document.getElementById('checkout-success-close-btn'),
  
  // Quiz Elements
  startQuizBtn: document.getElementById('start-quiz-btn'),
  quizIntroView: document.getElementById('quiz-intro-view'),
  quizCards: [
    document.getElementById('q-1'),
    document.getElementById('q-2'),
    document.getElementById('q-3'),
    document.getElementById('q-4')
  ],
  quizResultView: document.getElementById('quiz-result-view'),
  resultDurianImg: document.getElementById('result-durian-img'),
  resultDurianName: document.getElementById('result-durian-name'),
  resultDurianDesc: document.getElementById('result-durian-desc'),
  buyRecommendedBtn: document.getElementById('buy-recommended-btn'),
  restartQuizBtn: document.getElementById('restart-quiz-btn'),
  
  // Review Elements
  reviewsListContainer: document.getElementById('reviews-list-container'),
  starRatingSelector: document.getElementById('star-rating-selector'),
  addReviewForm: document.getElementById('add-review-form'),
  
  // Filter & Catalog
  productGridContainer: document.getElementById('product-grid-container'),
  catalogSort: document.getElementById('catalog-sort')
};

// ==========================================================================
// CORE APP INITIALIZATION
// ==========================================================================
function init() {
  registerGlobalListeners();
  renderCatalog(DURIANS);
  renderReviews();
  setupQuiz();
  setupReviewForm();
}

// ==========================================================================
// GLOBAL EVENT LISTENERS
// ==========================================================================
function registerGlobalListeners() {
  // Sticky Navbar logic
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      elements.header.classList.add('scrolled');
    } else {
      elements.header.classList.remove('scrolled');
    }
  });

  // Mobile Menu toggling
  if (elements.menuToggleBtn && elements.navMenu) {
    elements.menuToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      elements.navMenu.classList.toggle('active');
      const icon = elements.menuToggleBtn.querySelector('i');
      if (icon) {
        if (elements.navMenu.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (elements.navMenu.classList.contains('active')) {
        if (!elements.navMenu.contains(e.target) && !elements.menuToggleBtn.contains(e.target)) {
          elements.navMenu.classList.remove('active');
          const icon = elements.menuToggleBtn.querySelector('i');
          if (icon) icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close menu when clicking a link
    elements.navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        elements.navMenu.classList.remove('active');
        const icon = elements.menuToggleBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // Cart Sidebar toggling
  elements.cartToggleBtn.addEventListener('click', () => {
    elements.cartSidebar.classList.add('active');
  });

  elements.cartCloseBtn.addEventListener('click', () => {
    elements.cartSidebar.classList.remove('active');
  });

  // Close Cart if clicking outside the sidebar on container
  document.addEventListener('click', (e) => {
    if (elements.cartSidebar.classList.contains('active')) {
      if (!elements.cartSidebar.contains(e.target) && !elements.cartToggleBtn.contains(e.target) && !e.target.closest('.add-cart-btn') && !e.target.closest('.custom-modal') && !e.target.closest('.checkout-modal')) {
        elements.cartSidebar.classList.remove('active');
      }
    }
  });

  // Custom Product modal control
  elements.modalCloseBtn.addEventListener('click', closeCustomModal);
  elements.modalBackdropClose.addEventListener('click', closeCustomModal);
  
  // Ripeness selection in Custom Modal
  elements.ripenessOptionGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.ripeness-btn');
    if (!btn) return;
    
    // Toggle active state
    elements.ripenessOptionGroup.querySelectorAll('.ripeness-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    currentCustomRipeness = btn.dataset.ripeness;
  });

  // Weight selection in Custom Modal
  elements.weightOptionGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.weight-btn');
    if (!btn) return;

    elements.weightOptionGroup.querySelectorAll('.weight-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    currentCustomWeight = parseFloat(btn.dataset.weight);
    updateCustomModalPrice();
  });

  // Qty Adjustment in Custom Modal
  elements.customQtyMinus.addEventListener('click', () => {
    if (currentCustomQty > 1) {
      currentCustomQty--;
      elements.customQtyVal.textContent = currentCustomQty;
      updateCustomModalPrice();
    }
  });

  elements.customQtyPlus.addEventListener('click', () => {
    currentCustomQty++;
    elements.customQtyVal.textContent = currentCustomQty;
    updateCustomModalPrice();
  });

  // Add customized item to Cart
  elements.confirmAddCartBtn.addEventListener('click', () => {
    if (!activeCustomDurian) return;
    
    const ripenessLabels = {
      'crispy-soft': 'กรอบนอกนุ่มใน',
      'perfect-soft': 'นุ่มพอดี',
      'creamy-rich': 'เนื้อครีมมี่'
    };

    const cartItem = {
      id: `${activeCustomDurian.id}-${currentCustomRipeness}-${currentCustomWeight.toFixed(1)}`,
      durianId: activeCustomDurian.id,
      name: activeCustomDurian.name,
      pricePerKg: activeCustomDurian.pricePerKg,
      weight: currentCustomWeight,
      ripeness: ripenessLabels[currentCustomRipeness],
      qty: currentCustomQty,
      img: activeCustomDurian.img,
      totalPrice: activeCustomDurian.pricePerKg * currentCustomWeight * currentCustomQty
    };

    addCartItem(cartItem);
    closeCustomModal();
    
    // Open Cart Sidebar to show item added
    setTimeout(() => {
      elements.cartSidebar.classList.add('active');
    }, 300);
  });

  // Filtering System
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFiltersAndSorting();
    });
  });

  // Sorting System
  elements.catalogSort.addEventListener('change', applyFiltersAndSorting);

  // Checkout Modal Control
  elements.checkoutStartBtn.addEventListener('click', openCheckoutModal);
  elements.checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
  elements.checkoutBackdropClose.addEventListener('click', closeCheckoutModal);
  elements.checkoutSuccessCloseBtn.addEventListener('click', () => {
    closeCheckoutModal();
    resetCart();
  });

  // Delivery Form Submission
  elements.deliveryInfoForm.addEventListener('submit', handleCheckoutSubmit);
  
  // Payment Options Label toggler
  const paymentLabels = document.querySelectorAll('.payment-option-label');
  paymentLabels.forEach(label => {
    label.addEventListener('click', () => {
      paymentLabels.forEach(l => l.classList.remove('active'));
      label.classList.add('active');
    });
  });

  // Print Receipt Button
  elements.receiptPrintBtn.addEventListener('click', () => {
    window.print();
  });
}

// ==========================================================================
// CATALOG & FILTERING LOGIC
// ==========================================================================
function renderCatalog(products) {
  elements.productGridContainer.innerHTML = '';
  
  if (products.length === 0) {
    elements.productGridContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; opacity: 0.6;">
        <i class="fa-solid fa-face-frown" style="font-size: 2.5rem; margin-bottom: 12px;"></i>
        <p>ไม่พบสินค้าทุเรียนที่ตรงกับเงื่อนไขการค้นหาของคุณ</p>
      </div>
    `;
    return;
  }

  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card bg-glass';
    
    // Rating star logic
    let starsHtml = '';
    const fullStars = Math.floor(p.rating);
    const halfStar = p.rating % 1 >= 0.5;
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        starsHtml += '<i class="fa-solid fa-star"></i>';
      } else if (i === fullStars && halfStar) {
        starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
      } else {
        starsHtml += '<i class="fa-regular fa-star"></i>';
      }
    }

    // Metric visual bars
    const sweetnessPercent = p.sweetness * 20;
    const creaminessPercent = p.creaminess * 20;

    card.innerHTML = `
      ${p.id === 'monthong' ? '<span class="product-badge"><i class="fa-solid fa-fire-flame-curved"></i> ยอดฮิต</span>' : ''}
      ${p.id === 'blackthorn' ? '<span class="product-badge" style="background: #000; color: var(--color-gold-light);"><i class="fa-solid fa-gem"></i> หายาก</span>' : ''}
      <div class="product-image-container">
        <img src="${p.img}" alt="${p.name}" class="product-image">
      </div>
      <div class="product-info">
        <h3 class="product-title">${p.name}</h3>
        <div class="product-ratings">
          <span class="stars">${starsHtml}</span>
          <span class="review-count">(${p.reviewsCount} รีวิว)</span>
        </div>
        <div class="product-tags">
          ${p.tags.map(t => `<span class="tag-item">${t}</span>`).join('')}
        </div>
      </div>
      <div class="product-metrics">
        <div class="metric-row">
          <span class="metric-label">ความหวาน</span>
          <span class="metric-val" style="color: var(--color-gold-light);">${'★'.repeat(p.sweetness)}</span>
        </div>
        <div class="metric-row">
          <span class="metric-label">ความมัน/ครีมมี่</span>
          <span class="metric-val" style="color: var(--color-gold-light);">${'★'.repeat(p.creaminess)}</span>
        </div>
      </div>
      <p style="font-size: 0.85rem; opacity: 0.7; font-weight: 300; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 2.7rem;">
        ${p.description}
      </p>
      <div class="product-footer">
        <div class="product-price-wrapper">
          <span class="price-unit">ราคาต่อกิโลกรัม</span>
          <span class="product-price">฿${p.pricePerKg}</span>
        </div>
        <button class="add-cart-btn" onclick="triggerCustomization('${p.id}')" aria-label="เลือกระดับความสุกทุเรียน">
          <i class="fa-solid fa-cart-plus"></i>
        </button>
      </div>
    `;

    elements.productGridContainer.appendChild(card);
  });
}

// Custom function exposed to HTML onclick
window.triggerCustomization = function(durianId) {
  openCustomModal(durianId);
};

function applyFiltersAndSorting() {
  const activeFilterBtn = document.querySelector('.filter-btn.active');
  const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
  const activeSort = elements.catalogSort.value;

  // 1. Filter
  let filtered = [...DURIANS];
  if (activeFilter === 'sweet-moderate') {
    filtered = filtered.filter(p => p.sweetness <= 3);
  } else if (activeFilter === 'sweet-high') {
    filtered = filtered.filter(p => p.sweetness >= 4);
  } else if (activeFilter === 'texture-firm') {
    filtered = filtered.filter(p => p.texture === 'firm');
  } else if (activeFilter === 'texture-creamy') {
    filtered = filtered.filter(p => p.texture === 'creamy');
  }

  // 2. Sort
  if (activeSort === 'price-asc') {
    filtered.sort((a, b) => a.pricePerKg - b.pricePerKg);
  } else if (activeSort === 'price-desc') {
    filtered.sort((a, b) => b.pricePerKg - a.pricePerKg);
  } else if (activeSort === 'rating-desc') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  renderCatalog(filtered);
}

// ==========================================================================
// CUSTOMIZATION MODAL FUNCTIONS
// ==========================================================================
function openCustomModal(durianId) {
  const durian = DURIANS.find(p => p.id === durianId);
  if (!durian) return;

  activeCustomDurian = durian;
  currentCustomWeight = 2.0;
  currentCustomRipeness = 'crispy-soft';
  currentCustomQty = 1;

  // Bind inputs
  elements.customModalImg.src = durian.img;
  elements.customModalDurianTitle.textContent = durian.name;
  elements.customModalPriceUnit.textContent = `ราคา ฿${durian.pricePerKg} / กก.`;
  elements.customQtyVal.textContent = '1';
  
  // Set defaults in options
  elements.ripenessOptionGroup.querySelectorAll('.ripeness-btn').forEach(btn => {
    btn.classList.remove('selected');
    if (btn.dataset.ripeness === 'crispy-soft') btn.classList.add('selected');
  });

  elements.weightOptionGroup.querySelectorAll('.weight-btn').forEach(btn => {
    btn.classList.remove('selected');
    if (parseFloat(btn.dataset.weight) === 2.0) btn.classList.add('selected');
  });

  updateCustomModalPrice();
  
  elements.customModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCustomModal() {
  elements.customModal.classList.remove('active');
  document.body.style.overflow = '';
  activeCustomDurian = null;
}

function updateCustomModalPrice() {
  if (!activeCustomDurian) return;
  const price = activeCustomDurian.pricePerKg * currentCustomWeight * currentCustomQty;
  elements.customModalTotalPrice.textContent = `฿${price.toLocaleString()}`;
}

// ==========================================================================
// STATEFUL CART FUNCTIONS
// ==========================================================================
function addCartItem(newItem) {
  // Check if item configurations already exist
  const existingIdx = cart.findIndex(item => item.id === newItem.id);
  if (existingIdx > -1) {
    cart[existingIdx].qty += newItem.qty;
    cart[existingIdx].totalPrice = cart[existingIdx].pricePerKg * cart[existingIdx].weight * cart[existingIdx].qty;
  } else {
    cart.push(newItem);
  }
  
  updateCartUI();
}

function removeCartItem(itemId) {
  cart = cart.filter(item => item.id !== itemId);
  updateCartUI();
}

function adjustCartItemQty(itemId, amount) {
  const idx = cart.findIndex(item => item.id === itemId);
  if (idx > -1) {
    cart[idx].qty += amount;
    if (cart[idx].qty <= 0) {
      cart = cart.filter(item => item.id !== itemId);
    } else {
      cart[idx].totalPrice = cart[idx].pricePerKg * cart[idx].weight * cart[idx].qty;
    }
    updateCartUI();
  }
}

function updateCartUI() {
  // Update badge count
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  elements.cartBadgeCount.textContent = totalQty;
  
  // Render Cart Item List
  elements.cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    elements.cartItemsContainer.innerHTML = `
      <div class="cart-empty-message">
        <i class="fa-solid fa-basket-shopping cart-empty-icon"></i>
        <div>
          <h4>ตะกร้าสินค้ายังว่างอยู่</h4>
          <p style="font-size: 0.8rem; opacity: 0.6; margin-top: 4px;">เลือกทุเรียนที่คุณชื่นชอบลงในตะกร้าได้เลย!</p>
        </div>
      </div>
    `;
    elements.cartSubtotalPrice.textContent = '฿0.00';
    elements.checkoutStartBtn.disabled = true;
    return;
  }

  cart.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'cart-item';
    itemCard.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        <div class="cart-item-customs">
          <span>${item.ripeness}</span>
          <span>${item.weight} กก.</span>
        </div>
        <div class="cart-item-price-wrapper">
          <div class="qty-control" style="transform: scale(0.85); origin: left center; border-color: rgba(255,255,255,0.05);">
            <button class="qty-btn" onclick="adjustCartItemQty('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="adjustCartItemQty('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
          </div>
          <span class="cart-item-price">฿${item.totalPrice.toLocaleString()}</span>
        </div>
      </div>
      <div class="cart-item-actions">
        <button class="cart-item-remove" onclick="removeCartItem('${item.id}')" aria-label="ลบสินค้าออก">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;
    elements.cartItemsContainer.appendChild(itemCard);
  });

  // Calculate Net totals
  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  elements.cartSubtotalPrice.textContent = `฿${subtotal.toLocaleString()}`;
  elements.checkoutStartBtn.disabled = false;
}

// Global actions exposed to HTML buttons
window.adjustCartItemQty = function(itemId, amt) {
  adjustCartItemQty(itemId, amt);
};
window.removeCartItem = function(itemId) {
  removeCartItem(itemId);
};

function resetCart() {
  cart = [];
  updateCartUI();
}

// ==========================================================================
// CHECKOUT & BILLING LOGIC
// ==========================================================================
function openCheckoutModal() {
  // Hide Cart Sidebar
  elements.cartSidebar.classList.remove('active');
  
  // Bind order items summary
  elements.checkoutSummaryItems.innerHTML = '';
  cart.forEach(item => {
    const summary = document.createElement('div');
    summary.className = 'summary-item';
    summary.innerHTML = `
      <span>${item.name} (${item.ripeness}, ${item.weight} กก.) x ${item.qty}</span>
      <span style="font-family: var(--font-display); font-weight: 500;">฿${item.totalPrice.toLocaleString()}</span>
    `;
    elements.checkoutSummaryItems.appendChild(summary);
  });

  const sumTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  // Free delivery on orders >= 2500, else 150 chilled transport
  const deliveryFee = sumTotal >= 2500 ? 0 : 150;
  const grandTotal = sumTotal + deliveryFee;

  elements.checkoutSumTotal.textContent = `฿${sumTotal.toLocaleString()}`;
  elements.checkoutDeliveryFee.textContent = deliveryFee === 0 ? 'ส่งฟรี!' : `฿${deliveryFee}`;
  elements.checkoutGrandTotal.textContent = `฿${grandTotal.toLocaleString()}`;

  // Reset display views
  elements.checkoutMainView.style.display = 'contents';
  elements.orderSuccessView.style.display = 'none';
  elements.deliveryInfoForm.reset();

  elements.checkoutModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  elements.checkoutModal.classList.remove('active');
  document.body.style.overflow = '';
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  
  // Extract shipping info
  const name = document.getElementById('shipping-name').value;
  const phone = document.getElementById('shipping-phone').value;
  const address = document.getElementById('shipping-address').value;
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
  const paymentText = paymentMethod === 'promptpay' ? 'โอนจ่ายพร้อมเพย์' : 'เก็บเงินปลายทาง (COD)';

  const sumTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const deliveryFee = sumTotal >= 2500 ? 0 : 150;
  const grandTotal = sumTotal + deliveryFee;
  
  const orderId = 'DR' + Math.floor(Math.random() * 900000 + 100000);
  const currentDate = new Date().toLocaleString('th-TH');

  // Build beautiful ASCII receipt in Courier font
  let itemsBillHtml = '';
  cart.forEach(item => {
    const text = `${item.name} (${item.ripeness}, ${item.weight}kg)`;
    itemsBillHtml += `
<div class="receipt-row">
  <span>${text} x ${item.qty}</span>
  <span>฿${item.totalPrice.toLocaleString()}</span>
</div>`;
  });

  const receiptHtml = `
<div class="receipt-header">
  <div class="receipt-logo"><i class="fa-solid fa-crown"></i> DURIAN ROYALE</div>
  <p style="font-size: 0.75rem; margin-top: 4px; opacity: 0.8;">ใบเสร็จสั่งซื้อทุเรียนพรีเมียมอย่างเป็นทางการ</p>
</div>
<div class="receipt-row">
  <span>เลขที่คำสั่งซื้อ:</span>
  <span><strong>#${orderId}</strong></span>
</div>
<div class="receipt-row">
  <span>วันที่สั่งซื้อ:</span>
  <span>${currentDate}</span>
</div>
<div class="receipt-divider"></div>
<div style="font-weight: 600; margin-bottom: 8px;">รายการสินค้า:</div>
${itemsBillHtml}
<div class="receipt-divider"></div>
<div class="receipt-row">
  <span>ราคารวมทุเรียน:</span>
  <span>฿${sumTotal.toLocaleString()}</span>
</div>
<div class="receipt-row">
  <span>ค่าขนส่งแช่เย็น:</span>
  <span>${deliveryFee === 0 ? 'ส่งฟรี!' : `฿${deliveryFee}`}</span>
</div>
<div class="receipt-row" style="font-weight: 700; font-size: 1rem; margin-top: 6px;">
  <span>ยอดสุทธิชำระจริง:</span>
  <span>฿${grandTotal.toLocaleString()}</span>
</div>
<div class="receipt-divider"></div>
<div style="font-weight: 600; margin-bottom: 4px;">ข้อมูลการจัดส่ง:</div>
<div style="font-size: 0.75rem; opacity: 0.9;">
  <div><strong>คุณ:</strong> ${name} (${phone})</div>
  <div style="margin-top: 2px;"><strong>ที่อยู่:</strong> ${address}</div>
  <div style="margin-top: 2px;"><strong>ชำระด้วย:</strong> ${paymentText}</div>
</div>
<div class="receipt-divider"></div>
<div style="text-align: center; font-size: 0.75rem; font-weight: 600; color: #0a2f1d; margin-top: 10px;">
  *** ขอบคุณที่อุดหนุนทุเรียนราชวงศ์ ***
</div>
  `;

  elements.generatedReceipt.innerHTML = receiptHtml;
  
  // Transition views
  elements.checkoutMainView.style.display = 'none';
  elements.orderSuccessView.style.display = 'flex';
}

// ==========================================================================
// QUIZ FLOW AND MATCHING ALGORITHM
// ==========================================================================
let quizAnswers = {};
let currentQuizStep = 0;

function setupQuiz() {
  elements.startQuizBtn.addEventListener('click', () => {
    elements.quizIntroView.style.display = 'none';
    showQuizStep(0);
  });

  // Handle Option selection
  const options = document.querySelectorAll('.option-btn');
  options.forEach(opt => {
    opt.addEventListener('click', (e) => {
      const qNum = parseInt(opt.dataset.question);
      const val = opt.dataset.value;
      
      // Store answer
      quizAnswers[`q${qNum}`] = val;
      
      // visual select
      const parentNode = opt.parentNode;
      parentNode.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
      opt.classList.add('selected');
      
      // Go to next step after subtle delay
      setTimeout(() => {
        const nextStep = currentQuizStep + 1;
        if (nextStep < elements.quizCards.length) {
          showQuizStep(nextStep);
        } else {
          calculateQuizResult();
        }
      }, 350);
    });
  });

  // Restart Quiz
  elements.restartQuizBtn.addEventListener('click', () => {
    quizAnswers = {};
    elements.quizResultView.classList.remove('active');
    
    // Clear selection
    options.forEach(btn => btn.classList.remove('selected'));
    
    elements.quizIntroView.style.display = 'flex';
  });

  // Direct purchase recommended product from result
  elements.buyRecommendedBtn.addEventListener('click', () => {
    const recommendedId = elements.buyRecommendedBtn.dataset.recommended;
    elements.quizResultView.classList.remove('active');
    elements.quizIntroView.style.display = 'flex'; // Reset quiz behind modal
    
    // Smooth scroll to catalog and trigger popup custom modal
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      openCustomModal(recommendedId);
    }, 800);
  });
}

function showQuizStep(stepIdx) {
  currentQuizStep = stepIdx;
  
  // Hide all cards
  elements.quizCards.forEach(c => c.classList.remove('active'));
  elements.quizResultView.classList.remove('active');
  elements.quizIntroView.style.display = 'none';

  // Show active
  elements.quizCards[stepIdx].classList.add('active');
}

function calculateQuizResult() {
  elements.quizCards.forEach(c => c.classList.remove('active'));
  
  // Basic recommendation algorithm scoring matrix
  const scores = {
    monthong: 0,
    kanyao: 0,
    chanee: 0,
    puangmanee: 0,
    blackthorn: 0
  };

  // Q1 Texture: crispy, creamy, dry, soft
  const q1 = quizAnswers.q1;
  if (q1 === 'crispy') {
    scores.monthong += 3;
    scores.puangmanee += 2;
  } else if (q1 === 'creamy') {
    scores.kanyao += 3;
    scores.blackthorn += 3;
    scores.chanee += 2;
  } else if (q1 === 'dry') {
    scores.monthong += 3;
    scores.blackthorn += 2;
  } else if (q1 === 'soft') {
    scores.chanee += 3;
    scores.kanyao += 2;
  }

  // Q2 Sweetness: moderate, rich, bitter, extreme
  const q2 = quizAnswers.q2;
  if (q2 === 'moderate') {
    scores.kanyao += 3;
    scores.monthong += 2;
  } else if (q2 === 'rich') {
    scores.monthong += 3;
    scores.blackthorn += 3;
    scores.puangmanee += 2;
  } else if (q2 === 'bitter') {
    scores.blackthorn += 4;
  } else if (q2 === 'extreme') {
    scores.puangmanee += 4;
    scores.chanee += 3;
  }

  // Q3 Aroma: mild, medium, strong
  const q3 = quizAnswers.q3;
  if (q3 === 'mild') {
    scores.monthong += 3;
    scores.kanyao += 2;
  } else if (q3 === 'medium') {
    scores.blackthorn += 3;
    scores.puangmanee += 3;
    scores.monthong += 1;
  } else if (q3 === 'strong') {
    scores.chanee += 4;
    scores.kanyao += 2;
  }

  // Q4 Choice: popular, unique, luxury
  const q4 = quizAnswers.q4;
  if (q4 === 'popular') {
    scores.monthong += 4;
    scores.chanee += 2;
  } else if (q4 === 'unique') {
    scores.puangmanee += 4;
    scores.chanee += 2;
  } else if (q4 === 'luxury') {
    scores.blackthorn += 4;
    scores.kanyao += 4;
  }

  // Find max score
  let recommendedId = 'monthong';
  let maxScore = -1;
  for (const id in scores) {
    if (scores[id] > maxScore) {
      maxScore = scores[id];
      recommendedId = id;
    }
  }

  const recommendedDurian = DURIANS.find(p => p.id === recommendedId);

  // Bind result content
  elements.resultDurianImg.src = recommendedDurian.img;
  elements.resultDurianName.textContent = recommendedDurian.name;
  elements.resultDurianDesc.textContent = recommendedDurian.description;
  elements.buyRecommendedBtn.dataset.recommended = recommendedId;

  // Show result
  elements.quizResultView.classList.add('active');
}

// ==========================================================================
// DYNAMIC REVIEW SYSTEM LOGIC
// ==========================================================================
function renderReviews() {
  elements.reviewsListContainer.innerHTML = '';
  
  REVIEWS.forEach(rev => {
    const card = document.createElement('div');
    card.className = 'review-card bg-glass';
    
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= rev.rating) {
        stars += '<i class="fa-solid fa-star"></i>';
      } else {
        stars += '<i class="fa-regular fa-star"></i>';
      }
    }

    // First letter for avatar
    const firstLetter = rev.name.replace('คุณ', '').trim().charAt(0) || 'D';

    card.innerHTML = `
      <div class="review-meta">
        <div class="review-avatar">${firstLetter}</div>
        <div class="review-user-info">
          <h4>${rev.name}</h4>
          <p>${rev.location} • <span style="opacity: 0.7;">${rev.date || 'เมื่อสักครู่'}</span></p>
        </div>
      </div>
      <div class="review-rating">${stars}</div>
      <p class="review-text">${rev.text}</p>
    `;
    elements.reviewsListContainer.appendChild(card);
  });
}

function setupReviewForm() {
  const stars = elements.starRatingSelector.querySelectorAll('span');
  
  // Highlight stars on hover
  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      const val = parseInt(star.dataset.rating);
      highlightStars(val);
    });

    star.addEventListener('mouseout', () => {
      highlightStars(selectedReviewRating);
    });

    star.addEventListener('click', () => {
      selectedReviewRating = parseInt(star.dataset.rating);
      highlightStars(selectedReviewRating);
    });
  });

  function highlightStars(val) {
    stars.forEach(s => {
      const sVal = parseInt(s.dataset.rating);
      if (sVal <= val) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
  }

  // Set default highlight
  highlightStars(selectedReviewRating);

  // Form submission
  elements.addReviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('review-name').value;
    const location = document.getElementById('review-location').value;
    const text = document.getElementById('review-text').value;

    const newReview = {
      id: REVIEWS.length + 1,
      name: name.startsWith('คุณ') ? name : 'คุณ' + name,
      location: location,
      rating: selectedReviewRating,
      text: text,
      date: 'เมื่อสักครู่'
    };

    // Prepend to database
    REVIEWS.unshift(newReview);
    
    // Re-render reviews
    renderReviews();
    
    // Reset Form
    elements.addReviewForm.reset();
    selectedReviewRating = 5;
    highlightStars(5);

    alert('ขอบคุณสำหรับความคิดเห็นของคุณครับ! รีวิวของคุณได้รับการเผยแพร่แล้ว');
  });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
