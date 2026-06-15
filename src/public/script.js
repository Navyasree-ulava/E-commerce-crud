// Global State
let currentTab = 'shop';
let products = [];
let cart = { items: [], totalAmount: 0, totalItems: 0 };
let orders = [];
let activeEditProductId = null;

// API Base URL
const API_URL = '/api';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupSearchAndFilters();
  setupForms();
  
  // Initial fetch
  loadShopData();
  loadCartData();
  
  // Render Lucide icons initially
  lucide.createIcons();
});

// Navigation Setup
function setupNavigation() {
  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      switchTab(tab);
    });
  });
}

function switchTab(tabId) {
  currentTab = tabId;
  
  // Update nav buttons active state
  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Update tabs visibility
  document.querySelectorAll('.tab-pane').forEach(pane => {
    if (pane.id === `tab-${tabId}`) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });

  // Toggle hero banner (only show on Shop tab)
  const heroBanner = document.getElementById('hero-banner');
  if (tabId === 'shop') {
    heroBanner.style.display = 'flex';
  } else {
    heroBanner.style.display = 'none';
  }

  // Load tab specific data
  if (tabId === 'shop') {
    loadShopData();
  } else if (tabId === 'cart') {
    loadCartData();
  } else if (tabId === 'orders') {
    loadOrdersData();
  } else if (tabId === 'admin') {
    loadAdminData();
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Search and Filters Setup
function setupSearchAndFilters() {
  const searchInput = document.getElementById('search-input');
  let debounceTimer;

  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      loadShopData();
    }, 300);
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadShopData();
    });
  });
}

// Form Handlers Setup
function setupForms() {
  // Checkout Form
  const checkoutForm = document.getElementById('checkout-form');
  checkoutForm.addEventListener('submit', handleCheckoutSubmit);

  // Product Create/Edit Form
  const productForm = document.getElementById('product-form');
  productForm.addEventListener('submit', handleProductFormSubmit);
}

// -----------------------------------------------------------------
// API Interactions & Data Loading
// -----------------------------------------------------------------

// Load Products for Shop
async function loadShopData() {
  try {
    const search = document.getElementById('search-input').value;
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    const category = activeFilterBtn ? activeFilterBtn.getAttribute('data-category') : 'all';

    let queryParams = [];
    if (search) queryParams.push(`search=${encodeURIComponent(search)}`);
    if (category !== 'all') queryParams.push(`category=${encodeURIComponent(category)}`);

    const queryString = queryParams.length ? `?${queryParams.join('&')}` : '';
    
    const response = await fetch(`${API_URL}/products${queryString}`);
    const resData = await response.json();

    if (resData.success) {
      products = resData.data;
      renderProducts(products);
    } else {
      showToast(resData.error.message || 'Failed to fetch products', 'error');
    }
  } catch (error) {
    console.error('Error loading shop:', error);
    showToast('Failed to load products. Check server status.', 'error');
  }
}

// Load Cart Details
async function loadCartData() {
  try {
    const response = await fetch(`${API_URL}/cart`);
    const resData = await response.json();

    if (resData.success) {
      cart = resData.data;
      renderCart(cart);
      updateCartBadge(cart.totalItems);
    }
  } catch (error) {
    console.error('Error loading cart:', error);
  }
}

// Load Orders List
async function loadOrdersData() {
  try {
    const response = await fetch(`${API_URL}/orders`);
    const resData = await response.json();

    if (resData.success) {
      orders = resData.data;
      renderOrders(orders);
    }
  } catch (error) {
    console.error('Error loading orders:', error);
    showToast('Failed to load orders', 'error');
  }
}

// Load Admin Panel Products
async function loadAdminData() {
  try {
    const response = await fetch(`${API_URL}/products`);
    const resData = await response.json();

    if (resData.success) {
      products = resData.data;
      renderAdminProducts(products);
    }
  } catch (error) {
    console.error('Error loading admin list:', error);
  }
}

// Update Cart Badge Count
function updateCartBadge(count) {
  const badge = document.getElementById('cart-badge-count');
  badge.textContent = count;
  if (count > 0) {
    badge.style.display = 'inline-block';
  } else {
    badge.style.display = 'none';
  }
}

// -----------------------------------------------------------------
// DOM Rendering
// -----------------------------------------------------------------

// Render Shop Product Cards
function renderProducts(productsList) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';

  if (productsList.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon"><i data-lucide="package-search"></i></div>
        <h3>No products found</h3>
        <p>Try refining your search or changing filters.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  productsList.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    // Stock element status logic
    let stockClass = 'in-stock';
    let stockText = `${product.stock} in stock`;
    if (product.stock === 0) {
      stockClass = 'out-of-stock';
      stockText = 'Out of Stock';
    } else if (product.stock <= 5) {
      stockClass = 'low-stock';
      stockText = `Only ${product.stock} left`;
    }

    card.innerHTML = `
      <span class="product-badge">${product.category}</span>
      <div class="product-image-wrapper">
        <img src="${product.imageUrl}" alt="${product.name}">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-meta">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <span class="product-stock ${stockClass}">${stockText}</span>
        </div>
        <div class="product-actions">
          ${product.stock > 0 ? `
            <button class="btn btn-primary btn-full" onclick="addProductToCart('${product.id}')">
              Add to Cart <i data-lucide="shopping-cart" class="btn-icon"></i>
            </button>
          ` : `
            <button class="btn btn-secondary btn-full" disabled>
              Sold Out <i data-lucide="slash" class="btn-icon"></i>
            </button>
          `}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  lucide.createIcons();
}

// Render Shopping Cart Items
function renderCart(cartData) {
  const cartList = document.getElementById('cart-list');
  const emptyState = document.getElementById('cart-empty-state');
  const summaryPanel = document.getElementById('cart-summary-panel');

  cartList.innerHTML = '';

  if (!cartData.items || cartData.items.length === 0) {
    emptyState.style.display = 'block';
    cartList.style.display = 'none';
    summaryPanel.style.display = 'none';
    return;
  }

  emptyState.style.display = 'none';
  cartList.style.display = 'flex';
  summaryPanel.style.display = 'block';

  cartData.items.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'cart-item-card';

    itemCard.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <span class="cart-item-price">$${item.price.toFixed(2)} each</span>
      </div>
      <div class="cart-item-quantity-controls">
        <button class="qty-btn" onclick="updateCartItemQty('${item.productId}', ${item.quantity - 1})">-</button>
        <span class="qty-display">${item.quantity}</span>
        <button class="qty-btn" onclick="updateCartItemQty('${item.productId}', ${item.quantity + 1})">+</button>
      </div>
      <div class="cart-item-subtotal">$${item.subtotal.toFixed(2)}</div>
      <button class="btn btn-danger btn-sm" onclick="removeItemFromCart('${item.productId}')" style="padding: 0.5rem;">
        <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
      </button>
    `;
    cartList.appendChild(itemCard);
  });

  // Update totals panel
  document.getElementById('summary-subtotal').textContent = `$${cartData.totalAmount.toFixed(2)}`;
  document.getElementById('summary-total').textContent = `$${cartData.totalAmount.toFixed(2)}`;

  lucide.createIcons();
}

// Render Orders list
function renderOrders(ordersList) {
  const list = document.getElementById('orders-list');
  const emptyState = document.getElementById('orders-empty-state');

  list.innerHTML = '';

  if (ordersList.length === 0) {
    emptyState.style.display = 'block';
    list.style.display = 'none';
    return;
  }

  emptyState.style.display = 'none';
  list.style.display = 'flex';

  ordersList.forEach(order => {
    const orderCard = document.createElement('div');
    orderCard.className = 'order-card';

    const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const itemsRowsHtml = order.items.map(item => `
      <div class="order-item-row">
        <span class="order-item-name">${item.name} <span class="text-muted">x${item.quantity}</span></span>
        <span>$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join('');

    orderCard.innerHTML = `
      <div class="order-card-header">
        <div class="order-meta-info">
          <div class="meta-group">
            <span class="meta-label">Order ID</span>
            <span class="meta-value order-id">#${order.id}</span>
          </div>
          <div class="meta-group">
            <span class="meta-label">Date Placed</span>
            <span class="meta-value">${orderDate}</span>
          </div>
          <div class="meta-group">
            <span class="meta-label">Total Amount</span>
            <span class="meta-value" style="color: var(--primary-hover); font-weight: 700;">$${order.totalAmount.toFixed(2)}</span>
          </div>
        </div>
        <span class="status-badge ${order.status.toLowerCase()}">${order.status}</span>
      </div>
      <div class="order-card-body">
        <div class="order-details-grid">
          <div class="order-items-list">
            <h4 class="shipping-title" style="margin-bottom: 0.75rem;">Purchased Items</h4>
            ${itemsRowsHtml}
          </div>
          <div class="order-shipping-details">
            <h4 class="shipping-title">Shipment Destination</h4>
            <div class="shipping-address">
              <strong>${order.customerName}</strong><br>
              ${order.customerEmail}<br>
              ${order.shippingAddress}
            </div>
          </div>
        </div>
      </div>
    `;
    list.appendChild(orderCard);
  });

  lucide.createIcons();
}

// Render Admin inventory table rows
function renderAdminProducts(productsList) {
  const tbody = document.getElementById('admin-product-rows');
  tbody.innerHTML = '';

  if (productsList.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 3rem;">
          No items found in inventory. Click "Add New Product" to populate stock.
        </td>
      </tr>
    `;
    return;
  }

  productsList.forEach(product => {
    const tr = document.createElement('tr');

    let stockText = `${product.stock} units`;
    let stockClass = 'in-stock';
    if (product.stock === 0) {
      stockClass = 'out-of-stock';
      stockText = 'Out of Stock';
    } else if (product.stock <= 5) {
      stockClass = 'low-stock';
      stockText = `Low Stock (${product.stock})`;
    }

    tr.innerHTML = `
      <td>
        <div class="admin-product-cell">
          <img src="${product.imageUrl}" alt="${product.name}">
          <div>
            <div class="admin-product-name">${product.name}</div>
            <div class="admin-product-id">ID: ${product.id}</div>
          </div>
        </div>
      </td>
      <td><span class="product-badge">${product.category}</span></td>
      <td><strong>$${product.price.toFixed(2)}</strong></td>
      <td><span class="product-stock ${stockClass}" style="display: inline-block;">${stockText}</span></td>
      <td>
        <div class="admin-actions">
          <button class="btn btn-sm btn-secondary" onclick="editProductAction('${product.id}')" style="padding: 0.4rem 0.6rem;">
            <i data-lucide="edit-3" style="width: 14px; height: 14px;"></i>
          </button>
          <button class="btn btn-sm btn-danger" onclick="deleteProductAction('${product.id}')" style="padding: 0.4rem 0.6rem;">
            <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  lucide.createIcons();
}

// -----------------------------------------------------------------
// Actions and Handlers
// -----------------------------------------------------------------

// Cart CRUD actions
async function addProductToCart(productId) {
  try {
    const response = await fetch(`${API_URL}/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity: 1 })
    });
    const resData = await response.json();

    if (resData.success) {
      showToast('Product added to shopping cart!');
      loadCartData();
      // Reload products list in case stock display needs updating
      loadShopData();
    } else {
      showToast(resData.error.message || 'Could not add to cart', 'error');
    }
  } catch (error) {
    showToast('Failed to connect to cart service', 'error');
  }
}

async function updateCartItemQty(productId, quantity) {
  try {
    const response = await fetch(`${API_URL}/cart/${productId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity })
    });
    const resData = await response.json();

    if (resData.success) {
      loadCartData();
      loadShopData(); // update stock statuses on shop pane
    } else {
      showToast(resData.error.message || 'Failed to update quantity', 'error');
    }
  } catch (error) {
    showToast('Error editing cart quantity', 'error');
  }
}

async function removeItemFromCart(productId) {
  try {
    const response = await fetch(`${API_URL}/cart/${productId}`, {
      method: 'DELETE'
    });
    const resData = await response.json();

    if (resData.success) {
      showToast('Item removed from cart');
      loadCartData();
      loadShopData();
    }
  } catch (error) {
    showToast('Error deleting item', 'error');
  }
}

// Checkout submission handler
async function handleCheckoutSubmit(e) {
  e.preventDefault();

  const customerName = document.getElementById('checkout-name').value.trim();
  const customerEmail = document.getElementById('checkout-email').value.trim();
  const shippingAddress = document.getElementById('checkout-address').value.trim();

  try {
    const response = await fetch(`${API_URL}/orders/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName, customerEmail, shippingAddress })
    });
    const resData = await response.json();

    if (resData.success) {
      showToast('Order completed! Confirmation email sent.', 'success');
      document.getElementById('checkout-form').reset();
      
      // Update local cart state and badge
      cart = { items: [], totalAmount: 0, totalItems: 0 };
      updateCartBadge(0);
      
      // Shift user tab to Orders
      switchTab('orders');
    } else {
      showToast(resData.error.message || 'Checkout failed', 'error');
    }
  } catch (error) {
    showToast('Connection error during checkout', 'error');
  }
}

// -----------------------------------------------------------------
// Inventory CRUD actions (Admin panel)
// -----------------------------------------------------------------

function openProductModal(product = null) {
  const modal = document.getElementById('product-modal');
  const title = document.getElementById('modal-title');
  const form = document.getElementById('product-form');

  form.reset();

  if (product) {
    activeEditProductId = product.id;
    title.textContent = 'Edit Product Details';
    document.getElementById('product-id-field').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-image').value = product.imageUrl === 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80' ? '' : product.imageUrl;
    document.getElementById('product-description').value = product.description;
    document.getElementById('modal-submit-btn').textContent = 'Update Product';
  } else {
    activeEditProductId = null;
    title.textContent = 'Add New Product';
    document.getElementById('product-id-field').value = '';
    document.getElementById('modal-submit-btn').textContent = 'Save Product';
  }

  modal.classList.add('open');
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.remove('open');
  activeEditProductId = null;
}

async function editProductAction(id) {
  const p = products.find(prod => prod.id === id);
  if (p) {
    openProductModal(p);
  }
}

async function deleteProductAction(id) {
  if (confirm('Are you sure you want to permanently delete this product?')) {
    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE'
      });
      const resData = await response.json();

      if (resData.success) {
        showToast('Product successfully deleted');
        loadAdminData();
        loadShopData();
        loadCartData(); // in case item was in cart
      } else {
        showToast(resData.error.message || 'Failed to delete product', 'error');
      }
    } catch (error) {
      showToast('Error sending delete request', 'error');
    }
  }
}

async function handleProductFormSubmit(e) {
  e.preventDefault();

  const productData = {
    name: document.getElementById('product-name').value.trim(),
    price: parseFloat(document.getElementById('product-price').value),
    stock: parseInt(document.getElementById('product-stock').value),
    category: document.getElementById('product-category').value,
    imageUrl: document.getElementById('product-image').value.trim() || undefined,
    description: document.getElementById('product-description').value.trim()
  };

  const isEdit = activeEditProductId !== null;
  const url = isEdit ? `${API_URL}/products/${activeEditProductId}` : `${API_URL}/products`;
  const method = isEdit ? 'PUT' : 'POST';

  try {
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    const resData = await response.json();

    if (resData.success) {
      showToast(isEdit ? 'Product updated successfully' : 'New product created!');
      closeProductModal();
      loadAdminData();
      loadShopData();
      loadCartData(); // update cart in case name/price changed
    } else {
      showToast(resData.error.message || 'Failed to save product', 'error');
    }
  } catch (error) {
    showToast('Failed to save product details', 'error');
  }
}

// -----------------------------------------------------------------
// Toast Notifications & Helpers
// -----------------------------------------------------------------

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  
  let iconName = 'check-circle';
  let typeClass = 'toast-success';
  
  if (type === 'error') {
    iconName = 'alert-triangle';
    typeClass = 'toast-error';
  } else if (type === 'info') {
    iconName = 'info';
    typeClass = 'toast-info';
  }

  toast.className = `toast ${typeClass}`;
  toast.innerHTML = `
    <i data-lucide="${iconName}"></i>
    <span class="toast-message">${message}</span>
  `;
  
  container.appendChild(toast);
  lucide.createIcons();

  // Autoremove toast after 4 seconds
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('transitionend', () => {
      toast.remove();
    });
  }, 4000);
}

// Scroll shop tab view down to products grid
function scrollToProducts() {
  const target = document.getElementById('products-list-anchor');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}
