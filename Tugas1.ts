// =======================================================
// Tugas 1 Pemrograman Berbasis Perangkat Bergerak / STSI4303
// Oleh: Crisfyan Ardiansa
// =======================================================

declare var process: any;

const nim: string = "049754004"; // <-- NIM

// FUNGSI SOAL 1: Pola Segitiga //

function jalankanSoal1() {
    console.log("=== Soal 1: Pola Segitiga ===");
    const tinggiSegitiga = parseInt(nim.slice(-1));
    console.log(`NIM: ${nim}`);
    console.log(`Digit terakhir NIM = ${tinggiSegitiga}, Tinggi segitiga = ${tinggiSegitiga}\n`);

    for (let i = 1; i <= tinggiSegitiga; i++) {
        let baris = "";
        for (let j = 1; j <= i; j++) {
            baris += j + " ";
        }
        console.log(baris.trim());
    }
    console.log("\n");
}

// FUNGSI SOAL 2: Deret Aritmatika //

function jalankanSoal2() {
    console.log("=== Soal 2: Deret Aritmatika ===");
    const angkaAwal = parseInt(nim.slice(-2));
    const digitKetigaDariBelakang = parseInt(nim.slice(-3, -2));
    const beda = digitKetigaDariBelakang + 1;

    console.log(`NIM: ${nim}`);
    console.log(`Angka awal (2 digit terakhir) = ${angkaAwal}`);
    console.log(`Beda (Digit ke-3 dari belakang + 1) = ${digitKetigaDariBelakang} + 1 = ${beda}\n`);

    let deretAritmatika: number[] = [];
    let nilaiSekarang = angkaAwal;

    for (let i = 0; i < 10; i++) {
        deretAritmatika.push(nilaiSekarang);
        nilaiSekarang += beda;
    }
    console.log(`Output: ${deretAritmatika.join(", ")}\n`);
}

// FUNGSI SOAL 3: Bilangan Prima //

function jalankanSoal3() {
    console.log("=== Soal 3: Bilangan Prima ===");
    const angkaAwal = parseInt(nim.slice(-2));
    const batasAkhir = angkaAwal + 10;

    console.log(`NIM: ${nim}`);
    console.log(`Batas akhir pencarian = ${angkaAwal} + 10 = ${batasAkhir}\n`);

    function isPrima(angka: number): boolean {
        if (angka <= 1) return false;
        for (let i = 2; i <= Math.sqrt(angka); i++) {
            if (angka % i === 0) return false;
        }
        return true;
    }

    let deretPrima: number[] = [];
    for (let i = 1; i <= batasAkhir; i++) {
        if (isPrima(i)) {
            deretPrima.push(i);
        }
    }
    console.log(`Output: ${deretPrima.join(", ")}\n`);
}

// LOGIKA PEMILIHAN EKSEKUSI (Berdasarkan Argumen Terminal) //

// Mengambil argumen dari terminal (urutan ke-3 dari array process.argv)

const args = process.argv.slice(2);
const pilihanSoal = args[0];

if (pilihanSoal === "1") {
    jalankanSoal1();
} else if (pilihanSoal === "2") {
    jalankanSoal2();
} else if (pilihanSoal === "3") {
    jalankanSoal3();
} else {
    // Jika tidak ada argumen (hanya 'node tugas1.js'), jalankan semuanya
    console.log();
    jalankanSoal1();
    jalankanSoal2();
    jalankanSoal3();
    
    console.log();
    console.log();
    console.log();
    console.log();
}