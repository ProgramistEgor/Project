// Переменные
let currentUser = null;
const API_URL = "http://localhost:3000/api";

// =======================
// Модальные окна
// =======================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function switchToRegister() {
  closeModal("loginModal");
  setTimeout(() => openModal("registerModal"), 300);
}

function switchToLogin() {
  closeModal("registerModal");
  setTimeout(() => openModal("loginModal"), 300);
}

// =======================
// Авторизация и регистрация
// =======================
async function handleModalLogin() {
  const login = document.getElementById("modalLoginInput").value;
  const password = document.getElementById("modalPasswordInput").value;

  if (!login || !password) {
    alert("Заполните все поля");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ login, password }),
    });

    const result = await response.json();

    if (response.ok) {
      currentUser = result.user;
      showUserInfo();
      closeModal("loginModal");
      alert(`Добро пожаловать, ${login}!`);
    } else {
      alert(result.error || "Ошибка входа");
    }
  } catch (error) {
    alert("Ошибка соединения с сервером");
  }
}

async function handleModalRegister() {
  const login = document.getElementById("modalRegisterLogin").value;
  const password = document.getElementById("modalRegisterPassword").value;
  const passwordConfirm = document.getElementById(
    "modalRegisterPasswordConfirm"
  ).value;

  if (!login || !password) {
    alert("Заполните все поля");
    return;
  }

  if (password !== passwordConfirm) {
    alert("Пароли не совпадают");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ login, password }),
    });

    const result = await response.json();

    if (response.ok) {
      alert("Регистрация успешна! Теперь войдите в аккаунт.");
      closeModal("registerModal");
      setTimeout(() => openModal("loginModal"), 300);
    } else {
      alert(result.error || "Ошибка регистрации");
    }
  } catch (error) {
    alert("Ошибка соединения с сервером");
  }
}

// =======================
// Интерфейс (UI)
// =======================
function showUserInfo() {
  const authBlock = document.querySelector(".filter-block:first-child");
  authBlock.innerHTML = `
    <div class="user-info">
      <span>👤 ${currentUser.login}</span>
      <button class="logout-btn" onclick="handleLogout()">Выйти</button>
    </div>
  `;
  authBlock.style.cursor = "default";
  authBlock.onclick = null;
}

function handleLogout() {
  currentUser = null;
  showAuthButtons();
  alert("Вы вышли из аккаунта");
}

function showAuthButtons() {
  const authBlock = document.querySelector(".filter-block:first-child");
  authBlock.innerHTML = `
    <div class="auth-buttons">
      <button class="auth-btn" onclick="openModal('loginModal')">Вход</button>
      <button class="auth-btn" onclick="openModal('registerModal')">Регистрация</button>
    </div>
  `;
  authBlock.style.cursor = "pointer";
  authBlock.onclick = null;
}

// =======================
// Инициализация
// =======================
document.addEventListener("DOMContentLoaded", function () {
  if (currentUser) {
    showUserInfo();
  } else {
    showAuthButtons();
  }
});

// =======================
// Экспорт функций в window
// =======================
window.openModal = openModal;
window.closeModal = closeModal;
window.switchToRegister = switchToRegister;
window.switchToLogin = switchToLogin;
window.handleModalLogin = handleModalLogin;
window.handleModalRegister = handleModalRegister;
window.handleLogout = handleLogout;
