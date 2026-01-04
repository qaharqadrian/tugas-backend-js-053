1. Perbedaan Tanggung Jawab Front-End dan Back-End
Front-End: Bertanggung jawab atas apa yang dilihat dan diinteraksikan langsung oleh pengguna. Fokusnya adalah tampilan, layout, desain, dan pengalaman pengguna (User Experience).
Analogi Toko: Front-End ibarat Etalase Toko dan Ruang Tunggu. Ini adalah area yang didekorasi dengan rapi di mana pelanggan melihat barang, memilih produk, dan berbicara dengan pelayan.

Back-End: Bertanggung jawab atas logika di balik layar, pemrosesan data, dan komunikasi dengan database. Fokusnya adalah fungsi, keamanan, dan manajemen data.
Analogi Toko: Back-End ibarat Gudang dan Kantor Manajer. Pelanggan tidak boleh masuk ke sini. Di sinilah stok barang diatur, uang dihitung, dan pesanan diproses agar etalase depan tetap berjalan lancar.

2. Perbedaan GET dan POST
Perbedaan:
GET: Mengirimkan data melalui URL (alamat web). Data yang dikirim akan terlihat jelas di address bar browser.
POST: Mengirimkan data melalui Body (badan) permintaan HTTP. Data tidak terlihat di URL, sehingga lebih tersembunyi.

Kapan menggunakan POST:
Saat mengirimkan data sensitif atau rahasia (seperti password, email, data pribadi) agar tidak terlihat orang lain yang melihat layar.
Saat mengirimkan data dalam jumlah besar (seperti isi artikel atau upload file) karena URL memiliki batasan panjang karakter.
Saat melakukan tindakan yang mengubah data di server (seperti menambah, mengedit, atau menghapus data).

3. Mengapa Validasi Input Harus Dilakukan di Server (Back-End)?
Validasi di server wajib dilakukan demi Keamanan (Security).

Validasi di browser (Front-End) hanya bertujuan untuk kenyamanan pengguna (User Experience) agar mereka tahu jika ada yang salah sebelum menekan tombol kirim.
Namun, validasi Front-End sangat mudah diakali atau dimatikan oleh pengguna (misalnya dengan mematikan JavaScript di browser atau menggunakan alat peretas seperti Postman).
Oleh karena itu, Back-End berfungsi sebagai benteng terakhir. Server harus selalu memverifikasi ulang semua data yang masuk untuk mencegah masuknya data sampah, virus, atau kode berbahaya (seperti SQL Injection) yang bisa merusak sistem.