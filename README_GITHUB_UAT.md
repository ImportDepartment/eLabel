# e-Label GitHub UAT Gateway — 27 November 2026

## Apa yang telah dibetulkan

- Menggantikan dashboard `localStorage` demo lama, yang memberikan gambaran palsu bahawa data Google Sheets sudah disegerakkan.
- Menghapuskan pautan UAT v1.9.3 ke akaun lama (`AKfycbwqQB...`).
- Pautan staf dan pemohon menunjuk kepada deployment e-Label STAGING di bawah `sd_import@moh.gov.my` yang pernah digunakan pada 26 November 2026 berdasarkan screenshot.
- Reka bentuk responsif untuk desktop/telefon, sepadan tema navy e-Label.
- Menyokong pautan QR masuk melalui `https://importdepartment.github.io/eLabel/?case=EL-STG-2026-00001` (memerlukan QR dilabelkan dengan pautan itu; QR lama mungkin masih terus ke Apps Script).
- Tidak meminta kata laluan atau OTP di GitHub; login berlaku pada Apps Script.

## Penting: batas UAT ini

Ini **pintu masuk GitHub**, bukan dashboard operasi yang sudah dipindahkan sepenuhnya.
Semua tindakan sebenar (daftar, terima, semak, agih, serah/terima, admin) masih dilaksanakan pada halaman Apps Script, yang memiliki `google.script.run`, OTP, peranan, Sheets dan Drive.

GitHub Pages tidak mempunyai backend sendiri. Untuk melaksanakan keseluruhan dashboard di GitHub tanpa mengalih pengguna ke Apps Script, kita perlu membina dan menguji API cross-origin yang selamat. Jangan guna JSONP, `no-cors`, token OTP dalam URL atau `localStorage` sebagai pengganti API.

## Upload ke repo

1. Buka https://github.com/ImportDepartment/eLabel (branch `main`).
2. `Add file` → `Upload files`.
3. Upload **keempat-empat fail**: `index.html`, `styles.css`, `app.js`, `config.js` ke akar repo. Sahkan **Replace existing files**.
4. `Commit changes`.
5. Buka https://importdepartment.github.io/eLabel/ dan hard refresh Ctrl+Shift+R jika perlu. HTML mengandungi parameter versi untuk memecahkan cache CSS/JS.
6. Klik **Portal Pegawai**, login OTP di Apps Script dan semak ID `EL-STG-2026-00001` (bukan `EL-UAT-2026-00001`).

## Semak sebelum UAT patch 2.0.1

Pautan dalam `config.js` diambil daripada deployment `eLabel_STAGING_v2` dalam screenshot, **bukan deployment baharu patch 2.0.1 yang belum dapat disahkan di sini**. Jika patch v2.0.1 telah dideploy pada URL lain, kemas kini **dua baris** `staffPortalUrl` dan `applicantPortalUrl` dalam `config.js` menggunakan URL `/exec` yang baharu. `index.html` tidak perlu diubah.

## Nota operasi

- Jangan upload Apps Script `Code.gs` atau sebarang token/secrets ke GitHub awam.
- Jika `?portal=staff` membuka akaun/projek lama, semak URL dalam `config.js` dan pastikan Apps Script v2.0.1 telah dideploy sebagai `New version`.
- Notifikasi e-mel dan workflow KPP masih perlu UAT penuh; halaman GitHub ini tidak membuktikan fungsi itu sudah lulus.
