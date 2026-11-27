PLANTLAB — PROTOTIPE MOBILE VERSI 0.3
Mata kuliah: Struktur dan Perkembangan Tumbuhan
Fokus: jaringan meristem, perkecambahan, pertumbuhan primer dan sekunder, serta faktor pertumbuhan.

PENAMBAHAN VERSI 0.3
- Aktivitas eksperimen konseptual: mahasiswa mengubah ketersediaan air, cahaya, unsur hara, dan suhu.
- Umpan balik kualitatif tentang faktor pembatas dan kondisi pertumbuhan.
- Navigasi mobile diperbarui dengan tab Eksperimen.
- Tersedia aktivitas eksplorasi 3D/AR, materi, kuis formatif, dan AI Tutor.

KOMPONEN
- index.html: antarmuka mobile-first dan seluruh aktivitas interaktif.
- manifest.webmanifest dan sw.js: dukungan PWA dasar.
- server.js: server web dan backend AI Tutor.
- package.json: perintah menjalankan server.
- .env.example: contoh konfigurasi environment (jangan unggah API key).

MENJALANKAN DI LAPTOP
1. Instal Node.js versi 20 atau lebih baru.
2. Buka terminal pada folder plant_growth_mobile.
3. Atur OPENAI_API_KEY sebagai environment variable server. Contoh PowerShell:
   $env:OPENAI_API_KEY="API_KEY_ANDA"
   $env:OPENAI_MODEL="gpt-6.2-sol"
   node server.js
4. Buka http://localhost:3000.
5. Tanpa API key, AI Tutor tetap memiliki mode demonstrasi lokal.

MENGUJI DI ANDROID
1. Hosting aplikasi pada alamat HTTPS.
2. Buka menggunakan Chrome Android.
3. Untuk pemasangan PWA, gunakan menu browser Add to Home Screen / Tambahkan ke Layar Utama.
4. AR memerlukan perangkat/browser yang mendukung WebXR immersive-ar dan ARCore, serta izin kamera. Dukungan perangkat harus diuji.

FITUR UTAMA
- Materi jaringan meristem apikal, lateral, dan interkalar.
- Pertumbuhan primer dan sekunder.
- Visualisasi 3D konseptual dan tahap biji, radikula, kecambah, tanaman muda.
- Mode WebXR AR untuk penempatan model jika perangkat mendukung.
- Eksperimen konseptual faktor air, cahaya, unsur hara, dan suhu.
- Kuis formatif dengan umpan balik.
- AI Tutor: Responses API jika API key tersedia; mode demonstrasi lokal jika tidak.

CATATAN ILMIAH
- Simulasi faktor lingkungan hanya bersifat kualitatif-konseptual. Angka slider bukan data eksperimen, bukan ukuran optimum universal, dan bukan prediksi laju pertumbuhan.
- Model 3D adalah ilustrasi konseptual, bukan rekonstruksi anatomi berskala atau hasil pengamatan mikroskopis.
- Model AR menempatkan objek 3D prosedural; bukan pemindaian tumbuhan nyata.
- AI memerlukan koneksi internet, konfigurasi backend, akun API, dan dapat dikenai biaya.
- API key hanya boleh disimpan di environment server, bukan di frontend atau repositori publik.
- Materi dan visual harus ditinjau dosen/ahli botani sebelum digunakan sebagai materi final.

SARAN ALUR DEMONSTRASI 19 MENIT
1. Orientasi dan capaian pembelajaran: 2 menit.
2. Materi jaringan meristem: 4 menit.
3. Eksplorasi model 3D/AR dan tahapan pertumbuhan: 5 menit.
4. Eksperimen faktor pertumbuhan: 4 menit.
5. AI Tutor dan kuis formatif: 4 menit.

VERSI 0.4: ditambahkan diagram anatomi meristem skematis, animasi tahap pembelahan sel, simulasi pertumbuhan primer/sekunder, riwayat skor kuis lokal dan ekspor laporan. Lihat ANDROID_APK_GUIDE.txt untuk langkah membangun APK.
