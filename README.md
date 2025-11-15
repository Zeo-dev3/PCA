# 🧠 PCA Image Compressor

Aplikasi web interaktif yang menggunakan **Principal Component Analysis (PCA)** untuk melakukan **kompresi gambar berbasis reduksi dimensi**.  
Dibangun dengan **Flask (Python)** di sisi backend dan **React + Tailwind + Framer Motion** di sisi frontend.

---

## 🚀 Fitur Utama

- 📤 Upload gambar (JPG/PNG)
- 🧩 Proses kompresi otomatis dengan **PCA**
- 📊 Rekonstruksi gambar dari komponen utama
- 💾 Download hasil kompresi
- ⚡ Antarmuka modern dan interaktif dengan animasi halus
- 🔁 Backend Flask yang terhubung melalui REST API

---

## 📂 Struktur Proyek

```

pca-image-compressor/
├── backend/
│ ├── app.py # Server Flask (API)
│ ├── pca_utils.py # Implementasi algoritma PCA
│ └── requirements.txt # Daftar dependensi backend
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx # Komponen utama React
│ │ └── index.css
│ └── package.json # Konfigurasi frontend
│
└── README.md # Dokumentasi proyek

```

---

## 🧮 Dasar Teori Singkat

**Principal Component Analysis (PCA)** adalah teknik reduksi dimensi yang memproyeksikan data ke sumbu-sumbu baru (komponen utama) yang memaksimalkan variansi.
Dalam konteks citra, PCA digunakan untuk mengurangi redundansi informasi antar piksel.

Langkah-langkah utamanya:

1. Konversi gambar ke array matriks.
2. Kurangi nilai setiap piksel dengan nilai rata-rata kolom (mean centering).
3. Hitung matriks kovarians.
4. Cari **nilai eigen (eigenvalue)** dan **vektor eigen (eigenvector)**.
5. Pilih `n` komponen utama terbesar (sesuai jumlah komponen yang diinginkan).
6. Proyeksikan data ke ruang baru dan rekonstruksi ulang gambar.

---

## ⚙️ Instalasi & Menjalankan Proyek

### 1️⃣ Backend (Flask)

```bash
cd backend
python -m venv venv
source venv/bin/activate   # (Linux/Mac)
venv\Scripts\activate      # (Windows)
pip install -r requirements.txt
python app.py
```

Server akan berjalan di:
📡 `http://localhost:5000`

### 2️⃣ Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

Frontend dapat diakses di:
🌐 `http://localhost:5173`

---

## 🧰 Dependensi Utama

**Backend**

- Flask
- Flask-CORS
- NumPy
- Pillow

**Frontend**

- React
- Tailwind CSS
- Framer Motion
- Axios

---

## 💡 Cara Menggunakan

1. Jalankan backend (`app.py`) dan frontend secara bersamaan.
2. Buka halaman web `http://localhost:5173`.
3. Unggah gambar (format `.png` atau `.jpg`).
4. Tunggu hingga proses PCA selesai.
5. Lihat hasil rekonstruksi dan unduh hasilnya.

---

🧩 _Project ini dibuat sebagai tugas besar mata kuliah aljabar linear untuk tujuan pembelajaran dan demonstrasi konsep PCA dalam kompresi citra._
