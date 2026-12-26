/* 溪海國小五分鐘智慧教室走察 2.0
 * 教育哲學暖心回饋模組（前端擴充，不改動 Apps Script／試算表欄位）
 * 安裝：在 walkthrough.html 最後一個既有 <script> 區塊之後、</body> 之前加入：
 * <script src="walkthrough-feedback-v2.js"></script>
 */
(function () {
  'use strict';

  const PHILOSOPHERS = {
    d1: { name: '約翰・杜威（John Dewey）', idea: '經驗學習・從做中學' },
    d2: { name: '蘇格拉底（Socrates）', idea: '提問探究・思辨表達' },
    d3: { name: '保羅・弗雷勒（Paulo Freire）', idea: '對話教育・共同建構' },
    d4: { name: '列夫・維高斯基（Lev Vygotsky）', idea: '社會互動・鷹架支持' },
    d5: { name: '瑪麗亞・蒙特梭利（Maria Montessori）', idea: '自主探索・生活實踐' }
  };

  const MESSAGE_BANK = {
  "d1": [
    "孩子願意主動投入，表示學習已從外在要求逐漸轉為內在動機。謝謝老師創造讓孩子願意參與的學習情境。",
    "當孩子專注操作、反覆嘗試，知識便不只是被聽見，而是在經驗中逐步形成。這正呼應杜威所重視的經驗與行動。",
    "看見孩子持續完成任務，也看見老師為學習搭起的舞台。每一次願意嘗試，都是自主學習向前的一步。",
    "孩子的投入不只表現在安靜聆聽，也表現在提問、操作與探索。謝謝老師讓學習有多種參與的入口。",
    "當孩子願意為一個問題停下來、動手試試看，學習便真正開始發生。這是經驗學習珍貴的時刻。",
    "專注不是被要求出來的，而是在有意義的任務中慢慢長出來。謝謝老師設計讓孩子願意投入的活動。",
    "看見孩子遇到困難仍願意再試一次，這份堅持比一次答對更值得珍惜。老師的引導讓嘗試有了方向。",
    "孩子主動運用工具與資源，展現了學習的主動權。這正是自主行動能力逐漸萌芽的樣子。",
    "課堂裡每一雙投入的眼睛、每一次主動的操作，都在提醒我們：學習可以如此鮮活。謝謝老師的用心安排。",
    "杜威的經驗教育提醒我們，學習要與真實活動相連。今天看見孩子在任務中參與、探索，正是這份理念的實踐。",
    "當孩子從等待指令轉為主動開始，教室裡便出現了自主學習的力量。謝謝老師願意把學習的空間交給孩子。",
    "孩子願意發問與回應，代表他們正在與學習內容建立連結。老師營造的互動氛圍值得肯定。",
    "一個好的學習任務，能讓孩子願意投入，也願意持續探索。今天看見這樣的學習風景，令人欣喜。",
    "孩子在操作中修正、在練習中前進，正體現做中學的精神。謝謝老師讓知識有了可以實踐的場域。",
    "投入的背後，是老師對孩子需求的理解與活動的安排。謝謝您讓不同的孩子都找到參與學習的方式。",
    "學習不只在答案出現時發生，也在孩子願意嘗試的過程中發生。今天這份投入值得被好好看見。",
    "孩子主動選擇方法、運用資源，展現了逐步形成的學習自主性。這是教育長遠而重要的成果。",
    "當課堂任務引起孩子的好奇，參與便不再只是完成要求，而是探索未知。謝謝老師點亮這份好奇。",
    "從專注聆聽到親自操作，孩子正透過不同方式參與學習。老師提供了讓學習真正發生的機會。",
    "今天看見孩子願意投入，也看見老師持續設計有意義的學習經驗。這份教學心力值得肯定。"
  ],
  "d2": [
    "老師願意留給孩子思考的時間，讓答案不只是被說出來，而是經過理解後形成。這份等待很有教育意義。",
    "當孩子能說出想法並說明理由，思考便從心中走向語言。謝謝老師讓孩子的聲音被聽見。",
    "蘇格拉底式的提問提醒我們，重要的不只是答案，更是追問與探究的歷程。今天看見孩子開始提出自己的問題。",
    "孩子用自己的話整理所學，代表他正在建構理解，而不只是重複老師的語句。這是值得珍惜的學習表現。",
    "不同的答案帶來不同的思考路徑。謝謝老師接納孩子的表達，讓教室成為可以安心思考的地方。",
    "當老師不急著公布答案，而是邀請孩子說明理由，思辨的空間便打開了。這份教學耐心值得肯定。",
    "孩子願意提出問題，是好奇心正在發聲。謝謝老師珍惜問題，讓探究成為學習的一部分。",
    "從比較、分類到推論，孩子正在練習整理訊息、建立關係。這些思考歷程比單一答案更有價值。",
    "孩子以圖表、口語或作品表達想法，展現了多元溝通的能力。謝謝老師提供不同的表達出口。",
    "思考需要時間，也需要被尊重。老師願意等待，讓更多孩子有機會整理想法、勇敢開口。",
    "當孩子能回答「為什麼」，學習便向理解又走近了一步。謝謝老師用提問引導孩子看見理由。",
    "課堂裡的每一次追問，都可能帶孩子走向更深一層的理解。今天看見這樣的思考對話，令人欣喜。",
    "孩子開始連結前後所學，表示知識不再是零散片段，而逐漸形成自己的理解網絡。",
    "老師讓孩子先想一想、再說一說，這看似簡單的安排，正是培養獨立思考的重要支持。",
    "當不同觀點可以被提出與討論，孩子便學會在表達中修正、在聆聽中拓展。謝謝老師營造這樣的空間。",
    "孩子願意用自己的語言解釋，代表他正在把知識轉化為理解。這份表達能力值得鼓勵。",
    "蘇格拉底重視透過對話追問思想。今天的課堂讓孩子不只回答問題，也有機會探索問題。",
    "老師的提問沒有替孩子思考，而是邀請孩子自己走一段思考的路。這是很珍貴的教學支持。",
    "從一個問題出發，孩子開始觀察、推論並說明。謝謝老師讓學習不止於記憶，也走向思辨。",
    "孩子的想法值得被聽見。今天看見老師為表達留出空間，讓每個聲音都有機會成為學習資源。"
  ],
  "d3": [
    "孩子在討論中交換想法，讓個人的理解有機會被他人的觀點拓展。謝謝老師安排共同學習的機會。",
    "當孩子願意傾聽同伴並回應，合作便不只是坐在一起，而是真正開始對話。",
    "弗雷勒重視對話中的共同理解。今天看見孩子彼此交流、共同完成任務，教室裡有共學的力量。",
    "每個孩子都能在小組中找到參與的位置，合作便成為練習責任與尊重的真實情境。",
    "同儕的一句提醒、一個示範，可能就是另一位孩子前進的力量。謝謝老師讓學習在互助中發生。",
    "孩子願意接納不同意見，代表他們正在練習理解他人。這是學科學習之外，同樣重要的成長。",
    "合作不是每個人做一樣的事，而是一起朝共同目標前進。今天看見孩子分工協力，令人欣喜。",
    "當孩子能先聽完同伴，再提出自己的想法，教室便成為尊重差異的練習場。",
    "老師讓孩子透過討論建構理解，將教室從單向接收轉為共同學習。這份安排值得肯定。",
    "孩子主動協助同伴，展現的不只是知識，也包含關懷與責任。謝謝老師培養彼此支持的班級文化。",
    "在對話裡，孩子學會表達，也學會聆聽。這些互動讓知識與人際能力一起成長。",
    "看見小組成員願意協調、分工並完成任務，正是團隊合作能力逐步形成的證據。",
    "不同的想法相遇，讓問題有了更多可能。謝謝老師提供孩子交流與共同解決問題的機會。",
    "孩子互相教導、彼此補位，讓學習資源不只來自老師，也來自同伴。",
    "對話讓每個人都能貢獻一點理解，最後形成更完整的答案。今天的共學風景很值得珍惜。",
    "孩子在合作中練習承擔角色，也練習尊重他人的步調。這些都是未來生活重要的能力。",
    "弗雷勒的對話教育提醒我們，學習可以在平等交流中共同建構。今天看見這樣的教室氛圍。",
    "老師把討論的機會交給孩子，讓他們練習協商、傾聽與回應。謝謝您相信孩子能一起學習。",
    "當孩子不只完成自己的部分，也關心同伴是否跟上，合作便有了更深的意義。",
    "今天看見孩子在互動中彼此成就。每一次真誠的傾聽與協助，都是班級共同成長的起點。"
  ],
  "d4": [
    "老師適時提供提示，沒有直接替孩子完成任務，而是協助他找到下一步。這正是鷹架支持的價值。",
    "維高斯基的觀點提醒我們，適切的協助能讓孩子跨越目前能力的邊界。謝謝老師提供恰到好處的引導。",
    "老師的提問讓孩子有機會自己整理線索、尋找答案。這份引導比直接告知更能支持理解。",
    "當老師依孩子的需要調整提示與任務，每個孩子都更有機會在自己的起點上前進。",
    "老師巡視並留意孩子的學習狀態，讓回饋能在需要的時刻出現。這份細緻的觀察值得肯定。",
    "等待孩子思考，也是教學支持的一部分。謝謝老師不急著接手，讓孩子有時間完成自己的思考。",
    "具體而即時的回饋，讓孩子知道已經做到什麼、下一步可以怎麼做。這是很有力量的支持。",
    "老師在孩子遇到困難時提供線索，而不是直接給答案，讓孩子保有探索與成功的機會。",
    "好的鷹架會隨著孩子能力成長而逐漸退場。今天看見老師支持孩子一步步走向自主。",
    "老師留意不同孩子的學習差異，並提供合適的協助，讓教學真正回應學習者的需要。",
    "一個恰當的追問，可能幫孩子重新看見問題。謝謝老師用提問陪伴思考，而非替孩子思考。",
    "當孩子卡住時，老師提供一點提示，讓學習重新啟動。這份適時的支持很值得被看見。",
    "老師的回饋聚焦在孩子的學習歷程，幫助他們理解自己的進步與下一步方向。",
    "維高斯基強調社會互動與引導對學習發展的重要性。今天看見老師用互動支持孩子向前。",
    "教學不是把每一步都安排好，而是在關鍵時刻提供適切支持。謝謝老師掌握這份教學分寸。",
    "老師依孩子反應調整節奏，讓教學與學習保持連結。這份即時調整展現專業判斷。",
    "當提示恰到好處，孩子便能完成原本獨自較難完成的任務。這是教學鷹架最美的作用。",
    "老師看見孩子的困難，也看見孩子的可能，並用不同方式支持他們。這份細心值得肯定。",
    "具體回饋讓孩子知道努力的方向，也讓錯誤成為修正與學習的線索。謝謝老師用回饋陪伴成長。",
    "今天看見老師把支持化為孩子前進的力量，讓協助成為自主學習的起點。"
  ],
  "d5": [
    "當孩子把課堂所學帶進生活情境，知識便有了用途，也有了意義。謝謝老師讓學習連結真實世界。",
    "蒙特梭利重視孩子在有準備的環境中發展自主能力。今天看見孩子透過實作，把理解轉化為行動。",
    "孩子運用所學處理真實問題，正展現素養不是背誦內容，而是能在情境中靈活運用。",
    "從生活經驗出發，孩子更容易看見知識與自己的關係。謝謝老師讓學習貼近孩子的世界。",
    "當孩子能提出方法、動手實踐並檢視結果，學習便走向了真正的問題解決。",
    "老師讓孩子有實作與產出的機會，使抽象概念轉化為可觀察、可分享的成果。",
    "學習連結在地環境與社區，讓孩子在認識世界的同時，也更理解自己生活的地方。",
    "孩子將知識用在新的情境，代表他正在嘗試遷移與應用。這是素養實踐很重要的一步。",
    "當孩子不只知道怎麼做，也能思考為什麼這樣做，學習便更接近真實生活的智慧。",
    "蒙特梭利教育重視自主探索與實際操作。今天看見孩子透過行動累積理解，令人欣喜。",
    "課堂與生活之間的連結，讓知識不再遙遠。謝謝老師設計讓孩子能帶著所學走出去的任務。",
    "孩子嘗試用所學解決問題，即使方法仍在修正，也已經展現主動應用的勇氣。",
    "當學習回應生活中的真實問題，孩子便能理解知識為何重要。這份課程設計值得肯定。",
    "孩子在實作中觀察、調整並完成作品，讓學習留下具體的思考痕跡。",
    "連結土地、社區與環境的學習，讓孩子在課堂中培養對生活世界的關心與責任。",
    "素養的展現不只在答對題目，也在能否運用所學作出判斷與行動。今天看見孩子正在練習。",
    "老師提供真實情境，讓孩子把知識轉化為解決問題的工具。這是很有意義的學習安排。",
    "孩子能說出所學如何應用於生活，表示知識正逐漸成為自己的能力。",
    "從觀察到實作、從想法到成果，孩子正在經歷完整的學習歷程。謝謝老師搭建這樣的舞台。",
    "今天看見學習走出課本、走進生活。當孩子能用所學理解世界，教育的力量便清楚呈現。"
  ]
};

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  function getObservedDimensions(record) {
    return (window.HHES_WT_DIMENSIONS || [
      { key: 'd1', name: '學習投入' },
      { key: 'd2', name: '思考表達' },
      { key: 'd3', name: '互動合作' },
      { key: 'd4', name: '教學支持' },
      { key: 'd5', name: '素養實踐' }
    ]).map(dim => {
      const level = record.levels && record.levels[dim.key];
      const ev = (record.evidence && record.evidence[dim.key]) || {};
      const items = Array.isArray(ev.items) ? ev.items : [];
      const note = (ev.note || '').trim();
      return { key: dim.key, name: dim.name, level, items, note };
    }).filter(dim =>
      (dim.level === 'A' || dim.level === 'B') &&
      (dim.items.length > 0 || dim.note)
    );
  }

  function makeFeedbackBlock(record) {
    const observed = getObservedDimensions(record);
    if (!observed.length) return '';

    // 優先選擇有明確觀察證據的向度；最多呈現兩個，避免回饋卡過長。
    observed.sort((a, b) =>
      (a.level === 'A' ? 0 : 1) - (b.level === 'A' ? 0 : 1)
    );
    const chosen = observed.slice(0, 2);

    const cards = chosen.map(dim => {
      const philosopher = PHILOSOPHERS[dim.key];
      const bank = MESSAGE_BANK[dim.key] || [];
      const message = bank[Math.floor(Math.random() * bank.length)] || '';
      const evidence = [...dim.items, ...(dim.note ? [dim.note] : [])];
      return `
        <section class="philo-card">
          <div class="philo-dim">${esc(dim.name)}・${dim.level === 'A' ? '明確觀察到' : '部分觀察到'}</div>
          <div class="philo-scholar">${esc(philosopher.name)}</div>
          <div class="philo-idea">${esc(philosopher.idea)}</div>
          <div class="philo-evidence"><strong>觀察依據</strong>${evidence.map(x => `<div>・${esc(x)}</div>`).join('')}</div>
          <p class="philo-message">${esc(message)}</p>
        </section>`;
    }).join('');

    return `
      <div class="philo-wrap">
        <div class="philo-heading">教育哲學的啟發</div>
        <p class="philo-intro">從真實的課堂證據出發，連結教育理念，將看見轉化為鼓勵。</p>
        ${cards}
        <div class="philo-note">教育理念轉譯，非思想家逐字引言。回饋依本次實際觀察證據產生。</div>
      </div>`;
  }

  function installStyles() {
    if (document.getElementById('hhwt-philo-style')) return;
    const style = document.createElement('style');
    style.id = 'hhwt-philo-style';
    style.textContent = `
      .philo-wrap{margin-top:16px;padding:15px;border:1px solid #d8c7a2;border-radius:17px;background:#fbf7ed}
      .philo-heading{font-size:13px;font-weight:900;letter-spacing:.12em;color:#876b3e}
      .philo-intro{font-size:12px;color:#7c6a50;line-height:1.65;margin:4px 0 10px}
      .philo-card{padding:12px 0;border-top:1px solid #e8dcc5}
      .philo-dim{font-size:12px;font-weight:900;color:#0f766e}
      .philo-scholar{font-size:14px;font-weight:900;color:#4b4030;margin-top:5px}
      .philo-idea{font-size:11px;color:#9a7845;font-weight:800;margin-top:2px}
      .philo-evidence{font-size:11px;line-height:1.65;color:#64748b;margin-top:7px}
      .philo-evidence strong{display:block;color:#64748b;margin-bottom:2px}
      .philo-message{font-size:13px;line-height:1.8;color:#51432f;font-weight:700;margin:8px 0 0}
      .philo-note{font-size:10px;line-height:1.5;color:#9a8b75;border-top:1px dashed #dfd1b8;padding-top:8px;margin-top:5px}
    `;
    document.head.appendChild(style);
  }

  function enhanceFeedbackCard() {
    if (typeof window.viewFeedback !== 'function' || window.viewFeedback.__hhwtV2) return;
    const originalViewFeedback = window.viewFeedback;
    const enhancedViewFeedback = function (record, heart) {
      originalViewFeedback.call(this, record, heart);
      installStyles();
      const body = document.getElementById('fbBody');
      if (!body) return;
      body.querySelector('.philo-wrap')?.remove();
      const block = makeFeedbackBlock(record);
      const heartBox = body.querySelector('.fb-heart');
      if (heartBox && block) heartBox.insertAdjacentHTML('afterend', block);
      else if (block) body.insertAdjacentHTML('beforeend', block);
    };
    enhancedViewFeedback.__hhwtV2 = true;
    window.viewFeedback = enhancedViewFeedback;
  }

  // 原始 walkthrough.html 的第二段 script 在載入後已宣告 viewFeedback；
  // 以 DOM ready 與短輪詢確保擴充模組載入順序不影響既有流程。
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceFeedbackCard, { once: true });
  } else {
    enhanceFeedbackCard();
  }
  let attempts = 0;
  const retry = setInterval(() => {
    attempts += 1;
    enhanceFeedbackCard();
    if (window.viewFeedback?.__hhwtV2 || attempts >= 20) clearInterval(retry);
  }, 100);
})();
