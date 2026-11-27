# e-Label STAGING v2.0 — pemasangan di akaun sd_import@moh.gov.my

**Jenis keluaran:** Staging / alpha teknikal, **bukan** sistem production siap guna.
**Tarikh:** 26 November 2026.
**Asas sebenar:** Sumber e-Label UAT v1.9.3 (OTP, Google Sheets, Gmail, Drive) yang digunakan sebelum ini, **bukan** app.js demo GitHub yang menyimpan localStorage.

## Objektif fasa ini

- Pendaftaran MySTEP dengan rekod bank draf *metadata sahaja* (bukan pengesahan wang diterima).
- Jana QR automatik selepas rekod berjaya disimpan, boleh cetak semula dan dilekatkan pada fail fizikal.
- Imbas QR → buka laman rekod kes → wajib log masuk OTP → penerima tekan **SAHKAN TERIMA**.
- Sejarah pergerakan **SERAH / TERIMA / SELESAI**, pemegang fail semasa, notifikasi dalaman dan audit tanpa semakan kandungan label.
- **Admin Center** menambah/nyahaktif pegawai dan menetapkan pelbagai peranan tanpa mengedit Sheets.
- Data baru dipisah di bawah akaun `sd_import@moh.gov.my`, tanpa menyentuh UnderTrace atau e-Label UAT v1.9.3 asal.

## A. Sebelum bermula

1. Log masuk Google Workspace sebagai **sd_import@moh.gov.my**. Pastikan akaun ini memang boleh membuka Apps Script, membuat spreadsheet, membuat folder Drive dan menghantar OTP dengan MailApp. Jika akaun hanyalah shared mailbox / kumpulan, projek perlu dimiliki oleh akaun pengguna Workspace berlesen yang dibenarkan.
2. **Jangan** tambah kod ini ke projek UnderTrace, Google Sheets UnderTrace atau Apps Script UAT lama. Cipta projek Apps Script **baharu** bernama `eLabel_STAGING_v2_SD_IMPORT` di bawah sd_import, atau gunakan projek e-Label yang khusus untuk e-Label sahaja.
3. Simpan salinan kod / Project sebelum sebarang perubahan pada projek e-Label sedia ada.

## B. Pasang fail ke projek Apps Script e-Label yang baharu

Dalam editor Apps Script baru, letakkan **semua** fail berikut dari `apps-script/`:

| Nama fail Apps Script | Sumber dalam ZIP | Tindakan |
|---|---|---|
| `Code.gs` | `apps-script/Code.gs` | Gantikan `Code.gs` kosong |
| `CaseStorageNotifications.gs` | `apps-script/CaseStorageNotifications.gs` | Tambah Script |
| `ELabelV2.gs` | `apps-script/ELabelV2.gs` | Tambah Script |
| `StaffPortal.html` | `apps-script/StaffPortal.html` | Tambah HTML |
| `ApplicantPortal.html` | `apps-script/ApplicantPortal.html` | Tambah HTML |
| `QrOffline.html` | `apps-script/QrOffline.html` | Tambah HTML |
| `appsscript.json` | `apps-script/appsscript.json` | Dalam Project Settings, hidupkan Show appsscript.json, masukkan kandungan manifest |

**Jangan sekali-kali tampal Apps Script ini ke repositori GitHub Pages** (Apps Script ialah backend). Frontend STAGING ialah `StaffPortal.html` dalam Apps Script dahulu; laman GitHub demo belum disambungkan ke backend baharu.

## C. Cipta pangkalan data berasingan sekali sahaja

1. Tambah fail script `INSTALL_ONCE.gs` daripada folder `setup-only/` ke Apps Script editor.
2. Jika **projek Apps Script baharu** yang belum ada Script Property `SPREADSHEET_ID`, pilih dropdown fungsi `installNewELABELSdImport` dan tekan **Run**. Terima permintaan OAuth yang diperlukan. Fungsi akan memastikan akaun pelaksana ialah `sd_import@moh.gov.my` dan mencipta satu Sheets STAGING, satu folder Drive STAGING, serta akaun admin awal untuk sd_import.
3. Jika ini **projek e-Label tersendiri yang sudah mempunyai SPREADSHEET_ID** dan database yang benar, **jangan** jalankan fungsi bootstrap. Gunakan `installV2TabsExistingELABEL` untuk tambah tab v2 yang tiada sahaja, selepas sandaran database. Jika akaun/project itu sebenarnya UnderTrace, berhenti.
4. Semak **Execution log**. Untuk bootstrap baharu log mengandungi pautan `PANGKALAN DATA:` dan `FOLDER KES:`. Simpan kedua-dua URL.
5. **PADAM fail `INSTALL_ONCE.gs` daripada projek Apps Script sebelum deploy.** Fungsi installer awam tidak patut didedahkan kepada pengguna portal. Fungsi dalaman bertanda `_` tidak boleh dipanggil melalui `google.script.run`.

**Script Properties** selepas bootstrap:
- `SPREADSHEET_ID`: dijana dalam proses.
- `CASE_ROOT_FOLDER_ID`: dijana dalam proses.
- `SYSTEM_OWNER_EMAIL`: `sd_import@moh.gov.my`.
- `ADMIN_EMAIL`: `asrie@moh.gov.my` (penerima notifikasi KPP asas; boleh laras jika KPP sebenarnya menggunakan akaun lain).
- `ENVIRONMENT`: `STAGING`.
- `V2_EMAIL_ENABLED`: `FALSE` — notifikasi e-mel pergerakan **tidak dihantar** sehingga ujian dibenarkan; notifikasi dalam Sheets tetap direkod.
- `AUTOMATED_EMAIL_ENABLED`: dalam tab SETTINGS bernilai `FALSE` untuk mengelakkan e-mel automatik kepada pemohon sebenar semasa staging.

OTP pegawai tetap dihantar oleh MailApp sebagai sebahagian log masuk. Kunci API / kata laluan tidak diperlukan pada frontend.

## D. Deploy untuk ujian dalaman

1. Save semua fail; pastikan `INSTALL_ONCE.gs` telah dipadam.
2. Deploy → New deployment → Web app. `Execute as`: **Me (sd_import)**. Bagi ujian dalaman, hadkan `Who has access` kepada organisasi/pegawai yang diluluskan jika pilihan tersedia. Semak polisi Workspace KKM sebelum membuka kepada orang luar.
3. Buka URL Web App bersama `?portal=staff`, contohnya `https://script.google.com/macros/s/....../exec?portal=staff` (contoh bentuk, **bukan URL sebenar**).
4. Log masuk OTP sebagai `sd_import@moh.gov.my`. Masuk ke **Admin Center** dan tambah pegawai beralamat @moh.gov.my. Pastikan KPP ada role `KPP`. MySTEP ada role `MYSTEP`. Seorang pegawai boleh pegang lebih daripada satu role, termasuk KPP + REVIEWER.
5. Untuk ujian paling awal, admin boleh sementara menambah role `MYSTEP` kepada akaun sendiri, tetapi operasi sebenar perlu identiti peribadi setiap pegawai bagi audit.

## E. Uji aliran fail fizikal

1. MySTEP daftar rekod ujian satu permohonan. Tambah bank draf percubaan jika mahu; masukkan nombor/tarikh/amaun yang bersifat dummy untuk staging.
2. Selepas simpan, **pop-up label QR** dipaparkan. Klik `Cetak Label QR`; lekatkan pada fail contoh. QR memuatkan pautan ke portal staf dan ID kes sahaja, bukan kata laluan, e-mel atau dokumen.
3. MySTEP buka `Jejak Fail Fizikal`, isi e-mel KPP dan tekan **SERAH**. Status menjadi `MENUNGGU_TERIMA`.
4. Selepas KPP *benar-benar menerima fail*, imbas QR dengan telefon, log masuk OTP dan tekan **SAHKAN TERIMA**. Imbasan **tidak** mengubah rekod secara automatik.
5. KPP membuat `Akuan Terima` dalam Inbox (untuk STAGING, butang ini tidak berfungsi sebelum serahan MySTEP dan penerimaan KPP direkod).
6. KPP boleh menekan `SELESAI` apabila tugasnya siap, kemudian `SERAH` ke pegawai berikutnya. Penerima seterusnya ulang proses.
7. `Lihat Sejarah` memaparkan masa, pengirim, penerima, dan jenis peristiwa. Kes yang belum diterima kekal pending.

## F. Had yang belum disiapkan dalam pakej staging ini

- **Belum** melakukan semakan kandungan label/dokumen (memang di luar skop e-Label).
- Agihan pukal KPP, semakan Level 1 → pengesahan akhir KPP, dan workflow PT → TKPK/PPI masih memerlukan sambungan fungsi role-specific dan ujian operasi.
- Portal pemohon **masih terhad kepada e-mel ujian asal** (`matjeri99@gmail.com`) dan tiada fungsi permintaan/muat naik dokumen tambahan baharu dalam pakej ini. `V2_DOCUMENT_REQUESTS` hanya struktur pangkalan data permulaan.
- Muat naik surat bertandatangan oleh PT / penjana surat pengganti belum disambungkan pada UI versi ini; tab `V2_LETTER_MOVEMENTS` disediakan sebagai persediaan.
- Pendaftaran pukal 20–30 kes sekaligus dan cetak label QR dalam satu halaman belum dibangunkan; satu permohonan satu QR berfungsi di UI staging sahaja selepas deployment sebenar.
- Belum lulus ujian pengguna serentak, had Apps Script/Sheets, kawalan rangkaian MOH atau audit keselamatan rasmi. **Jangan guna data industri sebenar sehingga semua ujian dan kelulusan dipenuhi.**

## G. Ujian tempatan yang telah dibuat oleh penyedia kod

- `node tests/TEST_STORAGE_EMAIL_mock.js` — mock regresi v1.9.3.
- `node tests/TEST_V2_MOVEMENTS_mock.js` — mock pergerakan, token, anti-duplikasi.
- QR ditukarkan daripada matriks kepada imej dan berjaya dibaca menggunakan `cv2.QRCodeDetector` dalam ujian setempat.
- Portal diuji dengan chromium/headless dan respons pelayan palsu; ia **belum diuji pada Apps Script milik sd_import**.

## H. Pemulihan / rollback

Tiada fail UnderTrace atau e-Label UAT lama disentuh. Jika staging gagal, padam / hentikan deployment STAGING sahaja; semua deployment dan database UAT asal terus kekal. Simpan URL Sheet staging dan folder Drive staging untuk diagnostik. Jangan pindah domain GitHub Pages atau menghidupkan notifikasi pemohon sehingga pilot lengkap.
