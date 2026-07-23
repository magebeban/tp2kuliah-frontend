// Monitoring aktivitas pengguna: Google Analytics 4 (wajib env var) dan
// LogRocket (opsional, aktif hanya kalau env var-nya diisi). Semua fungsi
// aman dipanggil meskipun env var kosong (tidak melakukan apa-apa di
// development lokal, tidak melempar error).

const GA_MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID;
const LOGROCKET_APP_ID = process.env.REACT_APP_LOGROCKET_APP_ID;

let gaInitialized = false;
let logRocketInitialized = false;

// Panggil sekali saat aplikasi pertama kali dimuat (lihat src/index.js).
export function initAnalytics() {
  initGoogleAnalytics();
  initLogRocket();
}

function initGoogleAnalytics() {
  if (!GA_MEASUREMENT_ID || gaInitialized || typeof window === "undefined") return;

  // Muat script gtag.js secara dinamis, supaya measurement ID tidak perlu
  // di-hardcode di public/index.html dan tetap bisa diatur lewat .env.
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag("js", new Date());
  // send_page_view: false karena kita kirim page_view manual tiap ganti
  // route lewat trackPageview() (React Router = single-page app).
  gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });

  gaInitialized = true;
}

function initLogRocket() {
  if (!LOGROCKET_APP_ID || logRocketInitialized || typeof window === "undefined") return;

  // Import dinamis: package "logrocket" hanya benar-benar dipakai kalau
  // REACT_APP_LOGROCKET_APP_ID diisi, jadi tidak membengkakkan bundle
  // untuk yang tidak memakainya.
  import("logrocket")
    .then(({ default: LogRocket }) => {
      LogRocket.init(LOGROCKET_APP_ID);
      logRocketInitialized = true;
    })
    .catch(() => {
      // Paket belum terpasang / gagal dimuat -> abaikan, jangan sampai
      // mematikan aplikasi hanya karena monitoring gagal.
    });
}

// Kirim event page_view manual ke GA setiap kali route React Router
// berganti (lihat useEffect di App.js).
export function trackPageview(path) {
  if (gaInitialized && typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: path,
      page_location: window.location.href,
    });
  }
}

// Tandai user yang sedang login supaya session recording (LogRocket) dan
// event GA bisa dikaitkan ke user tersebut. Panggil setelah login/register
// berhasil.
export function identifyUser(user) {
  if (!user) return;

  if (gaInitialized && typeof window.gtag === "function") {
    window.gtag("set", "user_properties", { user_id: user.id });
  }

  if (logRocketInitialized) {
    import("logrocket").then(({ default: LogRocket }) => {
      LogRocket.identify(user.id, { name: user.name, email: user.email });
    });
  }
}
