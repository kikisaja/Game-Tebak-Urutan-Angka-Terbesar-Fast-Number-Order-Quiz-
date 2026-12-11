// --- AMBIL ELEMEN DOM ---
const numbersGrid = document.getElementById("numbers-grid");
const valTimer = document.getElementById("val-timer");
const valBest = document.getElementById("val-best");
const gameStatus = document.getElementById("game-status");
const btnAction = document.getElementById("btn-action");

let currentNumbers = [];
let sortedNumbers = [];
let expectedIndex = 0;
let startTime = null;
let timerInterval = null;
let isPlaying = false;
let bestScore = null;

// --- 1. GENERATE 4 ANGKA ACAK UNIK (1 - 99) ---
function generateNumbers() {
    let nums = [];
    while (nums.length < 4) {
        let rand = Math.floor(Math.random() * 90) + 10; // Angka 10 - 99
        if (!nums.includes(rand)) {
            nums.push(rand);
        }
    }
    return nums;
}

// --- 2. MULAI PERMAINAN ---
function startGame() {
    isPlaying = true;
    expectedIndex = 0;
    btnAction.textContent = "Sedang Main...";
    btnAction.disabled = true;
    gameStatus.textContent = "Klik angka dari yang TERKECIL!";

    currentNumbers = generateNumbers();
    // Buat salinan array yang diurutkan untuk acuan validasi
    sortedNumbers = [...currentNumbers].sort((a, b) => a - b);

    renderButtons(false);

    // Mulai Stopwatch
    startTime = Date.now();
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        let elapsedTime = ((Date.now() - startTime) / 1000).toFixed(1);
        valTimer.textContent = `${elapsedTime}s`;
    }, 100);
}

// --- 3. RENDER TOMBOL ANGKA KE DOM ---
function renderButtons(disabledState) {
    numbersGrid.innerHTML = "";
    currentNumbers.forEach((num) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-number";
        btn.textContent = num;
        btn.disabled = disabledState;
        btn.addEventListener("click", () => handleNumberClick(num, btn));
        numbersGrid.appendChild(btn);
    });
}

// --- 4. VALIDASI KLIK PEMAIN ---
function handleNumberClick(num, btnElement) {
    if (!isPlaying) return;

    // Cek apakah angka yang diklik sesuai dengan urutan terkecil saat ini
    if (num === sortedNumbers[expectedIndex]) {
        // Benar! Tandai tombol sebagai benar
        btnElement.classList.add("correct");
        btnElement.disabled = true;
        expectedIndex++;

        // Cek apakah semua angka sudah diklik dengan benar
        if (expectedIndex === sortedNumbers.length) {
            endGame(true);
        } else {
            gameStatus.textContent = `Bagus! Lanjut ke angka lebih besar berikutnya.`;
        }
    } else {
        // Salah urutan!
        btnElement.classList.add("wrong");
        gameStatus.textContent = `❌ Urutan salah! Harus mulai dari ${sortedNumbers[expectedIndex]}.`;
        endGame(false);
    }
}

// --- 5. SELESAI PERMAINAN ---
function endGame(isWin) {
    isPlaying = false;
    clearInterval(timerInterval);

    const finalTime = parseFloat(((Date.now() - startTime) / 1000).toFixed(1));

    if (isWin) {
        gameStatus.textContent = `🎉 Selesai dalam ${finalTime} detik!`;
        
        // Perbarui rekor terbaik
        if (bestScore === null || finalTime < bestScore) {
            bestScore = finalTime;
            valBest.textContent = `${bestScore}s`;
        }
    } else {
        // Buka disable tombol agar pemain bisa melihat
        const allBtns = numbersGrid.querySelectorAll(".btn-number");
        allBtns.forEach(b => b.disabled = true);
    }

    btnAction.textContent = "🔄 MAIN LAGI";
    btnAction.disabled = false;
}

// --- EVENT LISTENERS ---
btnAction.addEventListener("click", startGame);

// Inisialisasi awal tampilan tombol mati sebelum mulai
currentNumbers = [12, 45, 23, 89];
renderButtons(true);
