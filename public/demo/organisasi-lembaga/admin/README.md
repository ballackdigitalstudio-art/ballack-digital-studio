# KNPI Admin CMS — status dan langkah integrasi

## Yang sudah dibuat
- Halaman admin prototipe: `/demo/organisasi-lembaga/admin/`
- Menu Ringkasan, Berita & Postingan, dan Agenda Kegiatan.
- Form tambah, ubah, hapus; pencarian; status draf/terbit simulasi.
- Data prototipe disimpan di localStorage browser yang sedang digunakan.
- Halaman diberi label prototipe dan `noindex,nofollow`.

## Batasan yang harus dipahami
Ini **belum merupakan CMS multi-pengguna**. Data hanya berada di browser/perangkat yang sama. Status "Terbit (simulasi)" tidak menerbitkan apa pun ke website publik. Belum ada autentikasi, otorisasi, database online, upload gambar, atau API. Jangan masukkan data rahasia atau mengandalkan prototipe ini untuk operasional organisasi.

## Arsitektur target
1. Halaman publik tetap menjadi tampilan pembaca.
2. Dashboard admin terpisah dari halaman publik.
3. Cloudflare Access melindungi rute admin dan API; identitas pengguna diverifikasi di sisi server. Jangan mengandalkan URL tersembunyi atau pemeriksaan role di JavaScript.
4. Cloudflare Pages Functions menyediakan API untuk berita dan agenda.
5. Cloudflare D1 menyimpan organisasi, anggota, postingan, dan agenda. Draft tidak boleh muncul di endpoint publik.
6. Cloudflare R2 menyimpan gambar; API memvalidasi tipe, ukuran, dan hak akses sebelum menyimpan metadata.
7. Setiap permintaan API admin memeriksa identitas dan peran: owner/admin/editor. Semua query dibatasi berdasarkan organization_id agar data antar-klien terisolasi.

## Skema database
Draft migrasi D1 ada di `database/schema.sql`. Skema ini belum diterapkan ke akun Cloudflare mana pun.

## Checklist sebelum dipakai konsumen
- [ ] Buat database D1 dan terapkan migrasi.
- [ ] Konfigurasikan Cloudflare Access untuk dashboard dan endpoint admin.
- [ ] Daftarkan identitas anggota dan peran mereka.
- [ ] Bangun Pages Functions untuk CRUD berita dan agenda dengan validasi server-side.
- [ ] Hubungkan dashboard ke API; hilangkan localStorage sebagai sumber data utama.
- [ ] Hubungkan halaman publik ke endpoint read-only yang hanya mengirim konten published.
- [ ] Tambahkan unggah gambar melalui R2.
- [ ] Uji akses tanpa login, lintas organisasi, editor/admin, dan sanitasi konten.
- [ ] Lakukan uji coba end-to-end sebelum menawarkan CMS ini ke pelanggan.

Jangan menaruh password, token, secret, atau ID database dalam kode frontend/repository.
