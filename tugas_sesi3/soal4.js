const prompt = require('prompt-sync')({ sigint: true });

const durasiLari = Number(prompt("Berapa menit Anda lari? : "));
const durasiPushup = Number(prompt("Berapa menit Anda push-up? : "));
const durasiPlank = Number(prompt("Berapa menit Anda plank? : "));

// 60 kalori per 5 menit = 12 kalori per menit
const kaloriLari = durasiLari * 12;

// 200 kalori per 30 menit. Kita gunakan perbandingan (durasi / 30) * 200
const kaloriPushup = (durasiPushup / 30) * 200;

// 5 kalori per 1 menit
const kaloriPlank = durasiPlank * 5;

// 4. Menjumlahkan semua kalori
const totalKalori = kaloriLari + kaloriPushup + kaloriPlank;

console.log("\n--- Hasil Perhitungan Kalori ---");
console.log(`Lari    : ${kaloriLari.toFixed(1)} kalori`);
console.log(`Push-up : ${kaloriPushup.toFixed(1)} kalori`);
console.log(`Plank   : ${kaloriPlank.toFixed(1)} kalori`);
console.log(`\nTotal kalori yang terbakar: ${totalKalori.toFixed(1)} kalori`);

// .toFixed(1) untuk membulatkan angka menjadi satu desimal di belakang koma