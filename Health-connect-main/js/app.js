// app.js (no database version using localStorage)

// ดึง element
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const toast = document.getElementById('toast');

// ฟังก์ชันแสดง Toast
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2500);
}

// -----------------------------
//  สลับแท็บ Login/Register
// -----------------------------
tabLogin.addEventListener("click", () => {
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
});
tabRegister.addEventListener("click", () => {
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
});

// -----------------------------
//  สมัครสมาชิก (Register)
// -----------------------------
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newUser = {
    name: document.getElementById("reg-full_name").value.trim(),
    phone: document.getElementById("reg-phone").value.trim(),
    dob: document.getElementById("reg-dob").value.trim(),
    address: document.getElementById("reg-address").value.trim(),
    id_card: document.getElementById("reg-idcard").value.trim(),
    password: document.getElementById("reg-password").value.trim(),
    role: document.getElementById("reg-role").value
  };

  if (!newUser.id_card || !newUser.password || !newUser.name) {
    showToast("กรุณากรอกข้อมูลให้ครบถ้วน");
    return;
  }

  // ดึงผู้ใช้เดิมจาก localStorage
  const users = JSON.parse(localStorage.getItem("hc_users")) || [];

  // ตรวจซ้ำ
  const exists = users.some(u => u.id_card === newUser.id_card);
  if (exists) {
    showToast("มีผู้ใช้นี้อยู่แล้ว");
    return;
  }

  // บันทึกใหม่
  users.push(newUser);
  localStorage.setItem("hc_users", JSON.stringify(users));

  showToast("สมัครสมาชิกสำเร็จ!");

  // สลับไปหน้า Login อัตโนมัติ
  tabLogin.click();
  registerForm.reset();
});

// -----------------------------
//  เข้าสู่ระบบ (Login)
// -----------------------------
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = document.getElementById("login-id").value.trim();
  const pass = document.getElementById("login-password").value.trim();

  const users = JSON.parse(localStorage.getItem("hc_users")) || [];

  const user = users.find(u => u.id_card === id && u.password === pass);
  if (!user) {
    showToast("รหัสไม่ถูกต้อง หรือไม่มีบัญชีนี้");
    return;
  }

  // บันทึกสถานะผู้ใช้ที่ล็อกอินไว้
  localStorage.setItem("hc_current_user", JSON.stringify(user));

  showToast(`ยินดีต้อนรับ ${user.name}!`);

  // เปลี่ยนหน้า
  setTimeout(() => {
    if (user.role === "doctor") {
      window.location.href = "doctor-dashboard.html";
    } else {
      window.location.href = "dashboard.html";
    }
  }, 1200);
});

// -----------------------------
//  ลิงก์กลับไปหน้า Login
// -----------------------------
document.getElementById("goto-login")?.addEventListener("click", (e) => {
  e.preventDefault();
  tabLogin.click();
});

document.getElementById("reg-cancel")?.addEventListener("click", () => {
  registerForm.reset();
  tabLogin.click();
});

// -----------------------------
//  แสดงปีใน footer
// -----------------------------
document.getElementById("curYear").textContent = new Date().getFullYear();
