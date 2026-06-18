# 📋 Dokumentasi Project Savoria - Landing Page & Frontend

## 📁 Struktur File

```
resto/
├── index.html          → Halaman utama (Home)
├── about.html          → Tentang Savoria
├── menu.html           → Daftar Menu
├── gallery.html        → Galeri Foto
├── contact.html        → Hubungi Kami
├── book.html           → Reservasi Meja
├── login.html          → Login (User, Kasir, Admin)
├── signup.html         → Daftar Akun Baru
└── README.md           → File ini
```

---

## 🎯 Penjelasan Setiap Halaman

### 1. **index.html** (Home / Landing Page)

- **Fungsi**: Halaman utama saat user membuka website
- **Fitur**:
  - Hero section dengan CTA (Pesan Online, Booking Meja)
  - Menu spesial showcase (3 item terpilih)
  - Footer dengan informasi resto
  - Dropdown menu Akun di navbar

### 2. **about.html** (Tentang Kami)

- **Fungsi**: Menampilkan info tentang resto
- **Fitur**:
  - Cerita perusahaan dengan gambar
  - 3 nilai perusahaan (Kualitas, Inovasi, Kepuasan)
  - Statistik (Pelanggan, Menu, Tahun berdiri)
  - Tim chef profesional (3 cards)
  - CTA untuk menu dan booking

### 3. **menu.html** (Daftar Menu)

- **Fungsi**: Showcase seluruh menu dengan harga
- **Fitur**:
  - Filter kategori (Semua, Makanan, Minuman, Cemilan)
  - Grid 4 kolom dengan 12 menu items
  - Setiap item: Gambar, Nama, Deskripsi, Harga
  - Hover effects dengan zoom gambar
  - **Nanti**: Connect ke database untuk menampilkan menu dinamis

### 4. **gallery.html** (Galeri)

- **Fungsi**: Menampilkan koleksi foto resto dan makanan
- **Fitur**:
  - Filter kategori (Semua, Makanan, Suasana, Minuman, Event)
  - Grid 3 kolom dengan 9 galeri items
  - Overlay text saat hover
  - Responsive design

### 5. **contact.html** (Hubungi Kami)

- **Fungsi**: Halaman kontak dengan form dan info
- **Fitur**:
  - 3 Info cards (Lokasi, Telepon, Email)
  - Form kontak lengkap (Nama, Email, Telepon, Subjek, Pesan)
  - Jam operasional sidebar
  - WhatsApp chat button (direct link)
  - Maps placeholder (bisa diintegrasikan dengan Google Maps)

### 6. **book.html** (Reservasi Meja)

- **Fungsi**: Form untuk user memesan meja
- **Fitur**:
  - Form reservasi (Nama, Email, Telepon, Jumlah Tamu, Tanggal, Waktu)
  - Preferensi meja (Dekat Jendela, Pojok, VIP, Outdoor)
  - Acara khusus (Ulang Tahun, Anniversary, dll)
  - Info booking (Konfirmasi Instant, Gratis, Fleksibel)
  - Penawaran special (Group Booking, Event Packages)
  - **Nanti**: Connect ke database untuk simpan booking

### 7. **login.html** (Unified Login)

- **Fungsi**: Login untuk 3 role berbeda
- **Fitur**:
  - Role selector (User, Kasir, Admin) - Radio buttons dengan icons
  - Form email & password
  - Link ke signup
  - Redirect ke halaman berbeda sesuai role:
    - **User** → Home/Dashboard User
    - **Kasir** → Dashboard Kasir (POS)
    - **Admin** → Dashboard Admin (Kelola Menu, Pesanan, User)
  - **Nanti**: Connect ke Backend Laravel untuk authentication

### 8. **signup.html** (Registrasi)

- **Fungsi**: Form daftar akun baru
- **Fitur**:
  - Form dengan: Nama, Telepon, Email, Password, Konfirmasi Password
  - Terms & Conditions checkbox
  - Real-time password validation (pemberitahuan jika tidak match)
  - Security info banner
  - Link ke login jika sudah punya akun
  - **Nanti**: Connect ke Backend Laravel untuk create user

---

## 🔐 Alur Authentication (Login & Register)

```
┌─────────────────────────────────────────────┐
│          USER BARU / BELUM PUNYA AKUN        │
└──────────────────┬──────────────────────────┘
                   │
                   ▼
            ┌──────────────┐
            │  signup.html │ ← Daftar akun baru
            └──────┬───────┘
                   │ Input: Nama, Email, Password
                   │ Validasi password match
                   ▼
         ┌──────────────────────┐
         │ Backend Laravel API: │
         │   /api/auth/register │
         └──────┬───────────────┘
                │ Simpan ke database users
                ▼
         ✅ Akun berhasil dibuat

┌─────────────────────────────────────────────┐
│       USER SUDAH PUNYA AKUN / LOGIN          │
└──────────────────┬──────────────────────────┘
                   │
                   ▼
            ┌──────────────┐
            │ login.html   │ ← Pilih role (User/Kasir/Admin)
            └──────┬───────┘
                   │ Input: Email, Password
                   ▼
         ┌──────────────────────┐
         │ Backend Laravel API: │
         │   /api/auth/login    │
         └──────┬───────────────┘
                │
        ┌───────┴────────┬──────────────┐
        │                │              │
        ▼                ▼              ▼
    User Role      Kasir Role       Admin Role
        │                │              │
        ├→ JWT Token     ├→ JWT Token   ├→ JWT Token
        │                │              │
        ▼                ▼              ▼
    index.html   dashboard-kasir   dashboard-admin
   (Landing)     (POS System)      (Manage Menu,
                                   Users, Orders)
```

---

## 🛠️ Integrasi dengan Laravel Backend

### Form Actions yang Perlu di-Update:

#### 1. **signup.html** - Form Registrasi

```html
<!-- Update form action ini nanti -->
<form action="https://api.savoria.com/api/auth/register" method="POST">
  <!-- POST ke backend untuk create user -->
</form>
```

#### 2. **login.html** - Form Login

```html
<!-- Update form action ini nanti -->
<form action="https://api.savoria.com/api/auth/login" method="POST">
  <!-- POST ke backend dengan role selection -->
  <!-- Simpan JWT token di localStorage -->
  <!-- Redirect sesuai role ke dashboard -->
</form>
```

#### 3. **book.html** - Form Booking Meja

```html
<!-- Update form action ini nanti -->
<form action="https://api.savoria.com/api/bookings" method="POST">
  <!-- POST ke backend untuk simpan booking -->
  <!-- Perlu authentication (JWT token di header) -->
</form>
```

#### 4. **menu.html** - Daftar Menu

```html
<!-- Nanti bisa diganti dengan dynamic content -->
<!-- Fetch dari: GET /api/menus -->
<!-- Tamampilkan dengan JavaScript loop -->
```

---

## 📱 Features & Components

### Reusable Components:

- ✅ **Navbar** - Sama di semua halaman (konsisten)
- ✅ **Footer** - Sama di semua halaman (info, navigasi, jam operasional)
- ✅ **Brand Color** - Orange (#f97316) di semua halaman
- ✅ **Dropdown Menu** - Akun (Masuk/Daftar) di navbar
- ✅ **Form Components** - Input, TextArea, Select, Radio Buttons
- ✅ **Cards** - Menu cards, Info cards, Team cards
- ✅ **CTA Buttons** - "Pesan Online", "Booking Meja", "Masuk", dll

### Responsif:

- ✅ Mobile-first design
- ✅ Tailwind CSS breakpoints (md, lg)
- ✅ Touch-friendly buttons dan inputs
- ✅ Grid layouts yang adaptive

### JavaScript Features:

- ✅ Dropdown hover effects (login menu)
- ✅ Password validation (signup.html)
- ✅ Real-time form feedback

---

## 🚀 Cara Mengakses & Test

### Akses Offline (Tanpa Laravel):

```bash
# Buka di browser
file:///c:/xampp2/htdocs/resto/index.html
```

### Akses di Localhost (Dengan Laravel):

```bash
# Localhost Laravel
http://localhost:8000/resto/index.html
```

### Navigation Links:

- Semua link antar halaman sudah berfungsi
- Login → signup.html (Daftar)
- Signup → login.html (Masuk)
- Semua pages → index.html (Home)

---

## 📝 Form Fields yang Perlu Backend Support

### Signup Form:

- `name` - Nama lengkap
- `phone` - Nomor telepon
- `email` - Email (unique)
- `password` - Password (min 8 char)
- `password_confirmation` - Konfirmasi password

### Login Form:

- `email` - Email
- `password` - Password
- `role` - Role (user/cashier/admin) - **PENTING**

### Booking Form:

- `name` - Nama pemesan
- `email` - Email
- `phone` - Telepon
- `guest_count` - Jumlah tamu
- `date` - Tanggal reservasi
- `time` - Waktu reservasi
- `table_preference` - Preferensi meja
- `occasion` - Acara khusus
- `notes` - Catatan tambahan

### Menu Form (Untuk Admin):

- `name` - Nama menu
- `description` - Deskripsi
- `price` - Harga
- `category` - Kategori
- `image` - Gambar/foto
- `status` - Available/unavailable

---

## 🎨 Design System

### Colors:

- **Brand Orange**: `#f97316`
- **Brand Orange Dark**: `#ea580c`
- **Gray 50**: `#f9fafb` (Background)
- **Gray 900**: `#111827` (Text)
- **White**: `#ffffff`

### Typography:

- **Font**: Tailwind default (sans-serif)
- **Sizes**: text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl, etc
- **Weights**: font-medium, font-semibold, font-bold

### Spacing:

- Menggunakan Tailwind spacing scale (p-4, m-8, gap-6, etc)

### Border Radius:

- `rounded-lg` - Buttons, inputs
- `rounded-xl` - Cards, sections
- `rounded-2xl` - Large cards, modals
- `rounded-full` - Pill buttons

---

## ✅ Checklist Sebelum Deploy

- [ ] Semua link navigasi berfungsi
- [ ] Forms tidak submit real data (kecuali sudah connect backend)
- [ ] WhatsApp link di-update dengan nomor asli: `https://wa.me/62812XXXXXXXX`
- [ ] Email kontak di-update: `info@savoria.com` → email asli
- [ ] Alamat di contact.html di-update ke alamat asli
- [ ] Gambar placeholder di-update dengan foto asli resto (opsional)
- [ ] Backend APIs sudah siap di teman Anda
- [ ] JWT token handling sudah di-setup di JavaScript

---

## 📞 Support & Notes

- **Design Framework**: Tailwind CSS (CDN)
- **No Dependencies**: Pure HTML, CSS, JavaScript
- **Compatibility**: Semua browser modern (Chrome, Firefox, Safari, Edge)
- **Performance**: Lightweight, Fast loading

---

**Dibuat untuk Project Kampus - Resto Online Savoria**  
**Version**: 1.0  
**Last Updated**: 2026-06-18
