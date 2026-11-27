# e-Label v2.0 STAGING — nota perubahan

- Berdasarkan sumber e-Label v1.9.3 (bukan demo GitHub lama).
- Tambahan `ELabelV2.gs`: pengurusan pegawai dinamik + multi-role, pergerakan SERAH/TERIMA/SELESAI, bank draf, QR deep-link.
- Pendaftaran menghasilkan ID berawalan `EL-STG-YYYY-00001` dalam persekitaran STAGING sahaja.
- Portal pegawai tidak lagi hardcode dua pilihan akaun; e-mel @moh.gov.my yang diluluskan melalui Admin Center boleh login OTP.
- MySTEP: medan nombor bank draf, bank, tarikh dan amaun (metadata sahaja); pop-up cetak QR selepas daftar.
- QR Offline: browser-side SVG v10-L tanpa API QR luaran. Pautan dilindungi log masuk OTP.
- Portal operasi: rekod pergerakan dan senarai sejarah fail fizikal, status pending, validasi penerima, anti-duplikasi request_id.
- Admin Center: nama, jabatan, status aktif, beberapa role, audit.
- Infrastruktur staging: fungsi bootstrap database serta folder Drive atas akaun `sd_import@moh.gov.my` dalam projek e-Label berasingan.
- Pendaftaran & pemilik status lama tidak dipadam. Portal pemohon semasa kekal, masih berstatus UAT.
- E-mel automatik aplikasi dimatikan dalam staging; OTP pegawai kekal.
- Ujian Node mock v1.9.3 dan pergerakan v2 lulus; QR diuji dekod; UI Chromium mock lulus.
- **Belum** deploy/pasang ke akaun `sd_import@moh.gov.my` atau mengubah repo GitHub live.
