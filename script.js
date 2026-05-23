document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. PROSES KLIK NAVIGASI MENU (SPA ROUTER) ---
    const navLinks = document.querySelectorAll(".nav-link");
    const pages = document.querySelectorAll(".page-section");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault(); // Mencegah reload halaman browser
            
            // Ambil ID target dari data attribute elemen yang diklik
            const targetPageId = link.getAttribute("data-target");

            // Matikan status active dari link navigasi sebelumnya
            navLinks.forEach(item => item.classList.remove("active"));
            // Nyalakan status active di link navigasi yang baru diklik
            link.classList.add("active");

            // Sembunyikan seluruh halaman beralih ke halaman terpilih
            pages.forEach(page => {
                page.classList.remove("active");
                if(page.id === targetPageId) {
                    page.classList.add("active");
                }
            });

            // Gulir layar otomatis kembali ke atas halaman saat menu berpindah
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Otomatis menutup hamburger menu setelah memilih di layar mobile
            mobileMenu.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // --- 2. PENGATURAN RESPONSIVE HAMBURGER MENU MOUSE KLIK ---
    const mobileMenu = document.getElementById("mobile-menu");
    const navMenu = document.querySelector(".nav-menu");

    mobileMenu.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
        navMenu.classList.toggle("active");
    });


    // --- 3. MENYALURKAN DATA OTOMATIS KE HALAMAN BERANDA ---
    // Agar beranda tidak kosong, kita salin produk dari menu dijual ke grid rekomendasi utama
    const dijualCards = document.querySelectorAll("#dijual .property-card");
    const berandaGrid = document.getElementById("beranda-grid");
    
    if(dijualCards.length > 0 && berandaGrid) {
        dijualCards.forEach(card => {
            // Duplikasi isi kartu agar tampil seragam di beranda secara dinamis
            const clone = card.cloneNode(true);
            berandaGrid.appendChild(clone);
        });
    }
});