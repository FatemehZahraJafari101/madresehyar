
console.log("مدرسه‌یار با موفقیت اجرا شد!");

document.addEventListener("DOMContentLoaded", function () {
  const app = document.getElementById("app");

  app.innerHTML = `
    <div class="welcome">
      <div class="logo">م</div>
      <h1>مدرسه‌یار</h1>
      <p>سامانه هوشمند مدیریت مدرسه</p>
      <div class="welcome-line"></div>
      <span>نسخه آزمایشی</span>
    </div>
  `;
});
