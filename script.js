document.addEventListener('DOMContentLoaded', () => {
  // ================= MOBILE MENU TOGGLE =================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');

      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // ================= ACTIVE LINK ON SCROLL =================
  const sections = document.querySelectorAll('section[id], footer[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) { link.classList.add('active'); } }); } }); });  // ================= SHOPPING CART FUNCTIONALITY ================= let cart = [];  const cartDrawer = document.getElementById('cartDrawer'); const cartOverlay = document.getElementById('cartOverlay'); const openCartBtn = document.getElementById('openCartBtn'); const closeCartBtn = document.getElementById('closeCartBtn'); const cartItemsContainer = document.getElementById('cartItems'); const cartCountEl = document.getElementById('cartCount'); const cartTotalEl = document.getElementById('cartTotal'); const checkoutBtn = document.getElementById('checkoutBtn'); const toastEl = document.getElementById('toast');  function openCart() { cartDrawer.classList.add('open'); cartOverlay.classList.add('open'); }  function closeCart() { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('open'); }  openCartBtn.addEventListener('click', openCart); closeCartBtn.addEventListener('click', closeCart); cartOverlay.addEventListener('click', closeCart);  function showToast(message) { toastEl.textContent = message; toastEl.classList.add('show'); setTimeout(() => { toastEl.classList.remove('show'); }, 2400); }  function renderCart() { const totalQty = cart.reduce((sum, item) => sum + item.qty, 0); const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);  cartCountEl.textContent = totalQty; cartTotalEl.textContent = `฿${totalPrice.toLocaleString()}`;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="empty-cart">ยังไม่มีสินค้าในตะกร้า</p>';
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map(
        (item, index) => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" />
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>฿${item.price.toLocaleString()}</p>
            <div class="cart-qty-controls">
              <button class="qty-btn" data-action="decrease" data-index="${index}">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-action="increase" data-index="${index}">+</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  // เพิ่มสินค้าลงตะกร้า
  document.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      const img = btn.dataset.img;

      const existing = cart.find((item) => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, img, qty: 1 });
      }

      renderCart();
      showToast(`เพิ่ม "${name}" ลงตะกร้าแล้ว`);
    });
  });

  // เพิ่ม/ลดจำนวนสินค้าในตะกร้า
  cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;

    const index = Number(btn.dataset.index);
    const action = btn.dataset.action;

    if (action === 'increase') {
      cart[index].qty += 1;
    } else if (action === 'decrease') {
      cart[index].qty -= 1;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
    }

    renderCart();
  });

  // ยืนยันการสั่งซื้อ
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('กรุณาเลือกสินค้าลงตะกร้าก่อนสั่งซื้อ');
      return;
    }

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    alert(
      `ขอบคุณที่สั่งซื้อสินค้ากับ PIXEL HUB!\nยอดชำระทั้งหมด: ฿${totalPrice.toLocaleString()}\nทีมงานจะติดต่อกลับเพื่อยืนยันคำสั่งซื้อโดยเร็วที่สุด`
    );
    cart = [];
    renderCart();
    closeCart();
  });
});