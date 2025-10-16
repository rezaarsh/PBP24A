// Impor modul-modul yang telah dibuat menggunakan 'require'
const tambah = require('./folder1/penjumlahan.js');
const kurang = require('./folder1/folder2/pengurangan.js');
const kali = require('./folder1/folder2/folder3/perkalian.js');
const bagi = require('./folder1/folder2/folder3/folder4/pembagian.js');

let angka1 = 20;
let angka2 = 4;

console.log("== Kalkulator Sederhana dengan Modularisasi Node.js ==");

let hasilTambah = tambah(angka1, angka2);
console.log(`Hasil Penjumlahan ${angka1} + ${angka2} = ${hasilTambah}`);

let hasilKurang = kurang(angka1, angka2);
console.log(`Hasil Pengurangan ${angka1} - ${angka2} = ${hasilKurang}`);

let hasilKali = kali(angka1, angka2);
console.log(`Hasil Perkalian   ${angka1} * ${angka2} = ${hasilKali}`);

let hasilBagi = bagi(angka1, angka2);
console.log(`Hasil Pembagian   ${angka1} / ${angka2} = ${hasilBagi}`);
