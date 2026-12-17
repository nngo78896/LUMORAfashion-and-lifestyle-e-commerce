import { formatCurrency } from './data.js';
import { clearCart, getCartSummary, saveOrder } from './cart.js';

export function initCheckoutPage(showToast) {
  const form = document.getElementById('checkout-form');
  const layoutEl = document.getElementById('checkout-main-layout');
  const summaryEl = document.getElementById('checkout-order-summary');
  const confirmationEl = document.getElementById('checkout-confirmation');
  if (!form || !summaryEl) return;

  let shippingMethod = 'standard';
  let paymentMethod = 'cod';

  function renderOrderSummary() {
    const summary = getCartSummary(shippingMethod);

    if (summary.items.length === 0) {
      if (layoutEl) {
        layoutEl.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h3>Your bag is empty</h3>
            <p>Add items to your bag before proceeding to checkout.</p>
            <a href="/shop.html" class="btn btn--primary">Return to Shop</a>
          </div>
        `;
      }
      return;
    }

    summaryEl.innerHTML = `
      <h2 class="summary-title">Order Summary</h2>
      <div style="margin-bottom:1.25rem;">
        ${summary.items
          .map(
            (item) => `
          <div class="summary-row" style="align-items:flex-start;gap:0.75rem;">
            <div>
              <span style="display:block;font-weight:500;">${item.product.name} × ${item.quantity}</span>
              <span style="font-size:0.75rem;color:var(--text-secondary);">${item.color} · Size ${item.size}</span>
            </div>
            <span>${formatCurrency(item.lineTotal)}</span>
          </div>
        `
          )
          .join('')}
      </div>

      <div style="border-top:1px solid var(--border-color);padding-top:1rem;">
        <div class="summary-row">
          <span>Subtotal</span>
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
          <span>Shipping (${shippingMethod === 'express' ? 'Express' : 'Standard'})</span>
          <span>${summary.shipping === 0 ? 'Complimentary' : formatCurrency(summary.shipping)}</span>
        </div>
        <div class="summary-row summary-row--total">
          <span>Total</span>
          <span>${formatCurrency(summary.total)}</span>
        </div>
      </div>
    `;
  }

  renderOrderSummary();

  // Shipping method toggle
  form.querySelectorAll('input[name="shippingMethod"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      shippingMethod = e.target.value;
      renderOrderSummary();
    });
  });

  // Payment method toggle
  const cardDemoBox = document.getElementById('simulated-card-notice');
  form.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      paymentMethod = e.target.value;
      if (cardDemoBox) {
        cardDemoBox.hidden = paymentMethod !== 'card_demo';
      }
    });
  });

  function setError(fieldId, msg) {
    const input = document.getElementById(fieldId);
    const errEl = document.getElementById(`err-${fieldId}`);
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
    if (errEl) errEl.textContent = msg || '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const summary = getCartSummary(shippingMethod);
    if (summary.items.length === 0) return;

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const postalCode = document.getElementById('postalCode').value.trim();
    const country = document.getElementById('country').value.trim();

    let valid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.length < 2) {
      setError('fullName', 'Please enter your full name.');
      valid = false;
    } else setError('fullName', '');

    if (!emailPattern.test(email)) {
      setError('email', 'Please enter a valid email address.');
      valid = false;
    } else setError('email', '');

    if (phone.replace(/\D/g, '').length < 7) {
      setError('phone', 'Please enter a valid phone number.');
      valid = false;
    } else setError('phone', '');

    if (address.length < 5) {
      setError('address', 'Please enter your street address.');
      valid = false;
    } else setError('address', '');

    if (city.length < 2) {
      setError('city', 'Please enter your city.');
      valid = false;
    } else setError('city', '');

    if (postalCode.length < 3) {
      setError('postalCode', 'Please enter a valid postal code.');
      valid = false;
    } else setError('postalCode', '');

    if (country.length < 2) {
      setError('country', 'Please select or enter a country.');
      valid = false;
    } else setError('country', '');

    if (!valid) {
      if (showToast) showToast('Please complete all required checkout fields.');
      return;
    }

    const orderNumber = `LM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const orderRecord = {
      orderNumber,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      customer: { fullName, email, phone, address, city, postalCode, country },
      shippingMethod,
      paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : 'Simulated Card Payment (Demo)',
      items: summary.items.map((item) => ({
        name: item.product.name,
        color: item.color,
        size: item.size,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
      })),
      subtotal: summary.subtotal,
      discount: summary.discount,
      shipping: summary.shipping,
      total: summary.total,
    };

    saveOrder(orderRecord);
    clearCart();

    if (layoutEl) layoutEl.hidden = true;
    if (confirmationEl) {
      confirmationEl.hidden = false;
      confirmationEl.innerHTML = `
        <div class="order-confirmation-box">
          <div class="benefit-icon" style="margin-inline:auto;margin-bottom:1rem;">
            <i data-lucide="check"></i>
          </div>
          <span class="section-kicker">Order Confirmed</span>
          <h2 class="section-title" style="margin-bottom:0.5rem;">Thank you, ${fullName}</h2>
          <p style="color:var(--text-secondary);max-width:44ch;margin-inline:auto;">
            We are preparing your LUMORA pieces. A confirmation summary has been recorded for <strong>${email}</strong>.
          </p>
          <div class="order-number-line">Order ${orderNumber}</div>

          <div class="confirmation-items">
            ${orderRecord.items
              .map(
                (it) => `
              <div class="confirmation-row">
                <span>${it.name} (${it.color}, ${it.size}) × ${it.quantity}</span>
                <span>${formatCurrency(it.lineTotal)}</span>
              </div>
            `
              )
              .join('')}
            <div class="confirmation-row" style="margin-top:0.75rem;padding-top:0.75rem;border-top:1px solid var(--border-color);color:var(--text-secondary);">
              <span>Payment Method</span>
              <span>${orderRecord.paymentMethod}</span>
            </div>
            <div class="confirmation-row" style="font-weight:600;margin-top:0.35rem;">
              <span>Total Paid / Due</span>
              <span>${formatCurrency(orderRecord.total)}</span>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;">
            <a href="/shop.html" class="btn btn--primary">Continue Shopping</a>
            <a href="/index.html" class="btn btn--secondary">Back to Home</a>
          </div>
        </div>
      `;
      if (window.lumoraRefreshIcons) window.lumoraRefreshIcons();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (showToast) showToast(`Order ${orderNumber} confirmed.`);
  });
}
