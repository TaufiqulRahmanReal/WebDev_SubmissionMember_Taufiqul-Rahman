# Student Task – Aplikasi To Do List

Aplikasi pengatur tugas (Soal 3: Studi Kasus II) dengan fitur CRUD penuh.
Dibuat dengan HTML, CSS, dan JavaScript murni (Pendekatan A: Client-Side, data disimpan di `localStorage`).

## Fitur
- **Create** – tombol `+` di Home, isi nama, deadline, dan notes.
- **Read** – daftar task di Home dan halaman detail.
- **Update** – ubah isi task (tombol *Edit*) dan tandai selesai (*Mark as Done* / *Undone*).
- **Delete** – tombol *Delete* di halaman detail (dengan konfirmasi).
- Login sederhana (mock): isi email valid dan password apa saja.
- Responsif: tampil seperti layar ponsel di desktop, penuh layar di mobile.

## Cara Menjalankan
Tidak perlu instalasi. Buka `index.html` di browser, atau jalankan server lokal:

    npx serve .
    # atau
    python -m http.server 8000

## Struktur Proyek
    index.html
    css/style.css
    js/storage.js   – pembungkus localStorage
    js/tasks.js     – logika CRUD, sesi login, format tanggal
    js/dom.js       – helper pembuat elemen DOM
    js/views.js     – tampilan tiap layar (Login, Home, Form, Detail)
    js/app.js       – router berbasis hash
