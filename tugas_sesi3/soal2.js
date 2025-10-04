const prompt = require('prompt-sync')({ sigint: true });

const nilaiCoding = Number(prompt("Masukkan nilai coding [0-100]: "));
const nilaiInterview = prompt("Masukkan nilai interview [A/B/C/dll]: ");

// Menentukan hasil tes coding
if (nilaiCoding > 80) {
    hasilCoding = 'LULUS';
} else if (nilaiCoding >= 60 && nilaiCoding <= 80) {
    hasilCoding = 'DIPERTIMBANGKAN';
} else {
    hasilCoding = 'GAGAL';
}

// Menentukan hasil tes interview (dibuat tidak case-sensitive)
if (nilaiInterview.toUpperCase() == 'A' || nilaiInterview.toUpperCase() == 'B') {
    hasilInterview = 'LULUS';
} else {
    hasilInterview = 'GAGAL';
}

// Menentukan hasil akhir berdasarkan kedua tes
console.log("\n--- Hasil Seleksi ---");
if ((hasilCoding == 'LULUS' || hasilCoding == 'DIPERTIMBANGKAN') && hasilInterview == 'LULUS') {
    console.log("Selamat Kamu Berhasil Menjadi Calon Programmer.");
} else {
    console.log("Maaf Kamu Belum Berhasil Menjadi Calon Programmer.");
}