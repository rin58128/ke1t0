/**
 * KateCademy 主程式
 * 負責讀取資料並渲染畫面；未來若要串接 Google Apps Script，
 * 只需將 init() 改成 fetch(GAS_URL) 取得同格式 JSON 即可無縫升級。
 */

document.addEventListener("DOMContentLoaded", () => {
  initSite(SITE_DATA);
});

function initSite(data) {
  renderHero(data.hero);
  renderNav(data.nav);
  renderCategories(data.categories);
  renderSteps(data.steps);
  renderRules(data.rules);
  renderCallout(data.callout);
  renderFooterYear();
}

function renderHero(hero) {
  document.getElementById("hero-title").textContent = hero.title;
  document.getElementById("hero-subtitle").textContent = hero.subtitle;
}

function renderNav(navItems) {
  const navList = document.getElementById("nav-list");
  navList.innerHTML = navItems
    .map(
      (item) => `
      <li>
        <a class="nav-link" href="${item.href}">
          <span class="nav-zh">${item.zh}</span>
          <span class="nav-en">${item.en}</span>
        </a>
      </li>`
    )
    .join("");
}

function renderCategories(categories) {
  const grid = document.getElementById("category-grid");
  grid.innerHTML = categories
    .map(
      (cat) => `
      <article class="category-card ${cat.colorClass}" id="${cat.id}">
        <div class="category-head">
          <span class="category-tag">${cat.tag}</span>
          <h2 class="category-title">${cat.title}</h2>
          <p class="category-desc">${cat.desc}</p>
        </div>
        <div class="category-body">
          <div class="resource-list">
            ${cat.items
              .map((item) => {
                const isExternal = item.url.startsWith("http");
                const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
                return `
                  <a class="resource-item" href="${item.url}" ${targetAttr}>
                    <span>${item.title}</span>
                    <span class="resource-badge">${item.tag}</span>
                  </a>`;
              })
              .join("")}
          </div>
        </div>
      </article>`
    )
    .join("");

  // 攔截尚未填入真實網址的 "#" 連結，顯示友善提示
  grid.addEventListener("click", (event) => {
    const link = event.target.closest(".resource-item");
    if (link && link.getAttribute("href") === "#") {
      event.preventDefault();
      showToast("這個內容還在準備中，敬請期待！");
    }
  });
}

function renderSteps(steps) {
  const grid = document.getElementById("steps-grid");
  grid.innerHTML = steps
    .map(
      (step) => `
      <div class="step-card" style="--step-color: ${step.color};">
        <div class="step-label">
          <span class="step-word">step</span>
          <span class="step-num">${step.num}</span>
        </div>
        <div class="step-circle">
          <svg viewBox="0 0 24 24" aria-hidden="true">${step.icon}</svg>
        </div>
        <h3 class="step-title">${step.title}</h3>
        <p class="step-desc">${step.desc}</p>
      </div>`
    )
    .join("");
}

function renderRules(rules) {
  const grid = document.getElementById("rules-grid");
  grid.innerHTML = rules
    .map(
      (rule) => `
      <li class="rule-item">
        <span class="rule-num">${rule.num}</span>
        <p class="rule-text">${rule.text}</p>
      </li>`
    )
    .join("");
}

function renderCallout(callout) {
  const box = document.getElementById("callout-box");
  box.innerHTML = `
    <p class="callout-sub">${callout.sub}</p>
    <p class="callout-main">${callout.main}</p>
  `;
}

function renderFooterYear() {
  document.getElementById("current-year").textContent = new Date().getFullYear();
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}


// 📌 擴建計劃便利貼
document.addEventListener('DOMContentLoaded', () => {
  const viewEl = document.getElementById('kateNoteView');
  const editEl = document.getElementById('kateNoteEdit');
  const btnEl = document.getElementById('kateNoteBtn');
  const hintEl = document.getElementById('kateNoteHint');

  // 若其他頁面共用這支 JS 但沒放便利貼，就直接略過不報錯
  if (!viewEl || !editEl || !btnEl || !hintEl) return;

  const NOTE_KEY = 'kate_personal_sticky_note_v1';
  const DEFAULT_NOTE = `【網站擴建清單】\n1. 題庫趕快審一審\n2. 製作「三種主要降水類型」互動小動畫\n3. 建立固定的平時作業與評分系統\n4. 準備「訪談＋自省型」備用學習單（供代課老師使用）`;

  let isEditingNote = false;

  const savedNote = localStorage.getItem(NOTE_KEY) || DEFAULT_NOTE;
  viewEl.textContent = savedNote;
  editEl.value = savedNote;

  btnEl.addEventListener('click', () => {
    if (!isEditingNote) {
      isEditingNote = true;
      viewEl.style.display = 'none';
      editEl.style.display = 'block';
      editEl.focus();
      btnEl.textContent = '💾 儲存';
    } else {
      const newText = editEl.value.trim() || '（目前沒有筆記）';
      localStorage.setItem(NOTE_KEY, newText);
      viewEl.textContent = newText;
      isEditingNote = false;
      editEl.style.display = 'none';
      viewEl.style.display = 'block';
      btnEl.textContent = '✏️ 編輯';
      const timeStr = new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
      hintEl.textContent = `已儲存（${timeStr}）`;
    }
  });
});
