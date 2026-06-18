/**
 * SAVORIA - Frontend Integration Helper
 * File ini berisi contoh implementasi untuk backend integration
 *
 * Cara penggunaan:
 * 1. Copy kode ini ke file terpisah (misal: js/auth.js)
 * 2. Include di setiap halaman: <script src="js/auth.js"></script>
 * 3. Update API_URL sesuai backend Laravel Anda
 */

// ==========================================
// 1. CONFIGURATION
// ==========================================

const API_URL = "http://localhost:8000/api"; // Update sesuai backend Anda
const TOKEN_KEY = "authToken";
const ROLE_KEY = "userRole";

// ==========================================
// 2. AUTHENTICATION FUNCTIONS
// ==========================================

/**
 * Login User
 * @param {string} email
 * @param {string} password
 * @param {string} role - 'user', 'cashier', 'admin'
 */
async function loginUser(email, password, role) {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
        role: role,
      }),
    });

    const data = await response.json();

    if (response.ok && data.token) {
      // Simpan token & role ke localStorage
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(ROLE_KEY, role);

      // Redirect berdasarkan role
      redirectByRole(role);
      return true;
    } else {
      alert("Login gagal: " + (data.message || "Email atau password salah"));
      return false;
    }
  } catch (error) {
    console.error("Login error:", error);
    alert("Terjadi kesalahan. Silakan coba lagi.");
    return false;
  }
}

/**
 * Register User Baru
 * @param {string} name
 * @param {string} phone
 * @param {string} email
 * @param {string} password
 */
async function registerUser(name, phone, email, password) {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: name,
        phone: phone,
        email: email,
        password: password,
        password_confirmation: password,
        role: "user", // Default role untuk signup adalah user
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Akun berhasil dibuat! Silakan login.");
      window.location.href = "login.html";
      return true;
    } else {
      alert("Registrasi gagal: " + (data.message || "Email sudah digunakan"));
      return false;
    }
  } catch (error) {
    console.error("Register error:", error);
    alert("Terjadi kesalahan. Silakan coba lagi.");
    return false;
  }
}

/**
 * Logout User
 */
function logoutUser() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ROLE_KEY);
  window.location.href = "index.html";
}

/**
 * Redirect berdasarkan role
 * @param {string} role
 */
function redirectByRole(role) {
  switch (role) {
    case "user":
      window.location.href = "index.html"; // Atau ke dashboard user
      break;
    case "cashier":
      window.location.href = "/dashboard-cashier"; // Backend route
      break;
    case "admin":
      window.location.href = "/dashboard-admin"; // Backend route
      break;
    default:
      window.location.href = "index.html";
  }
}

/**
 * Check jika user sudah login
 */
function isLoggedIn() {
  return localStorage.getItem(TOKEN_KEY) !== null;
}

/**
 * Get current user role
 */
function getUserRole() {
  return localStorage.getItem(ROLE_KEY);
}

/**
 * Get auth token untuk API requests
 */
function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// ==========================================
// 3. BOOKING FUNCTIONS
// ==========================================

/**
 * Submit Booking
 */
async function submitBooking(bookingData) {
  try {
    const token = getAuthToken();

    if (!token) {
      alert("Silakan login terlebih dahulu untuk membuat booking");
      window.location.href = "login.html";
      return false;
    }

    const response = await fetch(`${API_URL}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(bookingData),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Booking berhasil! Terima kasih telah memesan meja di Savoria.");
      // Redirect ke halaman konfirmasi atau home
      window.location.href = "index.html";
      return true;
    } else {
      alert("Booking gagal: " + (data.message || "Silakan coba lagi"));
      return false;
    }
  } catch (error) {
    console.error("Booking error:", error);
    alert("Terjadi kesalahan. Silakan coba lagi.");
    return false;
  }
}

// ==========================================
// 4. MENU FUNCTIONS (DYNAMIC LOADING)
// ==========================================

/**
 * Get semua menu dari backend
 */
async function getMenus(category = null) {
  try {
    let url = `${API_URL}/menus`;
    if (category) {
      url += `?category=${category}`;
    }

    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      return await response.json();
    } else {
      console.error("Failed to fetch menus");
      return [];
    }
  } catch (error) {
    console.error("Menu fetch error:", error);
    return [];
  }
}

/**
 * Render menu cards
 */
function renderMenuCards(menus) {
  const menuGrid = document.querySelector("[data-menu-grid]");

  if (!menuGrid) return;

  menuGrid.innerHTML = menus
    .map(
      (menu) => `
        <div class="border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300 group">
            <div class="relative overflow-hidden h-48">
                <img src="${menu.image}" alt="${menu.name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
            </div>
            <div class="p-5">
                <h3 class="text-lg font-bold text-gray-900 mb-1">${menu.name}</h3>
                <p class="text-sm text-gray-500 mb-3 line-clamp-2">${menu.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-brand-500 font-bold text-lg">Rp ${menu.price.toLocaleString("id-ID")}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// ==========================================
// 5. UTILITY FUNCTIONS
// ==========================================

/**
 * Format rupiah
 */
function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(amount);
}

/**
 * Format tanggal
 */
function formatDate(dateString) {
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Date(dateString).toLocaleDateString("id-ID", options);
}

// ==========================================
// 6. EVENT LISTENERS SETUP
// ==========================================

// Setup login form
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector("form[data-login-form]");
  if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const email = this.querySelector('input[name="email"]').value;
      const password = this.querySelector('input[name="password"]').value;
      const role = document.querySelector('input[name="role"]:checked').value;

      await loginUser(email, password, role);
    });
  }

  // Setup signup form
  const signupForm = document.querySelector("form[data-signup-form]");
  if (signupForm) {
    signupForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const name = this.querySelector('input[name="name"]').value;
      const phone = this.querySelector('input[name="phone"]').value;
      const email = this.querySelector('input[name="email"]').value;
      const password = this.querySelector('input[name="password"]').value;

      await registerUser(name, phone, email, password);
    });
  }

  // Setup booking form
  const bookingForm = document.querySelector("form[data-booking-form]");
  if (bookingForm) {
    bookingForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const bookingData = {
        name: this.querySelector('input[name="name"]').value,
        email: this.querySelector('input[name="email"]').value,
        phone: this.querySelector('input[name="phone"]').value,
        guest_count: this.querySelector('select[name="guest_count"]').value,
        date: this.querySelector('input[name="date"]').value,
        time: this.querySelector('select[name="time"]').value,
        table_preference: this.querySelector('select[name="table_preference"]')
          .value,
        occasion: this.querySelector('select[name="occasion"]').value,
        notes: this.querySelector('textarea[name="notes"]').value,
      };

      await submitBooking(bookingData);
    });
  }

  // Load menus jika di halaman menu
  if (document.querySelector("[data-menu-grid]")) {
    loadMenus();
  }
});

/**
 * Load dan render menus
 */
async function loadMenus() {
  const menus = await getMenus();
  renderMenuCards(menus);
}

// ==========================================
// 7. ADVANCED: PROTECTED ROUTES
// ==========================================

/**
 * Check jika user authorized untuk akses halaman
 * Gunakan di dashboard atau halaman protected
 */
function checkAuth(requiredRole = null) {
  const token = getAuthToken();
  const role = getUserRole();

  if (!token) {
    // Redirect ke login jika belum login
    window.location.href = "login.html";
    return false;
  }

  if (requiredRole && role !== requiredRole) {
    // Redirect jika role tidak sesuai
    alert("Anda tidak memiliki akses ke halaman ini");
    redirectByRole(role);
    return false;
  }

  return true;
}

/**
 * Update navbar jika user sudah login
 */
function updateNavbarAuth() {
  const isLogged = isLoggedIn();
  const userRole = getUserRole();

  // Contoh: Tampilkan nama user dan logout button
  if (isLogged) {
    const authDropdown = document.querySelector("[data-auth-dropdown]");
    if (authDropdown) {
      authDropdown.innerHTML = `
                <div class="flex items-center space-x-4">
                    <span class="text-sm text-gray-600">Halo, ${userRole}!</span>
                    <button onclick="logoutUser()" class="text-red-500 hover:text-red-700 font-medium">
                        Logout
                    </button>
                </div>
            `;
    }
  }
}

// ==========================================
// EXPORT untuk production bundling
// ==========================================
// Jika menggunakan module bundler, export semua functions:
// export { loginUser, registerUser, logoutUser, submitBooking, getMenus, ... }
