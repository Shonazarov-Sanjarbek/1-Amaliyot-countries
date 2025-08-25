document.addEventListener("DOMContentLoaded", function () {
  // HTML elementlarni chaqirib olish
  const modeBtn = document.querySelector(".header__mode");   // tugma
  const modeBtnLight = document.querySelector(".fa-sun");    // quyosh icon (light mode belgisi)
  const modeBtnDark = document.querySelector(".fa-moon");    // oy icon (dark mode belgisi)
  const modeText = document.querySelector(".mode-text");     // matn ("Dark Mode"/"Light Mode")
  const body = document.querySelector("body");               // butun sahifa body
  const modeFromLocal = localStorage.getItem("mode") ? localStorage.getItem("mode") : null;  // localStorage dan avvalgi rejimni olish

  if (!modeBtn || !modeBtnLight || !modeBtnDark || !modeText || !body) {
    console.error("Kerakli elementlar topilmadi!");
    return; // Bu endi funksiya ichida, xato bermaydi
  }

  // === 1. Boshlang‘ich holatni tekshirish ===
  if (modeFromLocal === "dark") {
    body.classList.add("dark-mode");           // sahifaga dark-mode class qo‘shiladi
    modeBtnLight.classList.remove("hidden");   // quyosh iconi ko‘rinadi
    modeBtnDark.classList.add("hidden");       // oy iconi yashiriladi
    modeText.textContent = "Light Mode";       // matnni "Light Mode" ga o‘zgartirish
  }

  // === 2. Tugma bosilganda rejimni almashtirish ===
  modeBtn.addEventListener("click", () => {
    const isDark = body.classList.toggle("dark-mode");
    if (isDark) {
      modeText.textContent = "Light Mode";
      modeBtnLight.classList.remove("hidden");
      modeBtnDark.classList.add("hidden");
      localStorage.setItem("mode", "dark");
    } else {
      modeText.textContent = "Dark Mode";
      modeBtnLight.classList.add("hidden");
      modeBtnDark.classList.remove("hidden");
      localStorage.removeItem("mode");
    }
  });
});