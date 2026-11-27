# e-Label STAGING v2.0.1 — Patch KPP / Penyemak / Pengesahan Akhir

**Tarikh:** 27 November 2026. **Status:** Pakej patch untuk UAT terkawal; BELUM dideploy ke akaun `sd_import@moh.gov.my`.

## Perubahan yang selesai dalam pakej

- `staffKppQueue`, `staffKppReceive`: benarkan pemegang role **KPP**, bukan memerlukan `SUPER_ADMIN` sahaja.
- `staffRegister`: benarkan MySTEP dengan multi-role (bukan hanya primary role `MYSTEP`).
- KPP boleh memilih seorang penyemak **bagi satu kes** yang sudah diterima; termasuk dirinya sendiri apabila memegang peranan KPP.
- Penyemak menanda **Level 1 Selesai** selepas fail fizikal telah disahkan TERIMA; **tiada semakan dokumen digital**.
- Status baharu `KPP_FINAL_PENDING`; KPP mesti memegang fail fizikal untuk **Sahkan Akhir** atau **Pulangkan**.
- Setelah disahkan, status bertukar kepada `LETTER`; jika dipulangkan, kembali ke `REVIEW`.
- Sejarah dan timeline pemohon dikemas kini untuk mencerminkan pengesahan KPP serta pergerakan surat.
- Rekod Serah–Terima, QR, OTP dan Admin Center daripada pakej staging sebelumnya dikekalkan.

## Tiga fail yang perlu diganti dalam projek Apps Script STAGING yang sama

Sebelum mengganti, **buat salinan sandaran versi Apps Script semasa**. Buka projek Apps Script `eLabel_STAGING_v2` bawah `sd_import@moh.gov.my` (bukan UnderTrace) dan ganti penuh kandungan fail:

1. `apps-script/Code.gs`
2. `apps-script/ELabelV2.gs`
3. `apps-script/StaffPortal.html`

Fail `ApplicantPortal.html`, `CaseStorageNotifications.gs`, `QrOffline.html` dikekalkan. **Jangan jalankan `INSTALL_ONCE.gs` lagi, jangan buat database atau folder baharu, dan jangan tukar `SPREADSHEET_ID` / `CASE_ROOT_FOLDER_ID`.**

Manifest `apps-script/appsscript.json` dalam ZIP hanya contoh termasuk `userinfo.email`: kekalkan manifest semasa jika sudah mempunyai semua skop dan tetapan yang diperlukan. Jangan timpa buta-buta.

Setelah disimpan, Deploy > Manage deployments > Edit > New version. Uji hanya dengan data rekaan dalam STAGING.

## Urutan ujian P0

1. MySTEP daftar kes -> QR -> MySTEP SERAH ke KPP -> KPP TERIMA fizikal -> KPP Akuan Terima.
2. KPP pilih penyemak aktif dalam Inbox KPP -> **Agih Penyemak**.
3. KPP SERAH fail kepada penyemak -> penyemak TERIMA selepas fail fizikal diterima.
4. Penyemak selesai kerja semakan di luar sistem -> klik **Selesai Level 1**.
5. Penyemak SERAH semula kepada KPP -> KPP TERIMA.
6. KPP klik **Sahkan Akhir**, atau **Pulangkan** untuk ujian pembetulan. KPP yang menjadi penyemak Level 1 sendiri boleh menamatkan Level 1 dan mengesahkan akhir jika masih memegang fail.
7. Semak `TASKS`, `APPLICATIONS`, `STATUS_HISTORY`, `AUDIT_LOG` untuk kes yang sama.

## Keputusan ujian setempat

- `node tests/TEST_KPP_FLOW_mock.js`: PASS
- `node tests/TEST_V2_MOVEMENTS_mock.js`: PASS
- `node tests/TEST_STORAGE_EMAIL_mock.js`: PASS
- Semakan sintaks `Code.gs`, `ELabelV2.gs` dan JavaScript StaffPortal: PASS

**Had ujian:** mock tempatan sahaja, belum ujian Apps Script live / Google Sheets akaun operasi.

## BELUM siap / belum lulus UAT

- Borang dokumen tambahan pemohon, permintaan penyemak, dan muat naik fail ke Drive.
- Penjana surat / pergerakan PT hingga surat bertandatangan, muat naik dan makluman akhir.
- E-mel automatik bagi setiap peringkat serta mekanisme retry; jangan anggap sudah dihantar.
- Bulk assign 20–30 kes, bulk import 19 pegawai dan hak `VIEW_STATUS`.
- Ujian beban, audit akses, sesi OTP semua peranan dan frontend GitHub Pages.
- Pembuangan aliran penyemak surat warisan daripada semua API lama masih perlu dibuat (portal staging baharu tidak menggunakan aliran lama untuk semakan Level 1).

## Keselamatan / skop

Kod ini tidak menyemak label dalam sistem. Tiada data industri sebenar harus digunakan sehingga ujian, kawalan akses, notifikasi dan fail selesai. Pengguna yang memegang QR tetap memerlukan sesi OTP dan kebenaran untuk mengesahkan TERIMA.
