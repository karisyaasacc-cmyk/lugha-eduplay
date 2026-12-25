# Lugha Eduplay
Website statis (HTML, CSS, JavaScript) tanpa proses build.

## Sebelum online
1. Di `data.js`, ganti link Google Form dan lynk.id di `LINK`.
2. Audio: taruh rekaman MP3 di folder `audio/`, lalu daftarkan di `AUDIO`, contoh: `const AUDIO={"أَلِف":"audio/alif.mp3"};`

## Coba di komputer
Buka `index.html` di browser.

## Unggah ke GitHub
1. Buat akun di github.com, klik **New repository**, beri nama `lugha-eduplay`, lalu **Create**.
2. Klik **uploading an existing file**, seret SEMUA isi folder ini (termasuk folder `assets` dan `audio`), lalu **Commit changes**.
`index.html` harus berada di tingkat paling atas repository.

Alternatif lewat terminal:

    git init && git add . && git commit -m "Lugha Eduplay"
    git branch -M main
    git remote add origin https://github.com/USERNAME/lugha-eduplay.git
    git push -u origin main

## Deploy ke Vercel
1. Masuk vercel.com dengan akun GitHub.
2. **Add New > Project**, lalu **Import** `lugha-eduplay`.
3. Framework Preset: **Other**. Build Command dikosongkan.
4. Klik **Deploy**. Setiap commit baru akan ter-deploy otomatis.
