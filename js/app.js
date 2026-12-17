import {
  createIcons,
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Plus,
  Minus,
  Trash2,
  Check,
  ShieldCheck,
  Truck,
  RefreshCw,
  SlidersHorizontal,
  Star,
  ZoomIn,
  Tag,
  Lock,
} from 'lucide';

import { PRODUCTS, formatCurrency } from './data.js';
import {
  bindCartEvents,
  closeCartDrawer,
  getOrders,
  openCartDrawer,
  updateCartUI,
} from './cart.js';
import { renderWishlistPage, updateWishlistUI } from './wishlist.js';
import {
  bindProductCardActions,
  initHomepage,
  initProductDetailPage,
  initShopPage,
} from './products.js';
import { initCheckoutPage } from './checkout.js';

const MEMBER_KEY = 'lumora_member';
const NEWSLETTER_KEY = 'lumora_newsletter';

const ICONS = {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Plus,
  Minus,
  Trash2,
  Check,
  ShieldCheck,
  Truck,
  RefreshCw,
  SlidersHorizontal,
  Star,
  ZoomIn,
  Tag,
  Lock,
};

export function refreshIcons() {
  createIcons({ icons: ICONS });
}

window.lumoraRefreshIcons = refreshIcons;

export function showToast(message) {
  let region = document.getElementById('toast-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'toast-region';
    region.className = 'toast-region';
    region.setAttribute('aria-live', 'polite');
    document.body.appendChild(region);
  }
  const toast = document.createElement('div');
  toast.className = 'toast toast--success';
  toast.textContent = message;
  region.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
    setTimeout(() => toast.remove(), 200);
  }, 3000);
}

function mountGlobalOverlays() {
  if (document.getElementById('cart-drawer')) return;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <!-- Search Overlay -->
    <div id="search-overlay" class="search-overlay" aria-hidden="true">
      <div class="search-panel" role="dialog" aria-modal="true" aria-label="Search products">
        <div class="container">
          <div class="search-form-row">
            <i data-lucide="search" style="width:20px;height:20px;color:var(--text-secondary);"></i>
            <label for="global-search-input" class="sr-only">Search LUMORA catalog</label>
            <input
              id="global-search-input"
              type="search"
              class="search-input-field"
              placeholder="Search linen shirts, totes, sneakers..."
              autocomplete="off"
            />
            <button type="button" id="close-search-btn" class="icon-btn" aria-label="Close search">
              <i data-lucide="x"></i>
            </button>
          </div>
          <div id="global-search-results"></div>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-drawer" class="mobile-drawer" aria-hidden="true">
      <div class="drawer-backdrop" data-close-mobile-menu></div>
      <nav class="mobile-drawer-panel" aria-label="Mobile navigation">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span class="brand-logo" style="font-size:1.3rem;">LUMORA</span>
            <button type="button" class="icon-btn" data-close-mobile-menu aria-label="Close menu">
              <i data-lucide="x"></i>
            </button>
          </div>
          <div class="mobile-nav-list">
            <a href="/index.html" class="mobile-nav-link">Home</a>
            <a href="/shop.html" class="mobile-nav-link">Shop All</a>
            <a href="/index.html#collections" class="mobile-nav-link" data-close-mobile-menu>Collections</a>
            <a href="/index.html#about" class="mobile-nav-link" data-close-mobile-menu>About</a>
            <a href="/index.html#contact" class="mobile-nav-link" data-close-mobile-menu>Contact</a>
            <a href="/wishlist.html" class="mobile-nav-link">Wishlist</a>
            <a href="/cart.html" class="mobile-nav-link">Shopping Bag</a>
          </div>
        </div>
        <p style="font-size:0.75rem;color:var(--text-secondary);">Style That Speaks For You.</p>
      </nav>
    </div>

    <!-- Shopping Cart Slide-Over Drawer -->
    <div id="cart-drawer" class="cart-drawer" aria-hidden="true">
      <div class="drawer-backdrop" data-close-cart></div>
      <aside class="cart-drawer-panel" role="dialog" aria-modal="true" aria-label="Shopping Bag">
        <div class="drawer-header">
          <h2 class="drawer-title">Shopping Bag</h2>
          <button type="button" class="icon-btn" data-close-cart aria-label="Close shopping bag">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div id="cart-shipping-note" class="drawer-shipping-note">Complimentary shipping on orders over $100</div>
        <div id="cart-drawer-body" class="drawer-body"></div>
        <div id="cart-drawer-footer" class="drawer-footer">
          <div class="drawer-subtotal-row">
            <span>Subtotal</span>
            <span id="cart-drawer-subtotal" class="tabular-nums">$0</span>
          </div>
          <p class="drawer-footer-note">Shipping and promo codes calculated at checkout.</p>
          <div class="drawer-actions">
            <a href="/cart.html" class="btn btn--secondary btn--sm">View Bag</a>
            <a href="/checkout.html" class="btn btn--primary btn--sm">Checkout</a>
          </div>
        </div>
      </aside>
    </div>

    <!-- Account Modal -->
    <div id="account-modal" class="modal-backdrop" aria-hidden="true">
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-label="Member Account">
        <div class="modal-head">
          <h2 class="modal-title">LUMORA Account</h2>
          <button type="button" class="icon-btn" id="close-account-btn" aria-label="Close account dialog">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div id="account-modal-body"></div>
      </div>
    </div>

    <!-- Back To Top -->
    <button type="button" id="back-to-top" class="back-to-top" aria-label="Back to top">
      <i data-lucide="arrow-up"></i>
    </button>
  `;
  document.body.appendChild(wrapper);
}

function initHeaderAndDrawers() {
  const header = document.querySelector('.site-header');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 480);
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile drawer
  const mobileDrawer = document.getElementById('mobile-drawer');
  document.querySelectorAll('[data-open-mobile-menu]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!mobileDrawer) return;
      mobileDrawer.classList.add('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  document.querySelectorAll('[data-close-mobile-menu]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!mobileDrawer) return;
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  // Cart drawer triggers
  document.querySelectorAll('[data-open-cart]').forEach((btn) => {
    btn.addEventListener('click', openCartDrawer);
  });
  document.querySelectorAll('[data-close-cart]').forEach((el) => {
    el.addEventListener('click', closeCartDrawer);
  });

  // Search overlay
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('global-search-input');
  const searchResults = document.getElementById('global-search-results');

  function renderLiveSearch(term) {
    if (!searchResults) return;
    const query = term.trim().toLowerCase();
    if (!query) {
      searchResults.innerHTML = '';
      return;
    }

    const matches = PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = `
        <div class="search-empty">
          No pieces matched "<strong>${term.replace(/</g, '&lt;')}</strong>".
          <a href="/shop.html" style="text-decoration:underline;margin-left:0.35rem;">View all products</a>
        </div>
      `;
      return;
    }

    searchResults.innerHTML = `
      <div class="search-results-grid">
        ${matches
          .slice(0, 8)
          .map((p) => {
            const focus = p.focus || { pos: 'center', scale: 1, origin: 'center' };
            return `
              <a href="/product.html?id=${p.id}" class="search-result-card">
                <div class="search-result-thumb">
                  <div class="media-frame media-frame--1-1" style="height:100%;">
                    <img
                      src="${p.image}"
                      alt="${p.name}"
                      referrerpolicy="no-referrer"
                      style="--focus-pos:${focus.pos};--focus-scale:${focus.scale};--focus-origin:${focus.origin};"
                    />
                  </div>
                </div>
                <div class="search-result-meta">
                  <span class="search-result-cat">${p.category}</span>
                  <span class="search-result-name">${p.name}</span>
                  <span class="search-result-price">${formatCurrency(p.price)}</span>
                </div>
              </a>
            `;
          })
          .join('')}
      </div>
      <div style="margin-top:1.25rem;text-align:right;">
        <a href="/shop.html?search=${encodeURIComponent(term.trim())}" class="section-link">
          View all ${matches.length} results in Shop <i data-lucide="arrow-right" style="width:14px;height:14px;"></i>
        </a>
      </div>
    `;
    refreshIcons();
  }

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add('is-open');
    searchOverlay.setAttribute('aria-hidden', 'false');
    if (searchInput) setTimeout(() => searchInput.focus(), 60);
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('is-open');
    searchOverlay.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-search]').forEach((btn) => {
    btn.addEventListener('click', openSearch);
  });

  const closeSearchBtn = document.getElementById('close-search-btn');
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);
  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderLiveSearch(e.target.value));
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        window.location.href = `/shop.html?search=${encodeURIComponent(searchInput.value.trim())}`;
      }
    });
  }

  // Account modal
  const accountModal = document.getElementById('account-modal');
  const accountBody = document.getElementById('account-modal-body');

  function renderAccountContent() {
    if (!accountBody) return;
    const savedMember = localStorage.getItem(MEMBER_KEY);
    const orders = getOrders();

    if (!savedMember) {
      accountBody.innerHTML = `
        <p style="font-size:0.875rem;color:var(--text-secondary);margin-bottom:1.25rem;">
          Sign in with your email to view saved orders and track recent LUMORA purchases on this device.
        </p>
        <form id="member-signin-form" novalidate>
          <div class="field-group">
            <label for="member-email" class="field-label">Email Address</label>
            <input id="member-email" type="email" class="field-input" placeholder="you@example.com" required />
            <span id="err-member-email" class="field-error"></span>
          </div>
          <button type="submit" class="btn btn--primary btn--full">Continue</button>
        </form>
      `;

      const signInForm = document.getElementById('member-signin-form');
      if (signInForm) {
        signInForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const emailEl = document.getElementById('member-email');
          const errEl = document.getElementById('err-member-email');
          const val = emailEl ? emailEl.value.trim() : '';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            if (errEl) errEl.textContent = 'Please enter a valid email address.';
            return;
          }
          localStorage.setItem(MEMBER_KEY, val);
          renderAccountContent();
          showToast(`Signed in as ${val}`);
        });
      }
      return;
    }

    accountBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:1rem;margin-bottom:1rem;border-bottom:1px solid var(--border-color);">
        <div>
          <span class="field-label" style="display:block;color:var(--text-secondary);">Signed in as</span>
          <strong>${savedMember}</strong>
        </div>
        <button type="button" id="member-signout-btn" class="remove-link">Sign Out</button>
      </div>
      <h3 style="font-family:var(--font-heading);font-size:1.15rem;margin-bottom:0.75rem;">Recent Orders (${orders.length})</h3>
      ${
        orders.length === 0
          ? `<p style="font-size:0.875rem;color:var(--text-secondary);">No orders placed yet. Use code <strong>WELCOME10</strong> at checkout for 10% off.</p>`
          : orders
              .slice(0, 4)
              .map(
                (ord) => `
              <div style="padding:0.75rem;border:1px solid var(--border-color);background:var(--white);margin-bottom:0.65rem;font-size:0.85rem;">
                <div style="display:flex;justify-content:space-between;font-weight:500;">
                  <span>${ord.orderNumber}</span>
                  <span class="tabular-nums">${formatCurrency(ord.total)}</span>
                </div>
                <div style="color:var(--text-secondary);font-size:0.75rem;margin-top:0.2rem;">
                  ${ord.date} · ${ord.items.length} ${ord.items.length === 1 ? 'item' : 'items'} · ${ord.paymentMethod}
                </div>
              </div>
            `
              )
              .join('')
      }
    `;

    const signOutBtn = document.getElementById('member-signout-btn');
    if (signOutBtn) {
      signOutBtn.addEventListener('click', () => {
        localStorage.removeItem(MEMBER_KEY);
        renderAccountContent();
        showToast('Signed out.');
      });
    }
  }

  document.querySelectorAll('[data-open-account]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!accountModal) return;
      renderAccountContent();
      accountModal.classList.add('is-open');
      accountModal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeAccountBtn = document.getElementById('close-account-btn');
  if (closeAccountBtn && accountModal) {
    closeAccountBtn.addEventListener('click', () => {
      accountModal.classList.remove('is-open');
      accountModal.setAttribute('aria-hidden', 'true');
    });
    accountModal.addEventListener('click', (e) => {
      if (e.target === accountModal) {
        accountModal.classList.remove('is-open');
        accountModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearch();
      closeCartDrawer();
      if (mobileDrawer) {
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
      if (accountModal) {
        accountModal.classList.remove('is-open');
        accountModal.setAttribute('aria-hidden', 'true');
      }
      const lightbox = document.getElementById('pdp-lightbox');
      if (lightbox) lightbox.classList.remove('is-open');
    }
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  const input = document.getElementById('newsletter-email');
  const feedback = document.getElementById('newsletter-feedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input ? input.value.trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (feedback) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.className = 'form-feedback is-error';
      }
      return;
    }

    localStorage.setItem(NEWSLETTER_KEY, email);
    if (input) input.value = '';
    if (feedback) {
      feedback.textContent = 'Thank you for subscribing. Use code WELCOME10 for 10% off your first order.';
      feedback.className = 'form-feedback is-success';
    }
    showToast('Subscribed to LUMORA updates.');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  mountGlobalOverlays();
  initHeaderAndDrawers();
  bindCartEvents();
  bindProductCardActions(showToast);
  initNewsletter();

  const page = document.body.dataset.page;
  if (page === 'home') initHomepage();
  if (page === 'shop') initShopPage();
  if (page === 'product') initProductDetailPage(showToast);
  if (page === 'wishlist') renderWishlistPage(showToast);
  if (page === 'checkout') initCheckoutPage(showToast);

  updateCartUI();
  updateWishlistUI();
  refreshIcons();
});
