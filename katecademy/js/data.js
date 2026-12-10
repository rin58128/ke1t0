/**
 * KateCademy 網站內容資料
 * ---------------------------------------------------------
 * 日後要新增教材、測驗或互動工具，只要在下方對應的 items 裡
 * 複製貼上一組 { title, tag, url } 即可，完全不用動 HTML。
 */
const SITE_DATA = {
  hero: {
    title: "KateCademy",
    subtitle: "LEARN & EXPLORE"
  },

  // 導覽列項目
  nav: [
    { zh: "教材", en: "MATERIALS", href: "#cat-materials" },
    { zh: "測驗", en: "QUIZZES", href: "#cat-quizzes" },
    { zh: "互動", en: "INTERACTIVE", href: "#cat-interactive" },
    { zh: "指南", en: "GUIDE", href: "#guide" }
  ],

  // 三欄色塊分類（color 可選：bg-yellow / bg-peach / bg-blue / bg-mint）
  categories: [
    {
      id: "cat-materials",
      colorClass: "bg-yellow",
      tag: "打好觀念基礎",
      title: "教材",
      desc: "系統整理的核心講義、圖解筆記與補充資源",
      items: [
        { title: "Padlet of KateCademy", tag: "Padlet", url: "https://padlet.com/KatieFish912/katecademy-_-s0256xgf9moxs0hfqizv" },
        { title: "抽獎機", tag: "集章", url: "https://katecademy.github.io/point_gacha/" },
        { title: "社會規範", tag: "公民．六上 UNIT 4", url: "https://rin58128ntpcedu.github.io/class/slides/1156401.html" },
        { title: "三種降水類型", tag: "地理", url: "https://rin58128ntpcedu.github.io/class/tools/GEO/precipitation_types.html" }
      ]
    },
    {
      id: "cat-quizzes",
      colorClass: "bg-peach",
      tag: "檢核理解程度",
      title: "測驗",
      desc: "不考死背，用情境題確認自己真的搞懂了沒",
      items: [
        { title: "課堂測驗用入口站", tag: "測驗", url: "https://rin58128ntpcedu.github.io/class/quiz/" },
        { title: "理財素養闖關挑戰", tag: "六上 UNIT 1", url: "https://rin58128ntpcedu.github.io/class/tools/finance/" },
        { title: "常見迷思診斷", tag: "檢核", url: "#" }
      ]
    },
    {
      id: "cat-interactive",
      colorClass: "bg-blue",
      tag: "動手玩中學",
      title: "互動",
      desc: `小遊戲．課堂工具．模擬體驗
      可直接用瀏覽器開啟`,
      items: [
        { title: "股票理財模擬器", tag: "理財體驗", url: "https://rin58128ntpcedu.github.io/class/tools/stock/" },
        { title: "被遺忘的童年", tag: "兒童權利", url: "https://rin58128ntpcedu.github.io/class/tools/childrens_rights/time_echoes_rpg.html" },
        { title: "看不懂的世界", tag: "教育普及", url: "https://rin58128ntpcedu.github.io/class/tools/education/illiteracy_experience.html" }
      ]
    }
  ],

  // 學習三步驟
  steps: [
    {
      num: "01",
      color: "#7ecfa3",
      title: "先懂背後的原理",
      desc: "從「教材」拆解因果與脈絡，不靠死記硬背。",
      icon: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
             <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
             <line x1="8" y1="7" x2="16" y2="7"></line>
             <line x1="8" y1="11" x2="14" y2="11"></line>`
    },
    {
      num: "02",
      color: "#e6c84f",
      title: "動手互動練習",
      desc: "透過「互動」小工具與情境操作，把知識變成直覺。",
      icon: `<rect x="3" y="4" width="18" height="14" rx="2"></rect>
             <line x1="8" y1="21" x2="16" y2="21"></line>
             <line x1="12" y1="18" x2="12" y2="21"></line>
             <polyline points="9 11 11 13 15 9"></polyline>`
    },
    {
      num: "03",
      color: "#f09986",
      title: "測驗找出盲點",
      desc: "用「測驗」抓出還模糊的地方，針對弱點精準補洞。",
      icon: `<circle cx="12" cy="12" r="9"></circle>
             <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
             <line x1="12" y1="17" x2="12.01" y2="17"></line>`
    }
  ],

  // 學習原則清單
  rules: [
    { num: "01.", text: "先問「為什麼」，再記「是什麼」，理解原理比背答案更持久。" },
    { num: "02.", text: "答錯是最好的線索，代表剛好找到值得補強的觀念。" },
    { num: "03.", text: "把課本知識放回真實生活情境裡，用得出來才算學會。" },
    { num: "04.", text: "按照自己的步調前進，每天前進一小步就很棒。" }
  ],

  // 底部虛線白框文字
  callout: {
    sub: "這裡會持續整理並更新各種教材、測驗與互動小工具。",
    main: "歡迎隨時逛逛，找到最適合你的學習節奏！"
  }
};
