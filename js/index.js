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

const deskPet = document.getElementById("deskPet");
const pupils = document.querySelectorAll(".pupil");

document.addEventListener("mousemove", function (e) {
  if (!deskPet) return;

  const rect = deskPet.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const dx = (e.clientX - centerX) / 60;
  const dy = (e.clientY - centerY) / 60;

  const moveX = Math.max(-4, Math.min(4, dx));
  const moveY = Math.max(-4, Math.min(4, dy));

  pupils.forEach(function (pupil) {
    pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});

//猫猫雨
var catImages=[
  "../images/cat1.jpeg",
  "../images/cat2.jpeg",
  "../images/cat3.jpeg",
  "../images/cat4.jpeg",
  "../images/cat5.jpeg",
  "../images/cat6.jpeg",
  "../images/cat7.jpeg",
  "../images/cat8.jpeg",
  "../images/cat9.jpeg",
  "../images/cat10.jpeg",
  "../images/cat11.jpeg",
  "../images/cat12.jpeg",
  "../images/cat13.jpeg",
  "../images/cat14.jpeg",
  "../images/cat15.jpeg",
  "../images/cat16.jpeg",
];
  
function createCatRain(){
  var cat=document.createElement("div");
  cat.className="cat-rain";

  var img = catImages[Math.floor(Math.random() * catImages.length)];
  cat.style.backgroundImage = "url(" + img + ")";
  cat.style.left = Math.random() * 100 + "%";

   // 随机水平偏移：-120px 到 120px（负数=往左飘，正数=往右飘）
  var drift = Math.random() * 1000 - 500;
  cat.style.setProperty("--drift", drift + "px");

  var size = 40 + Math.random() * 25;
  cat.style.width = size + "px";
  cat.style.height = size + "px";

  var duration = 5 + Math.random() * 6;
  cat.style.animationDuration = duration + "s";

  document.body.appendChild(cat); 

  setTimeout(function () {
    cat.remove();
  }, (duration + 5) * 1000);

}
setInterval(createCatRain, 400);

for (var i = 0; i < 17; i++) {
    setTimeout(createCatRain, i * 500);
  }