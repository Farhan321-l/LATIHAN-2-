$(document).ready(function () {

  // 1. Semua gambar tampil dengan efek fade-in saat halaman dimuat
  //    (dibuat berurutan, selisih 0,15 detik tiap gambar)
  $(".gallery img").each(function (i) {
    $(this).hide().delay(i * 150).fadeIn(800);
  });

  // 2. Gambar yang diklik tampil ukuran penuh di modal (tengah layar)
  $(".gallery img").on("click", function () {
    $("#gambar-besar")
      .attr("src", $(this).attr("src"))
      .attr("alt", $(this).attr("alt"));
    $("#modal").fadeIn(300);
  });

  // 3a. Modal ditutup dengan tombol "Close"
  $("#tutup").on("click", function () {
    $("#modal").fadeOut(300);
  });

  // 3b. Modal ditutup dengan klik di area luar gambar
  $("#modal").on("click", function (e) {
    if (e.target === this) {      // hanya kalau yang diklik area gelap, bukan gambarnya
      $("#modal").fadeOut(300);
    }
  });

});