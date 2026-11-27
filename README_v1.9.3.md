# e-Label UAT v1.9.3 — E-mel Pengesahan, Nombor Unik dan Folder Drive

**Tarikh:** 23 November 2026  
**Sasaran:** tambah fungsi sebenar ke Apps Script v1.9.1 yang telah diuji.  
**GitHub Pages:** `https://asriemuda.github.io/eLabel/` (tidak perlu ubah repo frontend untuk ujian ini).  
**Spreadsheet:** `13j1HcYTD3cbff-jO9RgJdNDApSSlXNCkNdZOe0DDxYA`.

## 1. Yang sudah disediakan dalam Google Drive dan Sheets

- Folder UAT: `eLABEL_UAT_CASE_FILES`, ID `1RRUJxVPmICvKH58dohEyXY_IrMUD0vHE`.
- Subfolder: `COMPANIES/ABCDEFG__1234567/EL-UAT-2026-00001`.
- Enam subfolder dalam kes: `01_TERIMAAN`, `02_SEMAKAN_LABEL`, `03_DOKUMEN_TAMBAHAN`, `04_SURAT_DRAF`, `05_SURAT_BERTANDATANGAN`, `06_BUKTI_EDARAN`.
- Tab baharu dalam Sheets: `CASE_FOLDERS` (pemetaan ID syarikat, ID permohonan, folder dan status sinkronisasi).
- `SETTINGS!B5` (`AUTOMATED_EMAIL_ENABLED`) telah ditukar kepada `TRUE` untuk ujian UAT. Kod v1.9.3 **masih memeriksa allowlist penerima** sebelum menghantar.
- Folder rujukan projek terdahulu tidak membenarkan sambungan Google Drive ini menulis (HTTP 403). Folder baharu diwujudkan di My Drive akaun tersambung, **bukan** di dalam folder rujukan tersebut.

**Penting:** folder Google Drive yang telah dicipta ialah *persediaan UAT*. Ia belum menjamin akaun yang menjalankan Apps Script mempunyai akses. Jangan simpan maklumat rasmi/sensitif sebelum semakan hak akses dan tadbir urus ICT.

## 2. Pemasangan kod Apps Script

1. Buka projek Apps Script **yang sedang digunakan untuk portal OTP**. Sandarkan versi semasa terlebih dahulu.
2. Gantikan `Code.gs` dengan versi di direktori `apps-script/Code.gs`.
3. **Tambah fail Apps Script baharu** bernama `CaseStorageNotifications.gs`, dan tampal kandungan `apps-script/CaseStorageNotifications.gs`.
4. Gantikan `StaffPortal.html` dan `ApplicantPortal.html` dengan versi dibekalkan.
5. Kemas kini `appsscript.json` (tambah scope Google Drive). Jika ada penyesuaian lain dalam manifest semasa, gabungkan; jangan buang scope yang diperlukan.
6. Simpan. Semak nama fail: `Code.gs`, `CaseStorageNotifications.gs`, `StaffPortal.html`, `ApplicantPortal.html`.
7. Tambah/tetapkan **Script Properties**:

   - `SPREADSHEET_ID` = `13j1HcYTD3cbff-jO9RgJdNDApSSlXNCkNdZOe0DDxYA`
   - `CASE_ROOT_FOLDER_ID` = `1RRUJxVPmICvKH58dohEyXY_IrMUD0vHE`
   - `ADMIN_EMAIL` = `asrie@moh.gov.my`
   - `UAT_EMAIL_ALLOWLIST` = `matjeri99@gmail.com,asrie@moh.gov.my,sd_import@moh.gov.my`
   - `PUBLIC_HOME_URL` = `https://asriemuda.github.io/eLabel/`
   - `STAFF_PORTAL_URL` = URL `/exec` deployment Apps Script sedia ada **tanpa** `?portal=staff`
   - `APPLICANT_PORTAL_URL` = URL `/exec` deployment Apps Script sedia ada (sama jika portal dikendalikan oleh `doGet`).

8. **Kebenaran Drive:** akaun yang menjalankan Apps Script (Execute as: deployer) mesti mendapat akses **Editor** kepada folder `CASE_ROOT_FOLDER_ID`. Jika akaun Google Workspace KKM tidak boleh menerima perkongsian rentas akaun, **jangan melemahkan dasar keselamatan**; cipta folder induk yang diluluskan dalam Drive akaun yang digunakan untuk menjalankan Apps Script, kemudian guna ID folder itu sebagai `CASE_ROOT_FOLDER_ID`.
9. Apps Script → **Deploy → Manage deployments → Edit → New version → Deploy**. Sahkan permintaan skop Google Drive. Pastikan URL `/exec` tidak bertukar jika sunting deployment sedia ada.
10. Log masuk portal pegawai melalui `.../exec?portal=staff` dan pemohon melalui `.../exec`. Jangan gunakan frontend GitHub dummy untuk menguji transaksi ini.

## 3. UAT sebenar — satu permohonan baru

1. **MySTEP** `sd_import@moh.gov.my`: login OTP, daftar permohonan ujian baharu, e-mel pemohon `matjeri99@gmail.com`.
2. Selepas klik Simpan, paparan perlu menunjukkan **nombor ID** dan status **Folder Drive tersedia**. Jika `PENDING_ACCESS`, KPP boleh tekan `Semak Folder` selepas folder induk diberikan akses Editor.
3. Semak `APPLICATIONS`, `PRODUCTS`, `COMPANIES`, `STATUS_HISTORY`, `AUDIT_LOG`, `CASE_FOLDERS` — semua mesti menggunakan nombor ID yang sama.
4. Semak Gmail pemohon: subjek **`e-Label UAT — Pengesahan Terimaan EL-UAT-...`** dengan nombor unik dan pautan Portal Pemohon OTP.
5. Semak inbox KPP: subjek **`e-Label UAT — Tindakan KPP diperlukan: EL-UAT-...`**; klik pautan, login OTP, rekod permohonan yang berkaitan diserlahkan untuk akuan terima.
6. **KPP** `asrie@moh.gov.my` buat Akuan Terima.
7. **Pemohon** login OTP, cari mengikut nombor ID dan sahkan dua peringkat timeline telah selesai.
8. Semak `NOTIFICATIONS`: dua notifikasi e-mel berstatus `SENT`; jika `FAILED`, punca perlu disemak dan fungsi `staffRetryEmail` untuk Super Admin tersedia dalam backend. Jika `DISABLED` atau `BLOCKED_UAT`, semak tetapan/allowlist.

**Rekod `EL-UAT-2026-00001` adalah kes sebelum kod ini dideploy. Jangan jangka e-mel pengesahan awal dihantar secara retroaktif.** Klik `Semak Folder` pada rekod tersebut setelah akaun Apps Script diberikan akses Drive; status dalam `CASE_FOLDERS` sepatutnya menjadi `READY`.

## 4. Penyimpanan fail dan surat

- Untuk syarikat dengan nombor pendaftaran yang sama, aplikasi baharu menggunakan semula `company_id` dan folder syarikat; setiap `application_id` mendapat subfolder tersendiri.
- Data status, carian dan jejak audit kekal dalam **Google Sheets**. Folder Drive **menempatkan fail** (dokumen permohonan, label, dokumen tambahan, draf surat, PDF ditandatangani dan bukti edaran).
- Portal Pemohon kini menyediakan **carian nombor permohonan** untuk rekod milik e-mel OTP yang disahkan.
- Kaedah muat turun PDF telah disediakan tetapi **hanya membenarkan fail dengan `LETTERS.letter_status = SENT`, `signed_drive_id` yang sah, dan `sent_to_applicant_at` diisi**. Fail mesti PDF maksimum 5MB dalam UAT, dan pemohon mesti mempunyai e-mel yang sepadan dengan `APPLICATIONS`.
- **Belum siap:** muat naik fail sebenar ke Drive, penjanaan PDF dan proses menanda surat sebagai telah ditandatangani serta *menghantar PDF surat melalui e-mel*. Ini memerlukan modul Penjana Surat/Letter Reviewer selepas UAT aliran teras. Jangan tandakan kelulusan rasmi automatik.

## 5. Keselamatan

- Pautan e-mel hanya memuatkan ID kes; **bukan** token login atau pautan terus Google Drive. Setiap tindakan memerlukan OTP dan peranan betul.
- E-mel UAT hanya kepada allowlist yang dinyatakan. Untuk pengunaan sebenar dengan pelbagai pemohon, tukar model allowlist selepas semakan keselamatan/kelulusan, bukan mematikan kawalan secara sembarangan.
- Folder bukti tidak dikongsi secara umum; fail tidak boleh dimuat turun melalui URL Drive terbuka.
- Tiada perubahan dibuat kepada Excel sejarah atau repository GitHub dalam pakej ini.

## 6. Nota pembangunan

Kod dibina daripada pakej v1.9.1 yang tersedia, **bukan ditarik terus daripada deployment Apps Script yang sedang berjalan**. Sebelum replace, bandingkan dengan salinan terakhir sekiranya bos ada membaiki fail Apps Script selepas ujian sebelumnya. Ujian setempat mock telah lulus; penghantaran e-mel dan folder melalui Apps Script sebenar belum diuji selepas deployment baharu.
