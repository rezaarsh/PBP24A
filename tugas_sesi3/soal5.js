const prompt = require('prompt-sync')({ sigint: true });

console.log("===== Tarif Wahana Disney Island =====");

const umur = Number(prompt("Masukkan umur anak (tahun): "));
const tinggi = Number(prompt("Masukkan tinggi anak (cm): "));

// Jika di bawah 1 tahun, langsung hentikan program
if (umur < 1) {
    console.log("\n--- Hasil Pengecekan Tarif ---");
    console.log("Dilarang masuk");
} else {
    // Menentukan TARIF DASAR berdasarkan umur
    if (umur < 3) {
        tarifDasar = 30000;
    } else if (umur >= 3 && umur < 7) {
        tarifDasar = 40000;
    } else if (umur >= 7 && umur < 10) {
        tarifDasar = 50000;
    } else {
        tarifDasar = 80000;
    }
    // Menentukan BIAYA TAMBAHAN berdasarkan umur dan tinggi
    if (umur >= 2 && umur <= 3 && tinggi > 70) {
        biayaTambahan = 10000;
    } else if (umur >= 4 && umur <= 7 && tinggi > 120) {
        biayaTambahan = 15000;
    } else if (umur >= 8 && umur < 10 && tinggi > 150) {
        biayaTambahan = 20000;
    } else {
        biayaTambahan = 0;
    }
    const totalTarif = tarifDasar + biayaTambahan;
    
    console.log("\n--- Hasil Pengecekan Tarif ---");
    console.log(`Tarif Dasar    : Rp ${tarifDasar}`);
    console.log(`Biaya Tambahan : Rp ${biayaTambahan}`);
    console.log("----------------------------");
    console.log(`Total Tarif    : Rp ${totalTarif}`);
}