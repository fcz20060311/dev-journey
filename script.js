//页面加载时，读取之前保存的主题
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

//点击按钮时切换主题
function toggleTheme() {
  document.body.classList.toggle("light");

  //记住用户的选择
  if (document.body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
}

const deskPet = document.getElementById("desk-pet");
const pupils = document.querySelectorAll(".pupil");

document.addEventListener("mousemove", function (e) {
  if (!deskPet) return;

  const rect = deskPet.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const dx = (e.clientx - centerX) / 180;
  const dy = (e.clientY - centerY) / 180;

  const moveX = Math.max(-4, Math.min(4, dx));
  const moveY = Math.max(-4, Math.min(4, dy));

  pupils.forEach(function (pupil) {
    pupil.computedStyleMap.transform = "translate(${moveX}px,$(moveY)px)";
  });
});
