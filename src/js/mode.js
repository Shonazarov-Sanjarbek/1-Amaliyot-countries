// HTML elementlarni chaqirib olish
const modeBtn = document.querySelector(".header__mode")   // tugma
const modeBtnLight = document.querySelector(".fa-sun")   // quyosh icon (light mode belgisi)
const modeBtnDark = document.querySelector(".fa-moon")   // oy icon (dark mode belgisi)
const modeText = document.querySelector(".mode-text")    // matn ("Dark Mode"/"Light Mode")
const body = document.querySelector("body")              // butun sahifa body
const modeFromLocal = localStorage.getItem("mode")       // localStorage dan avvalgi rejimni olish

// === 1. Boshlang‘ich holatni tekshirish ===
// Agar avval dark mode yoqilgan bo‘lsa (localStorage "dark" bo‘lsa)
if (modeFromLocal === "dark") {
  body.classList.add("dark-mode")           // sahifaga dark-mode class qo‘shiladi
  modeBtnLight.classList.remove("hidden")   // quyosh iconi ko‘rinadi
  modeBtnDark.classList.add("hidden")       // oy iconi yashiriladi
  modeText.textContent = "Light Mode"       // matnni "Light Mode" ga o‘zgartirish
}

// === 2. Tugma bosilganda rejimni almashtirish ===
modeBtn.addEventListener("click", () => {
  // dark-mode classni qo‘shadi yoki olib tashlaydi
  // true qaytsa dark qo‘shildi, false qaytsa olib tashlandi
  const isDark = body.classList.toggle("dark-mode")

  if (isDark) {
    // Agar dark-mode yoqilgan bo‘lsa:
    modeText.textContent = "Light Mode"        // matn "Light Mode" bo‘ladi
    modeBtnLight.classList.remove("hidden")    // quyosh iconini ko‘rsat
    modeBtnDark.classList.add("hidden")        // oy iconini yashir
    localStorage.setItem("mode", "dark")       // dark rejimni localStorage ga yozib qo‘y
  } else {
    // Agar dark-mode o‘chirilgan bo‘lsa:
    modeText.textContent = "Dark Mode"         // matn "Dark Mode" bo‘ladi
    modeBtnLight.classList.add("hidden")       // quyosh iconini yashir
    modeBtnDark.classList.remove("hidden")     // oy iconini ko‘rsat
    localStorage.removeItem("mode")            // localStorage dan dark rejimni o‘chirib tashla
  }
})
