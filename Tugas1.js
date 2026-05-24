$(document).ready(function() {
    $('#btnTambah').click(function() {
        $('#btnTambah').text('Sedang memuat...');

        var angkaAcak = Math.floor(Math.random() * 50) + 1;
        $.get('https://fakestoreapi.com/products/' + angkaAcak, function(data) {

            $('#btnTambah').text('Tambah Produk Acak');

            $('#emptyState').hide();

            var card = '';
            card += '<div class="card">';
            card += '<img src="' + data.image + '" alt="' + data.title + '">';
            card += '<p class="judul">' + data.title + '</p>';
            card += '<p class="harga">$' + data.price + '</p>';
            card += '<button class="btnHapus">Hapus Produk</button>';
            card += '</div>';
            $('#etalase').append(card);
        });
    });
    $('#etalase').on('click', '.btnHapus', function() {
        $(this).parent().remove();
        if ($('#etalase .card').length === 0) {
            $('#emptyState').show();
        }
    });

});