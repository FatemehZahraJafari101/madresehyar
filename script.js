
const demoUsers = [
  {
    username: "admin",
    password: "123456",
    role: "admin",
    name: "مدیر مدرسه"
  },
  {
    username: "teacher",
    password: "123456",
    role: "teacher",
    name: "معلم"
  },
  {
    username: "student",
    password: "123456",
    role: "student",
    name: "دانش‌آموز"
  },
  {
    username: "parent",
    password: "123456",
    role: "parent",
    name: "والدین"
  }
];

document.addEventListener("DOMContentLoaded", function () {

  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    const user = demoUsers.find(function (item) {
      return item.username === username &&
             item.password === password;
    });

    if (user) {
      message.style.color = "#54856B";
      message.textContent = "ورود آزمایشی موفق بود؛ خوش آمدید " + user.name;
      
      sessionStorage.setItem("schoolYarUser", JSON.stringify({
        username: user.username,
        role: user.role,
        name: user.name
      }));

    } else {
      message.style.color = "#D96C6C";
      message.textContent = "نام کاربری یا رمز عبور اشتباه است.";
    }
  });

});
