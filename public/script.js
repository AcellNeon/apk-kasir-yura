let barang = [];

function tambahBarang() {
  const nama = document.getElementById('nama').value;
  const harga = parseFloat(document.getElementById('harga').value);
  const stok = parseInt(document.getElementById('stok').value);

  barang.push({ nama, harga, stok });
  updateTabel();
  updateDropdown();
}

function updateTabel() {
  const tabel = document.getElementById('tabel-barang');
  tabel.innerHTML = '<tr><th>Nama</th><th>Harga</th><th>Stok</th></tr>';
  barang.forEach(b => {
    tabel.innerHTML += `<tr><td>${b.nama}</td><td>Rp${b.harga}</td><td>${b.stok}</td></tr>`;
  });
}

function updateDropdown() {
  const dropdown = document.getElementById('pilih-barang');
  dropdown.innerHTML = '';
  barang.forEach((b, i) => {
    dropdown.innerHTML += `<option value="${i}">${b.nama}</option>`;
  });
}

function beli() {
  const index = document.getElementById('pilih-barang').value;
  const jumlah = parseInt(document.getElementById('jumlah-beli').value);
  const b = barang[index];

  if (jumlah > b.stok) {
    alert('Stok tidak cukup!');
    return;
  }

  b.stok -= jumlah;
  const total = jumlah * b.harga;
  document.getElementById('struk').innerHTML += `<p>${b.nama} x${jumlah} = Rp${total}</p>`;
  updateTabel();
}
