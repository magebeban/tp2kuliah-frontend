# Online Shop — Integrasi Frontend & Backend

Frontend React (CRA) ini sudah terhubung ke backend Express + MongoDB
menggunakan **Axios**, mengikuti pola dari lecture notes (Modul 201 & 203):
struktur `components/` dan `pages/`, function component, dan konsep
`props`/`useState`/`useEffect`.

## Yang berubah dari versi sebelumnya

- **`src/api/client.js`** — instance Axios dengan `baseURL` dari
  environment variable `REACT_APP_API_URL`.
- **`src/api/products.js`** — fungsi `getProducts()` dan
  `getProductById(id)` yang memanggil endpoint backend.
- **`src/pages/ProductsPage.jsx`** — data mock dihapus, diganti
  `useEffect` yang mengambil produk dari API saat halaman dimuat,
  lengkap dengan status *loading* dan *error*.
- **`src/pages/HomePage.jsx`** — menampilkan 3 produk pertama dari API
  sebagai "Produk Pilihan".
- **`src/components/ProductCard.jsx`** — field disesuaikan dengan
  skema backend (`name`, `category`, `price`, `_id`). Karena backend
  belum menyimpan URL foto asli, gambar memakai placeholder
  `picsum.photos` yang konsisten per produk (pola yang sama seperti
  mock data di modul referensi).

## Cara menjalankan

### 1. Jalankan backend

Gunakan backend Express + MongoDB (`rimba-outdoor-api` atau backend
serupa) yang menyediakan endpoint `GET /api/products`:

```bash
cd rimba-outdoor-api
npm install
npm run seed     # opsional, isi data contoh
npm run dev
```

Backend berjalan di `http://localhost:5000`.

### 2. Konfigurasi frontend

Salin `.env.example` menjadi `.env` di root proyek frontend ini:

```bash
cp .env.example .env
```

Sesuaikan `REACT_APP_API_URL` jika backend berjalan di alamat lain.

### 3. Jalankan frontend

```bash
npm install
npm start
```

Buka `http://localhost:3000`. Halaman **Beranda** dan **Products**
akan otomatis memuat data dari backend.

## Catatan penting

- **CORS**: backend harus mengaktifkan `cors()` (sudah termasuk di
  `server.js` backend referensi) agar frontend di `localhost:3000`
  bisa memanggil API di `localhost:5000`.
- **Variabel environment CRA**: setiap environment variable di CRA
  wajib berawalan `REACT_APP_`, dan perubahan pada `.env` memerlukan
  restart `npm start`.
- **Format respons**: backend membungkus data dalam
  `{ success, count, data }`, sehingga `getProducts()` mengambil
  `response.data.data`.

## Autentikasi (JWT) & proteksi route

- **`src/context/AuthContext.jsx`** — menyimpan `user`/`token`, dan
  membungkus `login()`, `register()`, `logout()`. Token & data user
  disimpan di `localStorage` (`token`, `user`), dan divalidasi ulang
  ke backend (`GET /api/auth/me`) setiap kali aplikasi dimuat supaya
  token yang sudah kedaluwarsa tidak dianggap valid.
- **`src/pages/LoginPage.jsx`** & **`src/pages/RegisterPage.jsx`** —
  form login/registrasi yang memanggil `POST /api/auth/login` dan
  `POST /api/auth/register` di backend.
- **`src/components/ProtectedRoute.jsx`** — pembungkus route yang
  mengarahkan ke `/login` kalau user belum login. Saat ini dipakai di
  route `/cart` (lihat `App.js`); tambahkan ke route lain dengan pola
  yang sama kalau perlu.
- **`src/api/client.js`** — otomatis menyisipkan header
  `Authorization: Bearer <token>` ke semua request kalau token ada di
  `localStorage`, dan otomatis menghapus sesi kalau backend membalas
  `401`.

## Monitoring (Google Analytics / LogRocket)

Diaktifkan lewat `src/analytics.js`, dipanggil sekali di `src/index.js`
(`initAnalytics()`), dan mengirim `page_view` setiap kali route React
Router berganti (`AnalyticsRouteTracker` di `App.js`).

- **Google Analytics 4**: isi `REACT_APP_GA_MEASUREMENT_ID` di `.env`
  dengan Measurement ID dari GA4 (format `G-XXXXXXX`, dari GA4 property
  → Admin → Data Streams). Kalau kosong, GA tidak dimuat sama sekali
  (aman untuk development lokal).
- **LogRocket** (opsional, session replay pengguna): isi
  `REACT_APP_LOGROCKET_APP_ID` di `.env` dengan App ID dari
  [logrocket.com](https://logrocket.com) (format `namaorg/namaproyek`).
  Paket `logrocket` sudah terpasang di `package.json`.
- Setelah login/registrasi berhasil, `identifyUser()` dipanggil
  otomatis supaya event GA & session LogRocket terkait ke user yang
  login (lihat `AuthContext.jsx`).

## Deployment

Aplikasi ini adalah CRA standar (`npm run build` menghasilkan folder
statis `build/`), jadi bisa di-deploy ke host statis mana pun. Karena
memakai React Router (`BrowserRouter`), host harus di-set supaya semua
path (`/login`, `/cart`, dst.) di-redirect ke `index.html` — sudah
disediakan:

- `vercel.json` — untuk deploy ke **Vercel**.
- `public/_redirects` — untuk **Netlify** atau **Render Static Site**.

### Deploy ke Vercel (disarankan, gratis)

1. Push project ini ke sebuah repo GitHub.
2. Di [vercel.com](https://vercel.com) → **Add New Project** → import
   repo tersebut, pilih folder `online-shop-frontend` sebagai root
   kalau repo berisi banyak folder.
3. Framework preset: **Create React App** (otomatis terdeteksi).
4. Di **Environment Variables**, isi:
   - `REACT_APP_API_URL` = URL backend yang sudah dideploy, mis.
     `https://rimba-outdoor-api.onrender.com/api`
   - `REACT_APP_GA_MEASUREMENT_ID` (opsional)
   - `REACT_APP_LOGROCKET_APP_ID` (opsional)
5. Klik **Deploy**. Vercel akan memberi URL publik
   (`https://nama-project.vercel.app`).

### Deploy ke Netlify (alternatif)

1. Push ke GitHub, lalu **Add new site → Import an existing project**
   di [netlify.com](https://netlify.com).
2. Build command: `npm run build`, publish directory: `build`.
3. Isi environment variables yang sama seperti di atas (Site settings
   → Environment variables).
4. Deploy — `public/_redirects` sudah menangani routing React Router.
