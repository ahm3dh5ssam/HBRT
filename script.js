const music = document.getElementById("bg-music");
const btn = document.getElementById("music-btn");

function toggleMusic() {
  if (music.paused) {
    music.play();
    btn.textContent = "⏸ Pause";
    btn.classList.add("playing");
  } else {
    music.pause();
    btn.textContent = "🎶 Play";
    btn.classList.remove("playing");
  }
}
  function fireConfetti() {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
  }

  // تشغيل الكونفيتي أول ما يفتح الموقع
  window.onload = fireConfetti;

  // أو تقدر تخليه يشتغل كل شوية
  // setInterval(fireConfetti, 4000);



  function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");
    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = "-10px";
    sparkle.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.querySelector(".sparkles").appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 5000);
  }

  setInterval(createSparkle, 200); // كل 0.2 ثانية تنزل نجمة جديدة




  let counter = 5; // عدد الثواني
  const countdownEl = document.querySelector(".countdown");
  const splash = document.getElementById("splash");

  const timer = setInterval(() => {
    counter--;
    countdownEl.textContent = counter;

    if (counter === 0) {
      clearInterval(timer);
      splash.style.display = "none"; // إخفاء الشاشة
      document.body.style.overflow = "auto"; // يسمح بالسكرول
    }
  }, 1000);

  // يمنع السكرول أثناء العداد
  document.body.style.overflow = "hidden";


  function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💗"; // شكل القلب
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px"; // حجم عشوائي
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s"; // سرعة عشوائية

    document.querySelector(".hearts").appendChild(heart);

    // امسح القلب بعد ما يخلص الأنيميشن
    setTimeout(() => heart.remove(), 5000);
  }

  // ينزل قلب جديد كل 300ms
  setInterval(createHeart, 300);




(function () {
  const container = document.querySelector('.falling-words');
  if (!container) return;

  // إعدادات قابلة للتعديل
  const TEXT = "بحبك";
  const INTERVAL_MS = 350;       // كل قد إيه ينزل كلمة جديدة
  const MAX_ACTIVE = 40;         // أقصى عدد كلمات في الصفحة (للحفاظ على الأداء)
  const COLORS = ["#ff2e63","#ff668c","#ff9dbb","#ff1a4d","#ffd6e0"];

  let activeCount = 0;
  let intervalId = null;

  function createWord() {
    if (activeCount >= MAX_ACTIVE) return;

    const el = document.createElement('div');
    el.className = 'falling-word';
    el.textContent = TEXT;

    // عشوائية الموقع/القياس/التدوير/اللون/السرعة
    const left = Math.random() * 95; // نسبة العرض (0-95%) عشان ما تتجاوز الهامش
    const size = Math.random() * 18 + 18; // من 18px لـ 36px
    const rotate = (Math.random() * 40) - 20; // -20deg لـ 20deg
    const duration = Math.random() * 3 + 4.2; // من ~4.2s لـ 7.2s
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    el.style.left = left + "vw";
    el.style.fontSize = size + "px";
    el.style.color = color;
    el.style.transform = `translateY(-10vh) rotate(${rotate}deg)`;
    el.style.animation = `fallDown ${duration}s linear forwards`;

    // قليل من الأوفست الأفقي أثناء السقوط (CSS transform will combine)
    // إضافة تأثير طفيف لحركة جانبية عبر transition (اختياري)
    // إزالة العنصر بعد نهاية الأنيميشن
    container.appendChild(el);
    activeCount++;

    // وقت الإزالة = مدة الأنيميشن * 1000 + هامش
    setTimeout(() => {
      el.remove();
      activeCount--;
    }, (duration * 1000) + 200);
  }

  function startFalling() {
    if (intervalId) return;
    intervalId = setInterval(createWord, INTERVAL_MS);
  }

  function stopFalling() {
    if (!intervalId) return;
    clearInterval(intervalId);
    intervalId = null;
  }

  // ذكي: إذا عندك splash (شاشة بداية) ننتظر تختفي، وإلا نبدأ فورًا
  const splash = document.getElementById('splash');
  if (splash) {
    // تحقق دوري إن splash مخفية (إما display: none أو لا تظهر في الشاشة)
    const checkSplash = setInterval(() => {
      const style = window.getComputedStyle(splash);
      const isHidden = (style.display === 'none' || style.visibility === 'hidden' || splash.offsetParent === null);
      if (isHidden) {
        clearInterval(checkSplash);
        startFalling();
      }
    }, 200);
    // كحالة احتياطية ابدأ بعد 10 ثواني لو splash لسه ظاهر
    setTimeout(() => {
      if (!intervalId) startFalling();
    }, 10000);
  } else {
    // لا يوجد splash -> ابدأ مباشرة
    startFalling();
  }

  // اختياري: أذونات لتوقف/بدء من الكونسول لو حبيت
  window.FallingWords = { start: startFalling, stop: stopFalling };
})();
