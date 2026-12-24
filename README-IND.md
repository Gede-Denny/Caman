# Caman - Analisis Jenis Kain & Rekomendasi Perawatan Pakaian
**Bahasa:** [English](README.md) | Bahasa Indonesia

**Caman** adalah aplikasi berbasis website dengan konsep *mobile-first* (dirancang khusus agar nyaman diakses melalui layar *smartphone*) yang membantu pengguna merawat pakaian dengan lebih tepat. Menggunakan teknologi **kecerdasan buatan (AI)** dari **Google Teachable Machine** dan **TensorFlow.js**, Caman mampu mengenali jenis kain pakaian hanya dari sebuah foto, lalu langsung memberikan panduan cara mencuci, mengeringkan, dan menyetrika yang sesuai dengan karakteristik kain tersebut.

Website ini dibangun menggunakan teknologi web standar (**HTML, CSS, dan JavaScript**) tanpa memerlukan server *backend* yang rumit, karena seluruh proses analisis gambar oleh AI berjalan langsung di perangkat (*browser*) pengguna.

## Fitur-Fitur Utama

* **Pemindaian Kain Berbasis AI:** Pengguna dapat mengunggah foto pakaian dari galeri atau memotret langsung menggunakan kamera belakang ponsel (`capture="environment"`), lalu AI akan mengidentifikasi jenis kainnya secara otomatis beserta tingkat keyakinannya (*confidence score*).

* **Rekomendasi Perawatan Lengkap:** Setelah jenis kain terdeteksi, sistem menampilkan panduan terperinci yang terbagi ke dalam tiga kategori utama: **Cara Mencuci**, **Cara Mengeringkan**, dan **Cara Menyetrika**, ditambah tips perawatan umum.

* **Validasi Keakuratan Gambar:** Jika foto yang dimasukkan kurang jelas atau tingkat keyakinan AI berada di bawah **60%**, sistem akan memberikan peringatan agar pengguna mengambil ulang foto dengan pencahayaan yang lebih baik.

* **Katalog Edukasi Jenis Kain:** Menyediakan informasi ringkas mengenai lima jenis kain yang didukung oleh sistem—yaitu **Cotton**, **Polyester**, **Wool**, **Viscose**, dan **Cotton-Polyester (Drill)**.

* **Navigasi *Sidebar* Responsif:** Menu geser (*slide-out sidebar*) yang rapi dan mudah dijangkau dengan satu tangan di layar ponsel, dilengkapi *overlay* gelap untuk memudahkan perpindahan antar halaman.

## Halaman yang Tersedia

Website Caman terdiri dari **4 halaman utama** yang saling terhubung:

1. **Beranda (`index.html`)**
   Halaman pembuka yang memperkenalkan fungsi utama Caman secara singkat. Di dalamnya terdapat bagian *social proof* (ikon avatar pengguna), judul utama, deskripsi singkat, serta dua tombol ajakan bertindak (*Call to Action*): **Mulai Sekarang!** (mengarah ke halaman Scan) dan **Pelajari Cara Kerjanya** (mengarah ke halaman Cara Kerja).

2. **Scan (`scan.html`)**
   Halaman inti tempat pengguna memindai pakaian. Pengguna dapat memilih tombol **Jelajahi** (untuk mengambil foto dari galeri) atau **Ambil Foto** (untuk membuka kamera). Setelah foto tampil di area pratinjau, tombol **Analisis Sekarang** akan memproses gambar dan menampilkan kartu hasil lengkap beserta tombol **Analisis Lainnya** untuk mengulang pemindaian.

3. **Cara Kerja (`cara_kerja.html`)**
   Halaman panduan yang menampilkan 3 contoh foto yang benar, penjelasan singkat mengenai Caman, serta 6 langkah berurutan cara menggunakan website. Di bagian bawah terdapat tombol **Pelajari Jenis Kain** yang mengarahkan pengguna ke halaman Jenis Kain.

4. **Jenis Kain (`jenis_kain.html`)**
   Halaman referensi yang berisi daftar 5 jenis bahan kain yang dapat dipindai oleh Caman. Setiap kain ditampilkan dalam kartu tersendiri yang menjelaskan sifat serat dan contoh penggunaan pakaiannya sehari-hari.

## Bagaimana Cara Kerjanya?

Alur kerja sistem Caman dari sisi pengguna hingga pemrosesan AI di balik layar berjalan dalam 6 langkah sederhana:

1. **Buka Halaman Scan:** Pengguna masuk ke halaman `scan.html` melalui tombol di Beranda atau melalui menu *sidebar* navigasi.

2. **Pilih atau Ambil Foto Pakaian:** Pengguna mengunggah gambar pakaian (format JPG/PNG) dari galeri atau memotret serat kain secara langsung dengan kamera.

3. **Pratinjau & Klik Analisis:** Gambar ditampilkan pada kotak pratinjau di layar. Saat pengguna menekan tombol **Analisis Sekarang**, JavaScript mulai memuat model AI dari Teachable Machine.

4. **Proses Prediksi oleh AI:** Model AI menganalisis pola visual pada foto dan menghasilkan nilai probabilitas untuk setiap kategori kain. Sistem kemudian mengurutkan hasil dari nilai persentase tertinggi.

5. **Pengecekan Tingkat Keyakinan (*Threshold*):** Sistem memeriksa apakah persentase keyakinan prediksi tertinggi mencapai minimal **60%**. Jika di bawah batas tersebut, pengguna diminta memotret ulang dengan pencahayaan yang lebih terang.

6. **Menampilkan Rekomendasi Perawatan:** Jika lolos pengecekan, sistem mencocokkan nama kain yang terdeteksi dengan *database* lokal di `js/scan.js`, lalu menampilkan nama kain beserta persentase keyakinan AI dan seluruh panduan perawatannya di layar.

## Struktur Folder Proyek

```
├── index.html          # Halaman Beranda
├── scan.html           # Halaman Pemindaian AI
├── cara_kerja.html     # Halaman Panduan Cara Kerja
├── jenis_kain.html     # Halaman Katalog Jenis Kain
├── css/
│   ├── global.css      # Variabel warna, tipografi, & layout mobile
│   ├── side_nav.css    # Styling sticky header & sidebar navigasi
│   ├── beranda.css     # Styling halaman Beranda
│   ├── scan.css        # Styling halaman Scan
│   ├── cara_kerja.css  # Styling halaman Cara Kerja
│   └── jenis_kain.css  # Styling halaman Jenis Kain
├── js/
│   ├── nav.js          # Logika buka/tutup menu sidebar
│   └── scan.js         # Logika AI Teachable Machine & database kain
└── images/             # Aset gambar contoh & avatar

```

## Teknologi yang Digunakan

* **HTML5 & CSS3** (Google Fonts: *Plus Jakarta Sans*, Ikon: *Material Symbols Outlined*)

* **JavaScript (Vanilla)**

* **TensorFlow.js** & **Google Teachable Machine Image Model**