import { COUPONS, PRODUCTS, formatCurrency, getProductById } from './data.js';

const CART_KEY = 'lumora_cart';
const COUPON_KEY = 'lumora_coupon';
const ORDERS_KEY = 'lumora_orders';

export function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartUI();
}

export function getActiveCoupon() {
  try {
    const code = localStorage.getItem(COUPON_KEY);
    if (!code) return null;
    return COUPONS[code.toUpperCase()] || null;
  } catch {
    return null;
  }
}

export function applyCoupon(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    return { ok: false, message: 'Please enter a coupon code.' };
  }
  const coupon = COUPONS[code];
  if (!coupon) {
    return { ok: false, message: 'Invalid code. Try WELCOME10 or LUMORA15.' };
  }
  localStorage.setItem(COUPON_KEY, coupon.code);
  updateCartUI();
  return { ok: true, coupon, message: `${coupon.label} (${coupon.code}) applied.` };
}

export function removeCoupon() {
  localStorage.removeItem(COUPON_KEY);
  updateCartUI();
}

export function makeItemKey(id, color, size) {
  return `${id}__${color}__${size}`;
}

export function addToCart(productId, color, size, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return null;

  const chosenColor = color || product.colors[0];
  const chosenSize = size || product.sizes[0];
  const qty = Math.max(1, Math.min(20, parseInt(quantity, 10) || 1));

  const cart = getCart();
  const key = makeItemKey(product.id, chosenColor, chosenSize);
  const existing = cart.find((item) => item.key === key);

  if (existing) {
    existing.quantity = Math.min(20, existing.quantity + qty);
  } else {
    cart.push({
      key,
      id: product.id,
      color: chosenColor,
      size: chosenSize,
      quantity: qty,
    });
  }

  saveCart(cart);
  return { product, color: chosenColor, size: chosenSize, quantity: qty };
}

export function updateCartQty(key, nextQty) {
  const cart = getCart();
  const qty = parseInt(nextQty, 10);
  if (Number.isNaN(qty) || qty <= 0) {
    removeCartItem(key);
    return;
  }
  const target = cart.find((item) => item.key === key);
  if (target) {
    target.quantity = Math.min(20, qty);
    saveCart(cart);
  }
}

export function removeCartItem(key) {
  const cart = getCart().filter((item) => item.key !== key);
  saveCart(cart);
}

export function clearCart() {
  localStorage.removeItem(CART_KEY);
  localStorage.removeItem(COUPON_KEY);
  updateCartUI();
}

export function getCartDetails() {
  const rawItems = getCart();
  return rawItems
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return null;
      return {
        ...entry,
        product,
        lineTotal: product.price * entry.quantity,
      };
    })
    .filter(Boolean);
}

export function getCartSummary(shippingMethod = 'standard') {
  const items = getCartDetails();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);

  const coupon = getActiveCoupon();
  const discount = coupon ? Number((subtotal * coupon.discountRate).toFixed(2)) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  let shipping = 0;
  if (subtotal > 0) {
    if (shippingMethod === 'express') {
      shipping = 18;
    } else {
      shipping = discountedSubtotal >= 100 ? 0 : 10;
    }
  }

  const total = Number((discountedSubtotal + shipping).toFixed(2));

  return {
    items,
    itemCount,
    subtotal,
    coupon,
    discount,
    shipping,
    total,
    freeShippingRemaining: Math.max(0, 100 - discountedSubtotal),
  };
}

export function getOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function buildThumbImg(product) {
  const focus = product.focus || { pos: 'center', scale: 1, origin: 'center' };
  return `
    <div class="media-frame media-frame--1-1" style="height:100%;">
      <img
        src="${product.image}"
        alt="${product.name}"
        referrerpolicy="no-referrer"
        style="--focus-pos:${focus.pos};--focus-scale:${focus.scale};--focus-origin:${focus.origin};"
        onerror="this.closest('.media-frame').classList.add('is-broken')"
      />
      <div class="media-fallback">LUMORA</div>
    </div>
  `;
}

export function renderCartDrawer() {
  const bodyEl = document.getElementById('cart-drawer-body');
  const footerEl = document.getElementById('cart-drawer-footer');
  const shippingNoteEl = document.getElementById('cart-shipping-note');
  if (!bodyEl || !footerEl) return;

  const summary = getCartSummary('standard');

  if (shippingNoteEl) {
    if (summary.itemCount === 0) {
      shippingNoteEl.textContent = 'Complimentary shipping on orders over $100';
    } else if (summary.freeShippingRemaining === 0) {
      shippingNoteEl.textContent = 'You unlocked complimentary standard shipping.';
    } else {
      shippingNoteEl.textContent = `Add ${formatCurrency(summary.freeShippingRemaining)} more for complimentary shipping.`;
    }
  }

  if (summary.items.length === 0) {
    bodyEl.innerHTML = `
      <div class="empty-state">
        <h3>Your bag is empty</h3>
        <p>Explore our seasonal essentials and add pieces you love.</p>
        <a href="/shop.html" class="btn btn--primary btn--sm">Shop Collection</a>
      </div>
    `;
    footerEl.hidden = true;
    return;
  }

  footerEl.hidden = false;
  bodyEl.innerHTML = summary.items
    .map(
      (item) => `
      <div class="cart-item-row" data-cart-key="${item.key}">
        <a href="/product.html?id=${item.product.id}" class="cart-item-thumb">
          ${buildThumbImg(item.product)}
        </a>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <a href="/product.html?id=${item.product.id}" class="cart-item-name">${item.product.name}</a>
            <span class="tabular-nums" style="font-size:0.875rem;font-weight:500;">${formatCurrency(item.lineTotal)}</span>
          </div>
          <span class="cart-item-variant">${item.color} · Size ${item.size}</span>
          <div class="cart-item-bottom">
            <div class="qty-stepper" aria-label="Quantity selector">
              <button type="button" data-cart-dec="${item.key}" aria-label="Decrease quantity">-</button>
              <span class="tabular-nums">${item.quantity}</span>
              <button type="button" data-cart-inc="${item.key}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-link" data-cart-remove="${item.key}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  const subtotalEl = document.getElementById('cart-drawer-subtotal');
  if (subtotalEl) {
    subtotalEl.textContent = formatCurrency(summary.subtotal);
  }
}

export function renderCartPage() {
  const container = document.getElementById('cart-page-container');
  if (!container) return;

  const summary = getCartSummary('standard');

  if (summary.items.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Your shopping bag is currently empty</h3>
        <p>Discover timeless everyday essentials crafted for comfort and longevity.</p>
        <a href="/shop.html" class="btn btn--primary">Continue Shopping</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-table-wrap">
        ${summary.items
          .map(
            (item) => `
          <div class="cart-page-item" data-cart-key="${item.key}">
            <a href="/product.html?id=${item.product.id}" class="cart-page-thumb">
              ${buildThumbImg(item.product)}
            </a>
            <div class="cart-item-info">
              <span class="product-card-cat">${item.product.category}</span>
              <a href="/product.html?id=${item.product.id}" class="cart-item-name" style="font-size:1.05rem;">${item.product.name}</a>
              <span class="cart-item-variant">${item.color} · Size ${item.size} · ${formatCurrency(item.product.price)} each</span>
              <div style="display:flex;align-items:center;gap:1rem;margin-top:0.75rem;">
                <div class="qty-stepper" aria-label="Quantity selector">
                  <button type="button" data-cart-dec="${item.key}" aria-label="Decrease quantity">-</button>
                  <span class="tabular-nums">${item.quantity}</span>
                  <button type="button" data-cart-inc="${item.key}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="remove-link" data-cart-remove="${item.key}">Remove</button>
              </div>
            </div>
            <div class="tabular-nums" style="font-weight:500;font-size:1.05rem;text-align:right;">
              ${formatCurrency(item.lineTotal)}
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <aside class="summary-card" aria-label="Order summary">
        <h2 class="summary-title">Order Summary</h2>
        <div class="summary-row">
          <span>Subtotal (${summary.itemCount} ${summary.itemCount === 1 ? 'item' : 'items'})</span>
          <span>${formatCurrency(summary.subtotal)}</span>
        </div>
        ${
          summary.coupon
            ? `
          <div class="summary-row" style="color:var(--success);">
            <span>Discount (${summary.coupon.code})</span>
            <span>-${formatCurrency(summary.discount)}</span>
          </div>`
            : ''
        }
        <div class="summary-row">
          <span>Estimated Shipping</span>
          <span>${summary.shipping === 0 ? 'Complimentary' : formatCurrency(summary.shipping)}</span>
        </div>

        ${
          summary.coupon
            ? `
          <div class="coupon-active-pill">
            <span>Code <strong>${summary.coupon.code}</strong> applied</span>
            <button type="button" id="remove-coupon-btn" class="remove-link">Remove</button>
          </div>`
            : `
          <form id="cart-coupon-form" class="coupon-form" novalidate>
            <label for="coupon-code-input" class="sr-only">Coupon code</label>
            <input id="coupon-code-input" type="text" class="field-input" placeholder="Promo code (WELCOME10 or LUMORA15)" />
            <button type="submit" class="btn btn--secondary btn--sm">Apply</button>
          </form>
          <p id="coupon-feedback" class="form-feedback" style="margin-top:-0.5rem;margin-bottom:0.75rem;"></p>
        `
        }

        <div class="summary-row summary-row--total">
          <span>Total</span>
          <span>${formatCurrency(summary.total)}</span>
        </div>

        <a href="/checkout.html" class="btn btn--primary btn--full" style="margin-top:0.5rem;">Proceed to Checkout</a>
        <a href="/shop.html" class="btn btn--secondary btn--full" style="margin-top:0.65rem;">Continue Shopping</a>
      </aside>
    </div>
  `;

  const couponForm = document.getElementById('cart-coupon-form');
  if (couponForm) {
    couponForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('coupon-code-input');
      const feedback = document.getElementById('coupon-feedback');
      const res = applyCoupon(input ? input.value : '');
      if (feedback) {
        feedback.textContent = res.message;
        feedback.className = `form-feedback ${res.ok ? 'is-success' : 'is-error'}`;
      }
    });
  }

  const removeCouponBtn = document.getElementById('remove-coupon-btn');
  if (removeCouponBtn) {
    removeCouponBtn.addEventListener('click', () => removeCoupon());
  }
}

export function updateCartCounters() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach((el) => {
    el.textContent = String(count);
    el.classList.toggle('is-empty', count === 0);
  });
}

export function updateCartUI() {
  updateCartCounters();
  renderCartDrawer();
  renderCartPage();
}

export function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  renderCartDrawer();
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

export function bindCartEvents() {
  document.addEventListener('click', (e) => {
    const incBtn = e.target.closest('[data-cart-inc]');
    if (incBtn) {
      const key = incBtn.getAttribute('data-cart-inc');
      const item = getCart().find((i) => i.key === key);
      if (item) updateCartQty(key, item.quantity + 1);
      return;
    }

    const decBtn = e.target.closest('[data-cart-dec]');
    if (decBtn) {
      const key = decBtn.getAttribute('data-cart-dec');
      const item = getCart().find((i) => i.key === key);
      if (item) updateCartQty(key, item.quantity - 1);
      return;
    }

    const remBtn = e.target.closest('[data-cart-remove]');
    if (remBtn) {
      const key = remBtn.getAttribute('data-cart-remove');
      removeCartItem(key);
    }
  });
}
