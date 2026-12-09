/* ==========================================================================
   NOVERDUE V2.1 MERGED - CLOUD MONGODB SYNC + PAO + CPU + DUPE + SKIN TWIN
   ========================================================================== */
const STORAGE_KEY = 'MY_BEAUTY_DATA_V3';
const USERS_KEY = 'MY_BEAUTY_USERS_V1';
const BACKEND_URL = 'https://noverdue-app.onrender.com';
const BADGE_CATALOG = [
  // 1. Collection 收藏成就 (4枚)
  { id: 'col_1', category: 'Collection', rarity: 'Common', icon: '✦', name: '初入美妝', desc: '收藏第 1 件美妝商品', story: '每一座頂級美妝博物館，都始於第一件心動單品。', target: 1, metric: 'total' },
  { id: 'col_2', category: 'Collection', rarity: 'Rare', icon: '◈', name: '底妝研究員', desc: '收藏 3 件底妝品項', story: '從水潤光澤到柔霧持妝，你懂得為肌膚挑選最適合的畫布。', target: 3, metric: 'foundation' },
  { id: 'col_3', category: 'Collection', rarity: 'Rare', icon: '♡', name: '唇彩收藏家', desc: '收藏 3 件唇彩品項', story: '一抹色彩就是一種態度，你的化妝包永遠為唇膏留有位置。', target: 3, metric: 'lipstick' },
  { id: 'col_4', category: 'Collection', rarity: 'Epic', icon: '♛', name: '美妝典藏家', desc: '收藏總數達 15 件', story: '你已建立起令人稱羨的私人美妝典藏庫。', target: 15, metric: 'total' },
   
  // 2. Management 管理成就 (4枚)
  { id: 'mgt_1', category: 'Management', rarity: 'Common', icon: '⌂', name: '收納見習生', desc: '建立 3 個自訂分類', story: '井然有序的分類，讓每次梳妝都像走進精品更衣室。', target: 3, metric: 'collections' },
  { id: 'mgt_2', category: 'Management', rarity: 'Rare', icon: '⌛', name: '效期守護者', desc: '完成 3 次有效商品每日打卡', story: '不浪費任何一滴精華，在最完美的賞味期內寵愛自己。', target: 3, metric: 'usageLogs' },
  { id: 'mgt_3', category: 'Management', rarity: 'Epic', icon: '♻', name: '空瓶實踐家', desc: '將 2 件商品標示為完用', story: '真正的愛美，是把喜歡的商品用到見底的那一刻。', target: 2, metric: 'finished' },
  { id: 'mgt_4', category: 'Management', rarity: 'Legendary', icon: '❖', name: '零浪費大師', desc: '累計完成 10 次有效商品使用紀錄', story: '自律與品味的極致展現，每一件收藏都發揮了最大價值。', target: 10, metric: 'usageLogs' },
   
  // 3. Reviewer 分享成就 (4枚)
  { id: 'rev_1', category: 'Reviewer', rarity: 'Common', icon: '✎', name: '心得執筆人', desc: '完成第 1 筆商品評分心得', story: '你的第一篇真實紀錄，為未來的回購留下最可靠的線索。', target: 1, metric: 'reviewed' },
  { id: 'rev_2', category: 'Reviewer', rarity: 'Rare', icon: '★', name: '精準鑑賞家', desc: '完成 3 筆商品評分心得', story: '質地、延展度與持妝力，都逃不過你細膩的觀察。', target: 3, metric: 'reviewed' },
  { id: 'rev_3', category: 'Reviewer', rarity: 'Epic', icon: '✒', name: '美妝專欄作家', desc: '完成 6 筆商品評分心得', story: '你的文字擁有溫度與公信力，堪比時尚雜誌美容編輯。', target: 6, metric: 'reviewed' },
  { id: 'rev_4', category: 'Reviewer', rarity: 'Legendary', icon: '♕', name: '殿堂級評論家', desc: '完成 10 筆商品評分心得', story: '美妝界的意見領袖，每一則評價都值得珍藏。', target: 10, metric: 'reviewed' },
   
  // 4. Explorer 探索成就 (4枚)
  { id: 'exp_1', category: 'Explorer', rarity: 'Common', icon: '🪞', name: '光影觀察者', desc: '完成 1 次今日膚況檢測', story: '傾聽肌膚每日的細微變化，是精準保養的第一步。', target: 1, metric: 'skinChecks' },
  { id: 'exp_2', category: 'Explorer', rarity: 'Rare', icon: '✨', name: 'AI 風格玩家', desc: '套用 1 次 AI 今日妝容推薦', story: '讓演算法與你的美妝衣櫥碰撞出意想不到的日常靈感。', target: 1, metric: 'aiApplied' },
  { id: 'exp_3', category: 'Explorer', rarity: 'Epic', icon: '✿', name: '色彩調色盤', desc: '同時擁有暖色調與冷色調商品', story: '不被單一色系設限，隨心情自由切換冷暖妝容氛圍。', target: 2, metric: 'toneVariety' },
  { id: 'exp_4', category: 'Explorer', rarity: 'Epic', icon: '✧', name: '眼頰藝術家', desc: '同時擁有眼影盤與腮紅', story: '掌握光影與紅暈的平衡，畫出專屬自己的高級感。', target: 2, metric: 'eyeCheekVariety' },
  
  // 5. Community 社群成就 & 隱藏/限定 (4枚)
  { id: 'com_1', category: 'Community', rarity: 'Common', icon: '✉', name: '信任通行證', desc: '完成 Gmail 帳號驗證', story: '獲得 NOVERDUE 社群信任憑證，開啟匿名交流大門。', target: 1, metric: 'gmailVerified' },
  { id: 'com_2', category: 'Community', rarity: 'Rare', icon: '💬', name: '匿名分享者', desc: '於社群發表 1 則匿名美妝評論', story: '隱去真實身分，只留下最純粹、無利益相關的美妝真心話。', target: 1, metric: 'communityPosts' },
  { id: 'com_3', category: 'Community', rarity: 'Legendary', icon: '🌑', name: '午夜化妝台', desc: '【隱藏成就】於深夜時段記錄美妝或完成任務', story: '夜深人靜的梳妝台前，是屬於你最療癒的 Me Time。', target: 1, metric: 'secretMidnight', secret: true },
  { id: 'com_4', category: 'Community', rarity: 'Limited', icon: '✺', name: 'S1 璀璨星辰', desc: '【賽季限定】完成 S1 賽季挑戰活動', story: '見證 NOVERDUE 啟航的榮耀限定印記（可累積次數）。', target: 1, metric: 'seasonCount', repeatable: true }
  ];
   
  const RARITY_STYLES = {
    Common:    { label: '普通 Common', badge: 'text-zinc-300 border-zinc-500/40 bg-zinc-800/40', orb: 'from-zinc-200 to-zinc-500' },
    Rare:      { label: '稀有 Rare', badge: 'text-sky-300 border-sky-400/40 bg-sky-900/30', orb: 'from-sky-200 to-blue-600' },
    Epic:      { label: '史詩 Epic', badge: 'text-purple-300 border-purple-400/50 bg-purple-900/30', orb: 'from-purple-200 to-indigo-600' },
    Legendary: { label: '傳說 Legendary', badge: 'text-[#f1df9d] border-[#f1df9d]/60 bg-[#3a2e14]/50', orb: 'from-[#fff2b2] to-[#b8860b]' },
    Limited:   { label: '限定 Limited', badge: 'text-[#e6c8b7] border-[#e6c8b7]/60 bg-[#3b221e]/60', orb: 'from-[#f5d5c8] to-[#a85d48]' }
  };
   
  const FRAME_OPTIONS = [
    { id: 'frame-default', name: '極簡黑曜', reqLv: 1, desc: '預設經典框' },
    { id: 'frame-silver', name: '星耀銀框', reqLv: 3, desc: 'Lv.3 解鎖' },
    { id: 'frame-champagne', name: '香檳玫瑰金', reqLv: 5, desc: 'Lv.5 解鎖' },
    { id: 'frame-blackgold', name: '黑金尊爵框', reqLv: 10, desc: 'Lv.10 解鎖' }
  ];
   
  const BG_OPTIONS = [
    { id: 'bg-theme-noir', name: '純粹黑', reqLv: 1 },
    { id: 'bg-theme-velvet', name: '絲絨暮光', reqLv: 2 },
    { id: 'bg-theme-atelier', name: '高訂沙龍', reqLv: 6 }
  ];
   
  let appState = {
    currentUser: null,
    users: [],
    products: [],
    collections: ['全部', '日常必備', '底妝精選', '晚間修護'],
    activeTab: 'dashboard',
    selectedCollection: '全部',
    selectedProductId: null,
    selectedRecommendTone: '暖色調',
    tempRating: 5,
   
    gamification: {
      exp: 0,
      level: 1,
      expLogs: [],
      unlockedBadges: {},
      seriesRewardClaimed: {},
      featuredBadges: [],
      customization: {
        frame: 'frame-default',
        bg: 'bg-theme-noir',
        specialTitle: ''
      },
      stats: {
        usageLogs: 0,
        skinChecks: 0,
        aiApplied: 0,
        communityPosts: 0,
        seasonCount: 0,
        secretMidnight: 0
      },
      weeklyQuests: {
        weekKey: '',
        claimed: {}
      },
      journey: [],
      animationsEnabled: true
    },
    communityReviews: [
      {
        id: 'cr_seed_1',
        authorAlias: '匿名美妝鑑賞家 #804',
        level: 14,
        trustTier: 'T2 Reviewer',
        skinType: '偏乾肌',
        productName: 'CHANEL 原生美肌微滴水粉底',
        rating: 5,
        content: '偏乾肌秋冬使用超級服貼！在冷氣房待一整天也不會起皮卡粉，搭配 PAO 開封倒數提醒很安心。',
        createdAt: '2026-11-20',
        reports: 0
      },
      {
        id: 'cr_seed_2',
        authorAlias: '匿名美妝收藏家 #219',
        level: 25,
        trustTier: 'T3 Senior Reviewer',
        skinType: '泛紅敏感',
        productName: 'SHISEIDO 紅妍肌活露',
        rating: 5,
        content: '換季泛紅敏感時濕敷非常有感，已空瓶兩罐並完成封存紀錄。',
        createdAt: '2026-11-22',
        reports: 0
      },
      {
        id: 'cr_seed_3',
        authorAlias: '匿名美妝探索者 #512',
        level: 11,
        trustTier: 'T2 Reviewer',
        skinType: '偏油肌',
        productName: 'DIOR 超完美持久柔霧粉底液',
        rating: 4,
        content: 'T字部位偏油肌實測控油力很不錯，建議搭配定妝噴霧持妝整天。',
        createdAt: '2026-11-25',
        reports: 0
      }
    ],
    communitySkinFilter: 'ALL',
    encyclopediaFilter: 'ALL'
  };
   
  function getWeekKey() {
    const now = new Date();
    const onejan = new Date(now.getFullYear(), 0, 1);
    const week = Math.ceil((((now - onejan) / 86400000) + onejan.getDay() + 1) / 7);
    return `${now.getFullYear()}-W${week}`;
  }
   
  function normalizeProductForAI(product) {
    return {
      ...product,
      category: product.category || '',
      tone: product.tone || '',
      zone: product.zone || '',
      paoMonths: Number(product.paoMonths) || 0,
      openedDate: product.openedDate || '',
      price: Number(product.price) || 0,
      useCount: Number(product.useCount) || 0
    };
  }
   
  // ==========================================================================
  // DATE INPUT & CALENDAR PICKER HELPER (支援鍵盤打字 + 點選日曆)
  // ==========================================================================
  function formatDateInput(inputEl) {
    let digits = inputEl.value.replace(/\D/g, '').slice(0, 8);
    if (digits.length >= 5 && digits.length <= 6) {
        inputEl.value = `${digits.slice(0, 4)}-${digits.slice(4)}`;
      } else if (digits.length >= 7) {
        inputEl.value = `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`;
      } else {
        inputEl.value = digits;
    }
  }
   
  function openCalendarPicker(pickerId, textInputId) {
    const picker = document.getElementById(pickerId);
    const textInput = document.getElementById(textInputId);
    if (!picker) return;
   
    if (textInput && /^\d{4}-\d{2}-\d{2}$/.test(textInput.value)) {
      picker.value = textInput.value;
    }
   
    if (typeof picker.showPicker === 'function') {
      picker.showPicker();
    } else {
      picker.focus();
      picker.click();
    }
  }
   
  function syncPickerToText(pickerEl, textInputId) {
    const textInput = document.getElementById(textInputId);
    if (textInput && pickerEl.value) {
      textInput.value = pickerEl.value;
    }
  }
   
  function isValidDateString(dateStr) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
    const d = new Date(dateStr);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === dateStr;
  }
   
  // ==========================================================================
  // COST PER USE (單次使用成本計算引擎)
  // ==========================================================================
  function getCostPerUseInfo(product) {
    const price = Number(product.price) || 0;
    const useCount = Number(product.useCount) || 0;
    if (price <= 0) {
      return {
        hasPrice: false,
        price: 0,
        useCount,
        costPerUse: null,
        displayText: '未設定價格'
      };
    }
    const effectiveUses = Math.max(1, useCount);
    const cpu = Math.round((price / effectiveUses) * 10) / 10;
    const formattedCpu = Number.isInteger(cpu) ? cpu.toLocaleString() : cpu.toFixed(1);
    return {
      hasPrice: true,
      price,
      useCount,
      costPerUse: cpu,
      displayText: useCount === 0
        ? `NT$ ${price.toLocaleString()} / 尚未打卡`
        : `NT$ ${formattedCpu} / 次`
    };
  }
   
  // ==========================================================================
  // 1. PAO (Period After Opening) 雙軌效期計算引擎（含過期不可開封防護）
  // ==========================================================================
  function addMonthsToDateStr(dateStr, months) {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    const targetMonth = d.getMonth() + months;
    d.setMonth(targetMonth);
    return d.toISOString().slice(0, 10);
  }
   
  function getEffectiveExpiryInfo(product) {
    const unopenedExpiry = product.expiry || '';
    const paoMonths = Number(product.paoMonths) || 0;
    const openedDate = product.openedDate || '';
   
    if (openedDate && paoMonths > 0) {
      const paoDeadline = addMonthsToDateStr(openedDate, paoMonths);
      const effectiveDate = (unopenedExpiry && unopenedExpiry < paoDeadline) ? unopenedExpiry : paoDeadline;
      return {
        effectiveDate,
        isPaoActive: true,
        paoDeadline,
        unopenedExpiry,
        paoMonths,
        openedDate
      };
    }
   
    return {
      effectiveDate: unopenedExpiry,
      isPaoActive: false,
      paoDeadline: null,
      unopenedExpiry,
      paoMonths,
      openedDate
    };
  }
   
  function getDaysToExpiry(expiryOrProduct) {
    const dateStr = typeof expiryOrProduct === 'object' && expiryOrProduct !== null
      ? getEffectiveExpiryInfo(expiryOrProduct).effectiveDate
      : expiryOrProduct;
    if (!dateStr) return 9999;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date(dateStr);
    return Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
  }
   
  function isProductExpired(product) {
    if (!product) return true;
    if (product.expiry && getDaysToExpiry(product.expiry) < 0) return true;
    return getDaysToExpiry(product) < 0;
  }
   
  function markProductOpenedToday() {
    if (!appState.selectedProductId) return;
    const p = appState.products.find(item => item.id === appState.selectedProductId);
    if (!p) return;
   
    if (isProductExpired(p)) {
      showToast('⚠ 商品已過期，無法執行開封操作');
      return;
    }
   
    const todayStr = new Date().toISOString().slice(0, 10);
    setCustomOpenedDate(todayStr);
  }
   
  function setCustomOpenedDate(dateStr) {
    if (!appState.selectedProductId || !dateStr) return;
    const p = appState.products.find(item => item.id === appState.selectedProductId);
    if (!p) return;
  
    if (isProductExpired(p)) {
      showToast('⚠ 商品已過期，無法設定或修改開封日期');
      openProductDetail(p.id);
      return;
    }
   
    if (!Number(p.paoMonths)) {
      p.paoMonths = 12;
    }
    p.openedDate = dateStr;
    const info = getEffectiveExpiryInfo(p);
  
    addJourneyEvent('pao', `啟用「${p.name}」PAO 雙軌倒數`, `開封日 ${dateStr}（${p.paoMonths}M），實際到期日調整為 ${info.effectiveDate}`);
    saveData();
    renderAll();
    openProductDetail(p.id);
    showToast(`已記錄開封日 ${dateStr}，實際到期日：${info.effectiveDate}`);
  }
   
  // ==========================================================================
  // 2. DUPE & OVERLAP ALERT（重複色號／同質性預警）
  // ==========================================================================
  function evaluateDupeAndOverlapAlert() {
    const banner = document.getElementById('dupe-alert-banner');
    const textEl = document.getElementById('dupe-alert-text');
    const itemsEl = document.getElementById('dupe-alert-items');
    if (!banner || !textEl || !itemsEl) return;
   
    const catEl = document.getElementById('input-category');
    const toneEl = document.getElementById('input-tone');
    if (!catEl || !toneEl) return;
   
    const targetCategory = catEl.value;
    const targetTone = toneEl.value;
   
    const similarItems = (appState.products || []).filter(p =>
      p.status === 'using' &&
      !isProductExpired(p) &&
      getRecommendationCategory(p) === targetCategory &&
      getRecommendationTone(p) === targetTone
    );
   
    if (similarItems.length === 0) {
      banner.classList.add('hidden');
      return;
    }
   
    const expiringSoonCount = similarItems.filter(p => getDaysToExpiry(p) <= 45).length;
    let alertMsg = `你的衣櫥裡已有 ${similarItems.length} 件相近色系的「${targetTone}${targetCategory}」`;
    if (expiringSoonCount > 0) {
      alertMsg += `，且其中 ${expiringSoonCount} 件將在 45 天內過期！建議先消耗現有庫存再入手新品。`;
    } else {
      alertMsg += `，購買或建檔前可先確認是否已有重複色號。`;
    }
   
    textEl.textContent = alertMsg;
    itemsEl.innerHTML = similarItems.map(p => {
      const days = getDaysToExpiry(p);
      return `<span class="text-[10px] px-2 py-0.5 rounded-md bg-black/50 border border-[#ffd60a]/30 text-[#e6c8b7]">
        ${p.brand} ${p.name}（剩 ${days} 天）
      </span>`;
    }).join('');
   
    banner.classList.remove('hidden');
  }
   
  // ==========================================================================
  // LEVEL & EXP SYSTEM (Lv.1 ~ Lv.50, 防刷機制)
  // ==========================================================================
  function getExpForNextLevel(level) {
    if (level >= 50) return 999999;
    return 100 + (level - 1) * 50;
  }
   
  function calculateLevelFromExp(totalExp) {
    let lv = 1;
    let remaining = totalExp;
    while (lv < 50) {
      const need = getExpForNextLevel(lv);
      if (remaining >= need) {
        remaining -= need;
        lv++;
      } else {
        break;
      }
    }
    return {
      level: lv,
      currentLevelExp: remaining,
      nextLevelExp: getExpForNextLevel(lv)
    };
  }
   
  function getLevelTitle(level) {
    if (appState.gamification.customization.specialTitle) {
      return appState.gamification.customization.specialTitle;
    }
    if (level <= 10) return '美妝新手';
    if (level <= 20) return '美妝探索者';
    if (level <= 30) return '美妝收藏家';
    if (level <= 40) return '美妝鑑賞家';
    return '美妝大師';
  }
   
  function addJourneyEvent(type, title, detail) {
    appState.gamification.journey.unshift({
      id: 'j_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type,
      title,
      detail,
      date: new Date().toISOString().slice(0, 10)
    });
  }
  
  function grantEXP(amount, reason, actionKey = null) {
    const g = appState.gamification;
    if (actionKey) {
      const alreadyLogged = g.expLogs.some(log => log.actionKey === actionKey);
      if (alreadyLogged) return false;
    }
  
    const hour = new Date().getHours();
    if (hour >= 23 || hour <= 4) {
      g.stats.secretMidnight = 1;
    }
   
    const prevLevel = calculateLevelFromExp(g.exp).level;
    g.exp += amount;
    g.expLogs.unshift({
      actionKey: actionKey || `act_${Date.now()}`,
      amount,
      reason,
      timestamp: new Date().toISOString()
    });
   
    const newInfo = calculateLevelFromExp(g.exp);
    g.level = newInfo.level;
  
    triggerExpFloatAnimation(`+${amount} EXP · ${reason}`);
  
    if (newInfo.level > prevLevel) {
      const newTitle = getLevelTitle(newInfo.level);
      addJourneyEvent('level', `晉升至 Lv.${newInfo.level}「${newTitle}」`, `累積總經驗值達 ${g.exp} EXP`);
      showCelebration('LEVEL UP', '♛', `恭喜升級至 Lv.${newInfo.level}！`, `獲得稱號「${newTitle}」，快前往個人專區查看新解鎖的頁面裝飾。`);
    }
   
    evaluateAllBadges();
    saveData();
    renderAll();
    return true;
  }
   
  function triggerExpFloatAnimation(text) {
    if (!appState.gamification.animationsEnabled) return;
    const container = document.getElementById('exp-float-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'exp-pop-anim px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#e6c8b7] to-[#cda68e] text-[#1a1312] font-semibold text-xs shadow-xl whitespace-nowrap mb-1';
    el.textContent = text;
    container.appendChild(el);
    setTimeout(() => el.remove(), 1850);
  }
   
  function showCelebration(eyebrow, icon, title, desc) {
    document.getElementById('cel-eyebrow').textContent = eyebrow;
    document.getElementById('cel-icon').textContent = icon;
    document.getElementById('cel-title').textContent = title;
    document.getElementById('cel-desc').textContent = desc;
    openModal('modal-celebration');
  }
   
  function closeCelebrationModal() {
    closeModal('modal-celebration');
  }
   
  // ==========================================================================
  // BADGE ACHIEVEMENT ENGINE (每日打卡統計僅計算「未過期商品」)
  // ==========================================================================
  function getValidDailyUsageCount() {
    const products = appState.products || [];
    return products
      .filter(p => !isProductExpired(p))
      .reduce((sum, p) => sum + (Number(p.useCount) || 0), 0);
  }
   
  function getUserMetrics() {
    const products = appState.products || [];
    const gStats = appState.gamification.stats || {};
    const tones = new Set(products.map(p => p.tone).filter(Boolean));
    const hasEye = products.some(p => getRecommendationCategory(p) === '眼影盤');
    const hasBlush = products.some(p => getRecommendationCategory(p) === '腮紅' || /腮紅|blush/i.test(p.name || ''));
   
    return {
      total: products.length,
      foundation: products.filter(p => getRecommendationCategory(p) === '粉底液').length,
      lipstick: products.filter(p => getRecommendationCategory(p) === '口紅').length,
      collections: (appState.collections || []).filter(c => c !== '全部').length,
      usageLogs: getValidDailyUsageCount(),
      finished: products.filter(p => p.status === 'finished').length,
      reviewed: products.filter(p => Number(p.rating) > 0 && String(p.review || '').trim()).length,
      skinChecks: gStats.skinChecks || 0,
      aiApplied: gStats.aiApplied || 0,
      toneVariety: tones.size,
      eyeCheekVariety: (hasEye ? 1 : 0) + (hasBlush ? 1 : 0),
      gmailVerified: isGmailVerified() ? 1 : 0,
      communityPosts: gStats.communityPosts || 0,
      secretMidnight: gStats.secretMidnight || 0,
      seasonCount: gStats.seasonCount || 0
    };
  }
   
  function evaluateAllBadges() {
    const metrics = getUserMetrics();
    const unlockedMap = appState.gamification.unlockedBadges;
    let newlyUnlockedBadge = null;
   
    BADGE_CATALOG.forEach(badge => {
      const val = metrics[badge.metric] || 0;
      if (val >= badge.target) {
        if (!unlockedMap[badge.id]) {
          unlockedMap[badge.id] = {
            unlockedAt: new Date().toISOString().slice(0, 10),
            count: badge.repeatable ? Math.max(1, val) : 1
          };
          newlyUnlockedBadge = badge;
          addJourneyEvent('badge', `解鎖徽章「${badge.name}」`, `${badge.story}（+50 EXP）`);
          grantEXP(50, `成就解鎖：${badge.name}`, `badge_unlock_${badge.id}`);
        } else if (badge.repeatable && val > unlockedMap[badge.id].count) {
          unlockedMap[badge.id].count = val;
        }
      }
    });
   
    if (appState.gamification.featuredBadges.length === 0) {
      appState.gamification.featuredBadges = Object.keys(unlockedMap).slice(0, 3);
    }
   
    const categories = ['Collection', 'Management', 'Reviewer', 'Explorer', 'Community'];
    categories.forEach(cat => {
      const catBadges = BADGE_CATALOG.filter(b => b.category === cat);
      const allDone = catBadges.every(b => Boolean(unlockedMap[b.id]));
      if (allDone && !appState.gamification.seriesRewardClaimed[cat]) {
        appState.gamification.seriesRewardClaimed[cat] = true;
        addJourneyEvent('series', `集齊「${cat}」全系列徽章`, '獲得系列制霸額外獎勵 +100 EXP！');
        grantEXP(100, `${cat} 系列全收集獎勵`, `series_complete_${cat}`);
      }
    });
   
    if (newlyUnlockedBadge) {
      showCelebration('BADGE UNLOCKED', newlyUnlockedBadge.icon, `解鎖徽章：${newlyUnlockedBadge.name}`, newlyUnlockedBadge.story);
    }
  }
   
  // ==========================================================================
  // 3. TRUST COMMUNITY & SKIN TWIN（同膚質匿名匹配）
  // ==========================================================================
  function isGmailVerified() {
    if (!appState.currentUser || !appState.currentUser.email) return false;
    return /@gmail\.com$/i.test(appState.currentUser.email) || appState.currentUser.provider === 'google';
  }
   
  function getTrustStatus() {
    const verified = isGmailVerified();
    const hasReviewerBadge = Boolean(appState.gamification.unlockedBadges['rev_1']);
    const posts = appState.gamification.stats.communityPosts || 0;
   
    if (!verified) {
      return { tier: 'T0', label: 'T0 · Visitor', canPost: false, reason: '請先登入並驗證 Gmail 帳號以開啟會員權限。' };
    }
    if (!hasReviewerBadge) {
      return { tier: 'T1', label: 'T1 · Member', canPost: false, reason: '已完成 Gmail 驗證！撰寫 1 筆商品心得解鎖「心得執筆人」徽章即可升級 T2 發表社群評論。' };
    }
    if (posts >= 3) {
      return { tier: 'T3', label: 'T3 · Senior Reviewer', canPost: true, reason: '資深認證評論家，享有最高社群信任標章。' };
    }
    return { tier: 'T2', label: 'T2 · Reviewer', canPost: true, reason: '已取得匿名評論權限（發布滿 3 則合格評論可晉升 T3）。' };
  }
   
  function getUserDetectedSkinTag() {
    const saved = getSavedSkinCheck();
    if (!saved || !saved.label) return '正常肌';
    if (saved.label === '偏乾') return '偏乾肌';
    if (saved.label === '偏油') return '偏油肌';
    if (saved.label === '泛紅敏感' || saved.label === '泛紅感') return '泛紅敏感';
    return '正常肌';
  }
   
  function setCommunitySkinFilter(skinTag) {
    appState.communitySkinFilter = skinTag;
    renderCommunitySection();
  }
   
  function toggleSkinTwinFilter() {
    const mySkin = getUserDetectedSkinTag();
    if (appState.communitySkinFilter === mySkin) {
      appState.communitySkinFilter = 'ALL';
      showToast('已顯示全部膚況評論');
    } else {
      appState.communitySkinFilter = mySkin;
      showToast(`🪞 已開啟 Skin Twin：僅顯示「${mySkin}」認證心得`);
    }
    renderCommunitySection();
  }
   
  function submitCommunityReview() {
    const trust = getTrustStatus();
    if (!trust.canPost) {
      showToast(trust.reason);
      return;
    }
    const productTag = document.getElementById('community-product-tag').value.trim();
    const skinType = document.getElementById('community-skin-tag-select').value || getUserDetectedSkinTag();
    const content = document.getElementById('community-review-input').value.trim();
    const rating = parseInt(document.getElementById('community-rating-select').value, 10) || 5;
  
    if (!productTag || !content) {
      showToast('請輸入產品名稱與評論內容');
      return;
    }
   
    const lv = appState.gamification.level;
    const title = getLevelTitle(lv);
    const anonCode = String(appState.currentUser.email.length * 73 + lv).slice(-3);
  
    appState.communityReviews.unshift({
      id: 'cr_' + Date.now(),
      authorAlias: `匿名${title} #${anonCode}`,
      level: lv,
      trustTier: trust.label.replace(' · ', ' '),
      skinType,
      productName: productTag,
      rating,
      content,
      createdAt: new Date().toISOString().slice(0, 10),
      reports: 0
    });
   
    appState.gamification.stats.communityPosts += 1;
    document.getElementById('community-product-tag').value = '';
    document.getElementById('community-review-input').value = '';
   
    grantEXP(15, '發表匿名社群評論');
    evaluateAllBadges();
    saveData();
    renderAll();
    showToast(`已以匿名「${skinType}」標籤發布評論`);
  }
   
  function reportCommunityReview(reviewId) {
    const target = appState.communityReviews.find(r => r.id === reviewId);
    if (!target) return;
    target.reports = (target.reports || 0) + 1;
    if (target.reports >= 2) {
      appState.communityReviews = appState.communityReviews.filter(r => r.id !== reviewId);
      showToast('該則評論因多次檢舉已自動隱藏處理');
    } else {
      showToast('已收到檢舉，系統將進行社群規範審核');
    }
    saveData();
    renderCommunitySection();
  }
   
  // ==========================================================================
  // DATA LOAD & SAVE (整合 MongoDB Atlas 雲端雙向同步)
  // ==========================================================================
  function loadGuestData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        appState.products = (parsed.products || []).map(normalizeProductForAI);
        appState.collections = parsed.collections || ['全部', '日常必備', '底妝精選', '晚間修護'];
        if (parsed.gamification) appState.gamification = { ...appState.gamification, ...parsed.gamification };
        if (parsed.communityReviews) appState.communityReviews = parsed.communityReviews;
      } else {
        seedInitialData();
        saveData();
      }
    } catch (e) {
      console.error('Error loading guest data:', e);
      seedInitialData();
    }
  }
   
  async function loadData() {
    try {
      const savedUsers = localStorage.getItem(USERS_KEY);
      if (savedUsers) appState.users = JSON.parse(savedUsers);
  
      const loggedUserRaw = localStorage.getItem('CURRENT_LOGGED_USER');
      if (loggedUserRaw) {
        appState.currentUser = JSON.parse(loggedUserRaw);
        await loadUserData(appState.currentUser.email);
        return;
      }
    } catch (e) {
      console.error('Error restoring session:', e);
    }
    loadGuestData();
  }
   
  function saveData() {
    try {
      const payload = {
        products: appState.products,
        collections: appState.collections,
        gamification: appState.gamification,
        communityReviews: appState.communityReviews
      };
   
      if (appState.currentUser && appState.currentUser.email) {
        localStorage.setItem(`MY_BEAUTY_DATA_${appState.currentUser.email}`, JSON.stringify(payload));
        syncDataToBackend();
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      }
      return true;
    } catch (e) {
      console.error('Error saving data:', e);
      showToast('儲存空間不足！請移除部分照片或先匯出備份');
      return false;
    }
  }
   
  function saveUsers() {
    localStorage.setItem(USERS_KEY, JSON.stringify(appState.users));
  }
   
  function seedInitialData() {
    appState.products = [
      {
        id: 'p1',
        brand: 'CHANEL',
        name: '香奈兒原生美肌微滴水粉底',
        expiry: '2027-06-15',
        paoMonths: 12,
        openedDate: '2026-01-10',
        price: 2700,
        useCount: 18,
        category: '粉底液',
        tone: '暖色調',
        zone: 'A區',
        status: 'using',
        collections: ['底妝精選', '日常必備'],
        notes: '輕薄自然，透亮水潤質感',
        rating: 5,
        review: '非常適合日常清透妝容，多次回購！',
        photo: '',
        createdAt: new Date().toISOString()
      },
      {
        id: 'p2',
        brand: 'DIOR',
        name: '癮誘粉漾潤唇膏',
        expiry: '2027-08-05',
        paoMonths: 12,
        openedDate: '',
        price: 1400,
        useCount: 7,
        category: '口紅',
        tone: '暖色調',
        zone: 'B區',
        status: 'using',
        collections: ['日常必備'],
        notes: '自然潤色，素顏百搭',
        rating: 0,
        review: '',
        photo: '',
        createdAt: new Date().toISOString()
      }
    ];
    appState.gamification.journey = [
      { id: 'j_init', type: 'join', title: '加入 NOVERDUE 美妝誌', detail: '開啟專屬美妝收藏、PAO 雙軌倒數與單次使用成本追蹤', date: new Date().toISOString().slice(0, 10) }
    ];
    evaluateAllBadges();
  }
   
  /* AUTH & GOOGLE LOGIN */
  function registerUser(email, password, name) {
    if (appState.users.find(u => u.email === email)) {
      showToast('該 Email 已被註冊！');
      return false;
    }
    const newUser = { id: 'u_' + Date.now(), email, password, name, createdAt: new Date().toISOString() };
    appState.users.push(newUser);
    saveUsers();
    showToast('註冊成功！請直接登入');
    return true;
  }
   
  async function loginUser(email, password) {
    const u = appState.users.find(item => item.email === email && item.password === password);
    if (!u) {
      showToast('帳號或密碼錯誤');
      return false;
    }
    appState.currentUser = u;
    localStorage.setItem('CURRENT_LOGGED_USER', JSON.stringify(u));
    await loadUserData(u.email);
    evaluateAllBadges();
    renderAll();
    showToast(`歡迎回來，${u.name}！`);
    return true;
  }
   
  function logoutUser() {
    appState.currentUser = null;
    localStorage.removeItem('CURRENT_LOGGED_USER');
    loadGuestData();
    renderAll();
    showToast('已安全登出');
  }
   
  async function loadUserData(email) {
  if (!email) return;
  const normalizedEmail = email.trim().toLowerCase();
  const userKey = `MY_BEAUTY_DATA_${normalizedEmail}`;
  const raw = localStorage.getItem(userKey);
  let localProducts = null;

  // 1. 先從本機快取預載（若非無痕視窗可秒開畫面）
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      localProducts = Array.isArray(parsed.products)
        ? parsed.products.map(normalizeProductForAI)
        : null;
      if (localProducts && localProducts.length > 0) {
        appState.products = localProducts;
      }
      if (Array.isArray(parsed.collections) && parsed.collections.length > 0) {
        appState.collections = parsed.collections;
      }
      if (parsed.gamification) {
        appState.gamification = { ...appState.gamification, ...parsed.gamification };
      }
      if (Array.isArray(parsed.communityReviews)) {
        appState.communityReviews = parsed.communityReviews;
      }
      renderAll();
    } catch (e) {
      console.warn('本機快取解析失敗:', e);
    }
  }

  // 2. 設定 45 秒逾時，給休眠中的 Render 充足的喚醒時間
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 45000);

  try {
    console.log('[同步] 正在從雲端 MongoDB 讀取資料...');
    const res = await fetch(`${BACKEND_URL}/api/data?email=${encodeURIComponent(normalizedEmail)}`, {
      method: 'GET',
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error(`伺服器狀態異常 (HTTP ${res.status})`);
    const cloudData = await res.json();

    if (cloudData && Array.isArray(cloudData.products)) {
      // 情況 A：雲端已有資料 -> 完整載入並同步至本機快取（絕不覆蓋雲端）
      appState.products = cloudData.products.map(normalizeProductForAI);
      if (Array.isArray(cloudData.collections) && cloudData.collections.length > 0) {
        appState.collections = cloudData.collections;
      }
      if (cloudData.gamification) {
        appState.gamification = { ...appState.gamification, ...cloudData.gamification };
      }
      if (Array.isArray(cloudData.communityReviews) && cloudData.communityReviews.length > 0) {
        appState.communityReviews = cloudData.communityReviews;
      }
      localStorage.setItem(userKey, JSON.stringify({
        products: appState.products,
        collections: appState.collections,
        gamification: appState.gamification,
        communityReviews: appState.communityReviews
      }));
      evaluateAllBadges();
      renderAll();
      console.log(`[同步成功] 已從雲端載入 ${appState.products.length} 筆商品資料`);
      return;
    } else if (cloudData && cloudData.products === null) {
      // 情況 B：資料庫明確回應此帳號尚無紀錄（全新帳號）
      if (Array.isArray(localProducts) && localProducts.length > 0) {
        appState.products = localProducts;
        await syncDataToBackend();
      } else {
        seedInitialData();
        saveData();
      }
      renderAll();
      return;
    }
  } catch (e) {
    clearTimeout(timeoutId);
    // 情況 C：連線逾時或伺服器喚醒中 -> 絕對不呼叫 syncDataToBackend() 覆蓋雲端
    console.warn('[離線保護] 雲端伺服器喚醒中，保留目前資料不覆蓋雲端:', e.message);
    if (!localProducts || localProducts.length === 0) {
      seedInitialData();
      renderAll();
      showToast('雲端伺服器喚醒中，請稍候 30 秒重新整理頁面');
    }
  }
}

async function syncDataToBackend() {
  if (!appState.currentUser || !appState.currentUser.email) return;
  const normalizedEmail = appState.currentUser.email.trim().toLowerCase();
  try {
    const productsWithEffectiveExpiry = appState.products.map(p => ({
      ...p,
      effectiveExpiry: getEffectiveExpiryInfo(p).effectiveDate
    }));
    await fetch(`${BACKEND_URL}/api/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: normalizedEmail,
        products: productsWithEffectiveExpiry,
        collections: appState.collections,
        gamification: appState.gamification,
        communityReviews: appState.communityReviews,
        trust: getTrustStatus()
      })
    });
  } catch (e) {
    console.warn('[Sync] 雲端同步暫時失敗:', e.message);
  }
}
   
function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}
   
async function handleGoogleLoginResponse(response) {
  const payload = parseJwt(response.credential);
  if (!payload) return showToast('Google 登入失敗');
   
  const googleUser = {
    id: 'g_' + payload.sub,
    email: payload.email,
    name: payload.name,
    picture: payload.picture,
    provider: 'google'
  };
   
  if (!appState.users.find(u => u.email === googleUser.email)) {
    appState.users.push(googleUser);
    saveUsers();
  }
   
  appState.currentUser = googleUser;
  localStorage.setItem('CURRENT_LOGGED_USER', JSON.stringify(googleUser));
  await loadUserData(googleUser.email);
  evaluateAllBadges();
  renderAll();
  closeModal('modal-login');
  showToast(`Gmail 驗證登入成功：${googleUser.name}`);
}
   
/* ==========================================================================
   UI CONTROLLERS & NAVIGATION
  ========================================================================== */
function switchTab(tabId) {
  appState.activeTab = tabId;
  
  document.querySelectorAll('.view-page').forEach(view => view.classList.add('hidden'));
  const activeView = document.getElementById(`view-${tabId}`);
  if (activeView) activeView.classList.remove('hidden');
   
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('text-white');
    btn.classList.add('text-brand-subtext');
  });
  const activeNavBtn = document.getElementById(`nav-${tabId}`);
  if (activeNavBtn) {
    activeNavBtn.classList.remove('text-brand-subtext');
    activeNavBtn.classList.add('text-white');
  }
   
  const headerTitle = document.getElementById('header-title');
  const titles = {
    dashboard: '總覽 Dashboard',
    products: '我的商品',
    add: '新增商品',
    recommend: '推薦與社群',
    records: '我的紀錄',
    profile: '個人專區'
  };
  if (headerTitle) headerTitle.textContent = titles[tabId] || 'NOVERDUE';
 
  if (tabId === 'add') {
    evaluateDupeAndOverlapAlert();
  }
   
  renderAll();
}
   
function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-[-10px]');
  toast.classList.add('opacity-100', 'translate-y-0');
  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-[-10px]');
  }, 2600);
}
   
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('hidden');
}
   
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('hidden');
}
   
function closeModalOnBg(e, modalId) {
  if (e.target.id === modalId) closeModal(modalId);
}
   
/* ==========================================================================
   RENDER FUNCTIONS
   ========================================================================== */
function renderAll() {
  applyAnimationPreference();
  renderHeaderAndLevelUI();
  renderDashboard();
  renderBadgesPreview();
  renderProductsList();
  renderRecordsAndCollections();
  renderAIRecommendation();
  renderCommunitySection();
  renderProfilePage();
}
   
function applyAnimationPreference() {
  document.body.classList.toggle('no-animations', !appState.gamification.animationsEnabled);
  const animBtn = document.getElementById('btn-toggle-animations');
  if (animBtn) {
    animBtn.textContent = appState.gamification.animationsEnabled ? '已開啟' : '已關閉';
    animBtn.className = appState.gamification.animationsEnabled
      ? 'px-3 py-1 rounded-full text-xs font-medium bg-[#e6c8b7] text-black transition'
      : 'px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-brand-subtext transition';
  }
}
   
function toggleAnimationsSetting() {
  appState.gamification.animationsEnabled = !appState.gamification.animationsEnabled;
  saveData();
  applyAnimationPreference();
  showToast(appState.gamification.animationsEnabled ? '已開啟視覺特效動畫' : '已關閉視覺特效動畫');
}
   
function renderHeaderAndLevelUI() {
  const lvInfo = calculateLevelFromExp(appState.gamification.exp);
  const title = getLevelTitle(lvInfo.level);
  const trust = getTrustStatus();
  const pct = Math.min(100, Math.round((lvInfo.currentLevelExp / lvInfo.nextLevelExp) * 100));
   
  const headerLv = document.getElementById('header-lv-badge');
  if (headerLv) headerLv.textContent = `Lv.${lvInfo.level} · ${title}`;
  
  const dashLv = document.getElementById('dash-lv-pill');
  const dashTitle = document.getElementById('dash-title-text');
  const dashTrust = document.getElementById('dash-trust-pill');
  const dashExp = document.getElementById('dash-exp-text');
  const dashBar = document.getElementById('dash-exp-bar');
   
  if (dashLv) dashLv.textContent = `Lv.${lvInfo.level}`;
  if (dashTitle) dashTitle.textContent = title;
  if (dashTrust) dashTrust.textContent = trust.label;
  if (dashExp) dashExp.textContent = `${lvInfo.currentLevelExp} / ${lvInfo.nextLevelExp} EXP (總計 ${appState.gamification.exp})`;
  if (dashBar) dashBar.style.width = `${pct}%`;
}
   
function renderBadgesPreview() {
  const el = document.getElementById('dashboard-badges');
  const countEl = document.getElementById('badge-count');
  if (!el) return;
   
  const metrics = getUserMetrics();
  const unlockedMap = appState.gamification.unlockedBadges;
  const unlockedCount = Object.keys(unlockedMap).length;
   
  if (countEl) countEl.textContent = `${unlockedCount} / ${BADGE_CATALOG.length} 圖鑑 ›`;
   
  const previewBadges = BADGE_CATALOG.slice(0, 4);
  el.innerHTML = previewBadges.map(b => {
    const isUnlocked = Boolean(unlockedMap[b.id]);
    const val = metrics[b.metric] || 0;
    const progress = Math.min(100, Math.round((val / b.target) * 100));
    const rStyle = RARITY_STYLES[b.rarity];
   
    return `
      <div onclick="openBadgeEncyclopedia()" class="cursor-pointer group relative overflow-hidden rounded-2xl border ${isUnlocked ? 'border-[#9c7866]/60 bg-[#211a19]' : 'border-white/[0.07] bg-black/30'} p-3 transition hover:-translate-y-0.5">
        <div class="flex items-start justify-between gap-2">
          <div class="flex h-10 w-10 items-center justify-center rounded-full border ${isUnlocked ? 'border-[#e6c8b7]/70 bg-gradient-to-br ' + rStyle.orb + ' text-[#1a1312]' : 'border-white/10 bg-white/[0.03] text-white/25'} text-lg">
               ${isUnlocked ? b.icon : '◇'}
             </div>
             <span class="text-[9px] px-1.5 py-0.5 rounded border ${rStyle.badge}">${b.rarity}</span>
           </div>
           <div class="mt-2.5 text-xs font-medium ${isUnlocked ? 'text-white' : 'text-white/60'}">${b.name}</div>
           <div class="mt-0.5 text-[10px] text-brand-subtext truncate">${b.desc}</div>
           <div class="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
             <div class="h-full rounded-full ${isUnlocked ? 'bg-gradient-to-r from-[#d8b8a5] to-[#f0dfd5]' : 'bg-white/25'}" style="width:${progress}%"></div>
           </div>
         </div>`;
     }).join('');
   }
   
   function openBadgeEncyclopedia(filterCat = null) {
     if (filterCat) appState.encyclopediaFilter = filterCat;
     renderBadgeEncyclopedia();
     openModal('modal-encyclopedia');
   }
   
   function renderBadgeEncyclopedia() {
     const metrics = getUserMetrics();
     const unlockedMap = appState.gamification.unlockedBadges;
     const unlockedCount = Object.keys(unlockedMap).length;
   
     document.getElementById('encyclopedia-progress-text').textContent =
       `已收集 ${unlockedCount} / ${BADGE_CATALOG.length} 枚徽章（收集率 ${Math.round((unlockedCount / BADGE_CATALOG.length) * 100)}%）`;
   
     const cats = [
       { id: 'ALL', label: '全部 (20)' },
       { id: 'Collection', label: '收藏' },
       { id: 'Management', label: '管理' },
       { id: 'Reviewer', label: '分享' },
       { id: 'Explorer', label: '探索' },
       { id: 'Community', label: '社群/限定' }
     ];
   
     document.getElementById('encyclopedia-category-tabs').innerHTML = cats.map(c => `
       <button onclick="openBadgeEncyclopedia('${c.id}')"
         class="px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition ${
           appState.encyclopediaFilter === c.id
             ? 'bg-gradient-to-r from-[#e6c8b7] to-[#cda68e] text-[#1a1312] font-semibold'
             : 'bg-brand-card text-brand-subtext border border-brand-border'
         }">${c.label}</button>
     `).join('');
   
     const filtered = appState.encyclopediaFilter === 'ALL'
       ? BADGE_CATALOG
       : BADGE_CATALOG.filter(b => b.category === appState.encyclopediaFilter);
   
     const seriesDone = filtered.filter(b => unlockedMap[b.id]).length;
     document.getElementById('encyclopedia-series-banner').innerHTML = `
       <span class="text-brand-subtext">當前分類進度：<strong class="text-white">${seriesDone} / ${filtered.length}</strong></span>
       <span class="text-[#e6c8b7]">集滿單一分類全系列獎勵 +100 EXP</span>
     `;
   
     document.getElementById('encyclopedia-grid').innerHTML = filtered.map(b => {
       const record = unlockedMap[b.id];
       const isUnlocked = Boolean(record);
       const val = metrics[b.metric] || 0;
       const progress = Math.min(100, Math.round((val / b.target) * 100));
       const rStyle = RARITY_STYLES[b.rarity];
       const isSecretLocked = b.secret && !isUnlocked;
   
       return `
         <div class="rounded-2xl border ${isUnlocked ? 'border-[#cda68e]/60 bg-[#1e1817]' : 'border-white/10 bg-black/50'} p-3.5 flex flex-col justify-between space-y-2.5">
           <div>
             <div class="flex items-center justify-between">
               <div class="w-11 h-11 rounded-full flex items-center justify-center text-xl ${
                 isUnlocked
                   ? 'bg-gradient-to-br ' + rStyle.orb + ' text-[#1a1312] shadow-md'
                   : 'bg-white/[0.04] border border-dashed border-white/15 text-white/15 grayscale'
               }">
                 ${isSecretLocked ? '?' : b.icon}
               </div>
               <span class="text-[9px] px-1.5 py-0.5 rounded border ${rStyle.badge}">${b.rarity}</span>
             </div>
   
             <div class="mt-2.5 text-sm font-medium ${isUnlocked ? 'text-white' : 'text-white/45'}">
               ${isSecretLocked ? '？？？神秘隱藏成就' : b.name}
             </div>
             <div class="text-[11px] text-brand-subtext mt-1 leading-relaxed">
               ${isSecretLocked ? '在特定神祕時刻使用 NOVERDUE 即可觸發解鎖...' : b.desc}
             </div>
             ${isUnlocked ? `<div class="mt-2 p-2 rounded-xl bg-black/40 text-[10px] text-[#d8b8a5] italic leading-relaxed">「${b.story}」</div>` : ''}
           </div>
   
           <div class="pt-1">
             <div class="flex justify-between text-[10px] mb-1">
               <span class="text-brand-subtext">${isUnlocked ? `取得日：${record.unlockedAt}${b.repeatable ? ` (×${record.count})` : ''}` : '解鎖進度'}</span>
               <span class="${isUnlocked ? 'text-[#e6c8b7]' : 'text-brand-subtext'}">${Math.min(val, b.target)}/${b.target}</span>
             </div>
             <div class="h-1 rounded-full bg-white/10 overflow-hidden">
               <div class="h-full ${isUnlocked ? 'bg-[#e6c8b7]' : 'bg-white/25'}" style="width:${progress}%"></div>
             </div>
           </div>
         </div>
       `;
     }).join('');
   }
   
   // ==========================================================================
   // WEEKLY QUESTS & BEAUTY JOURNEY & SEASON
   // ==========================================================================
   function openWeeklyQuestModal() {
     const weekKey = getWeekKey();
     if (appState.gamification.weeklyQuests.weekKey !== weekKey) {
       appState.gamification.weeklyQuests = { weekKey, claimed: {} };
     }
   
     const metrics = getUserMetrics();
     const quests = [
       { id: 'wq_add', title: '本週整理：庫存達 2 件以上商品', done: metrics.total >= 2 },
       { id: 'wq_use', title: '日常保養：完成 1 次有效商品使用打卡（過期商品不適用）', done: metrics.usageLogs >= 1 },
       { id: 'wq_rev', title: '美妝筆記：撰寫 1 篇商品心得', done: metrics.reviewed >= 1 }
     ];
   
     const claimedMap = appState.gamification.weeklyQuests.claimed;
     document.getElementById('weekly-quest-list').innerHTML = quests.map(q => {
       const isClaimed = Boolean(claimedMap[q.id]);
       return `
         <div class="p-3.5 rounded-2xl bg-brand-card border border-brand-border flex items-center justify-between">
           <div>
             <div class="text-xs font-medium text-white">${q.title}</div>
             <div class="text-[10px] text-[#cda68e] mt-0.5">獎勵：+30 EXP</div>
           </div>
           ${isClaimed
             ? `<span class="text-[11px] text-brand-subtext px-3 py-1 rounded-lg bg-white/5">已領取</span>`
             : q.done
               ? `<button onclick="claimWeeklyQuest('${q.id}')" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#e6c8b7] to-[#cda68e] text-[#1a1312] font-semibold text-xs">領取 +30 EXP</button>`
               : `<span class="text-[11px] text-brand-subtext">進行中</span>`
           }
         </div>
       `;
     }).join('');
   
     openModal('modal-weekly');
   }
   
   function claimWeeklyQuest(questId) {
     const weekKey = getWeekKey();
     appState.gamification.weeklyQuests.claimed[questId] = true;
     grantEXP(30, '完成每週任務', `weekly_${weekKey}_${questId}`);
     openWeeklyQuestModal();
   }
   
   function openJourneyModal() {
     const metrics = getUserMetrics();
     const seasonProgress = Math.min(3, metrics.usageLogs + metrics.reviewed);
     document.getElementById('season-quest-status').textContent = `賽季任務進度：${seasonProgress} / 3`;
   
     const listEl = document.getElementById('journey-timeline-list');
     const events = appState.gamification.journey || [];
     listEl.innerHTML = events.length
       ? events.map(ev => `
           <div class="relative pb-3">
             <div class="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#e6c8b7] border-2 border-black"></div>
             <div class="text-[10px] font-mono text-[#cda68e]">${ev.date}</div>
             <div class="text-xs font-medium text-white mt-0.5">${ev.title}</div>
             <div class="text-[11px] text-brand-subtext mt-0.5">${ev.detail}</div>
           </div>
         `).join('')
       : `<div class="text-xs text-brand-subtext">尚無成長紀錄</div>`;
   
     openModal('modal-journey');
   }
   
   function claimSeasonReward() {
     const metrics = getUserMetrics();
     const seasonProgress = metrics.usageLogs + metrics.reviewed;
     if (seasonProgress < 3) {
       showToast(`尚需完成 ${3 - seasonProgress} 次有效商品打卡或心得撰寫即可領取賽季徽章！`);
       return;
     }
     appState.gamification.stats.seasonCount = (appState.gamification.stats.seasonCount || 0) + 1;
     appState.gamification.customization.specialTitle = 'S1 璀璨星辰鑑賞家';
     addJourneyEvent('season', '完成 S1 賽季活動「璀璨初綻」', '解鎖限定徽章與特殊稱號「S1 璀璨星辰鑑賞家」');
     evaluateAllBadges();
     saveData();
     renderAll();
     openJourneyModal();
     showToast('恭喜獲得 S1 賽季限定徽章與特殊稱號！');
   }
   
   // 1. DASHBOARD RENDERER
   function renderDashboard() {
     const usingItems = appState.products.filter(p => p.status === 'using' && !isProductExpired(p));
     const recordItems = appState.products.filter(p => p.review || p.rating);
     const pendingItems = appState.products.filter(p => getDaysToExpiry(p) <= 30 && p.status === 'using');
   
     document.getElementById('kpi-using').textContent = usingItems.length;
     document.getElementById('kpi-records').textContent = recordItems.length;
     document.getElementById('kpi-pending').textContent = pendingItems.length;
     const savedSkin = getSavedSkinCheck();
     document.getElementById('kpi-skin').textContent = savedSkin ? savedSkin.label : '未檢測';
   
     const pricedProducts = appState.products.filter(p => Number(p.price) > 0 && Number(p.useCount) > 0);
     const totalProductUses = appState.products.reduce((sum, p) => sum + (Number(p.useCount) || 0), 0);
     const avgCpuEl = document.getElementById('kpi-avg-cpu');
     const totalUsesEl = document.getElementById('kpi-total-uses');
     if (avgCpuEl && totalUsesEl) {
       if (pricedProducts.length > 0) {
         const avgCpu = pricedProducts.reduce((sum, p) => sum + (Number(p.price) / Number(p.useCount)), 0) / pricedProducts.length;
         avgCpuEl.textContent = `NT$ ${Math.round(avgCpu).toLocaleString()} / 次`;
       } else {
         avgCpuEl.textContent = 'NT$ --';
       }
       totalUsesEl.textContent = `商品累計使用 ${totalProductUses} 次`;
     }
   
     const expiryListEl = document.getElementById('dashboard-expiry-list');
     const countBadge = document.getElementById('expiry-count-badge');
     if (countBadge) countBadge.textContent = `${pendingItems.length} 件`;
   
     if (pendingItems.length === 0) {
       expiryListEl.innerHTML = `
         <div class="bg-brand-card/50 border border-brand-border/40 rounded-xl p-4 text-center text-xs text-brand-subtext">
           近期無即將過期的商品（含 PAO 開封倒數）
         </div>`;
     } else {
       expiryListEl.innerHTML = pendingItems.map(p => {
         const expInfo = getEffectiveExpiryInfo(p);
         const days = getDaysToExpiry(p);
         const isExpired = isProductExpired(p);
         return `
           <div onclick="openProductDetail('${p.id}')" class="bg-brand-card hover:bg-brand-cardHover border border-brand-border/60 rounded-xl p-3 flex justify-between items-center cursor-pointer transition">
             <div class="flex items-center space-x-3">
               <div class="w-10 h-10 rounded-lg bg-black border border-brand-border overflow-hidden flex items-center justify-center text-xs text-brand-subtext">
                 ${p.photo ? `<img src="${p.photo}" class="w-full h-full object-cover">` : p.brand.substring(0, 2)}
               </div>
               <div>
                 <div class="flex items-center space-x-1.5">
                   <span class="text-xs uppercase text-brand-subtext font-medium">${p.brand}</span>
                   ${expInfo.isPaoActive ? `<span class="text-[9px] px-1.5 py-0.2 rounded bg-[#cda68e]/20 text-[#e6c8b7] font-mono">PAO ${expInfo.paoMonths}M</span>` : ''}
                 </div>
                 <div class="text-sm text-white font-normal">${p.name}</div>
               </div>
             </div>
             <div class="text-right">
               <span class="text-xs ${isExpired ? 'text-brand-danger font-semibold' : 'text-brand-warning'}">
                 ${isExpired ? '已過期' : `剩餘 ${days} 天`}
               </span>
               <div class="text-[10px] text-brand-subtext font-mono">${expInfo.effectiveDate}</div>
             </div>
           </div>`;
       }).join('');
     }
   }
   
   function setCollectionFilter(col) {
     appState.selectedCollection = col;
     renderRecordsAndCollections();
   }
   
   function renderProductsList() {
     const usingContainer = document.getElementById('products-list');
     const archiveContainer = document.getElementById('archived-products-list');
     if (!usingContainer || !archiveContainer) return;
   
     const searchEl = document.getElementById('product-search');
     const keyword = (searchEl ? searchEl.value : '').trim().toLocaleLowerCase();
     const all = (appState.products || []).filter(p => {
       const searchable = [
         p.brand, p.name, p.category, p.tone, p.zone, p.notes, p.review,
         p.paoMonths ? `pao ${p.paoMonths}m` : '',
         ...(Array.isArray(p.collections) ? p.collections : [])
       ].join(' ').toLocaleLowerCase();
       return searchable.includes(keyword);
     });
   
     const usingItems = all.filter(p => p.status !== 'finished' && !isProductExpired(p));
     const archivedItems = all.filter(p => p.status === 'finished' || isProductExpired(p));
   
     document.getElementById('using-count').textContent = `${usingItems.length} 件`;
     document.getElementById('archive-count').textContent = `${archivedItems.length} 件`;
   
     function emptyState(kw, archived) {
       const title = kw ? '找不到符合的商品' : (archived ? '封存區目前是空的' : '還沒有正在使用的商品');
       const desc = kw ? '試試品牌、品名、類別或備註中的其他關鍵字。' :
         (archived ? '已完用或過期的商品會整理在這裡。' : '把喜歡的美妝品收進你的數位衣櫥吧。');
       return `<div class="rounded-2xl border border-brand-border/60 bg-brand-card/50 p-6 text-center">
         <div class="mb-2 text-2xl text-[#cda68e]">${archived ? '♡' : '✦'}</div>
         <div class="text-sm text-white">${title}</div>
         <p class="mt-2 text-xs text-brand-subtext">${desc}</p>
       </div>`;
     }
   
     function productCard(p, archived) {
       const expInfo = getEffectiveExpiryInfo(p);
       const cpuInfo = getCostPerUseInfo(p);
       const days = getDaysToExpiry(p);
       const expired = isProductExpired(p);
       const soon = !expired && days >= 0 && days <= 30;
       const photo = p.photo
         ? `<img src="${p.photo}" alt="${p.name || '商品照片'}" loading="lazy" class="h-full w-full object-cover">`
         : `<span class="text-xs tracking-wider text-[#d8b8a5]">${String(p.brand || 'MB').slice(0, 2)}</span>`;
       const statusText = expired ? '已過期' : p.status === 'finished' ? '已完用' : (expInfo.isPaoActive ? '已開封' : '未開封');
       const paoTag = expInfo.isPaoActive
         ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-[#cda68e]/20 text-[#e6c8b7] font-mono">PAO ${expInfo.paoMonths}M 倒數中</span>`
         : (expInfo.paoMonths > 0 ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-brand-subtext font-mono">PAO ${expInfo.paoMonths}M</span>` : '');
       const cpuTag = cpuInfo.hasPrice
         ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 font-mono">${cpuInfo.displayText} (${cpuInfo.useCount}次)</span>`
         : '';
   
       return `
         <article onclick="openProductDetail('${p.id}')" class="flex items-center gap-3 rounded-2xl border ${archived ? 'border-[#8d6a5b]/40 bg-[#191615]' : 'border-brand-border/70 bg-brand-card'} p-3.5 cursor-pointer transition hover:border-[#8d6a5b]/70 hover:bg-brand-cardHover">
           <div class="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-brand-border bg-black flex items-center justify-center">${photo}</div>
           <div class="min-w-0 flex-1">
             <div class="flex flex-wrap items-center gap-1.5">
               <span class="text-[10px] uppercase tracking-[0.16em] text-[#cda68e]">${p.brand || '未填品牌'}</span>
               ${paoTag}
             </div>
             <div class="mt-1 truncate text-sm font-medium text-white">${p.name || '未命名商品'}</div>
             <div class="mt-1 text-[10px] text-brand-subtext">${p.category || '未分類'} · ${p.tone || '未設定色調'} · ${statusText}</div>
             <div class="mt-2 flex flex-wrap items-center gap-1.5">
               ${p.rating ? `<span class="text-[10px] text-[#e6c8b7]">${'★'.repeat(Math.min(5, Number(p.rating) || 0))}</span>` : ''}
               <span class="text-[10px] ${expired ? 'text-brand-danger' : soon ? 'text-[#e6c8b7]' : 'text-brand-subtext'}">
                 ${expired ? '已過期' : `${expInfo.isPaoActive ? '開封到期' : '效期'} ${expInfo.effectiveDate || '未設定'}`}
               </span>
               ${cpuTag}
             </div>
           </div>
           <span class="text-brand-subtext text-lg">›</span>
         </article>`;
     }
   
     usingContainer.innerHTML = usingItems.length ? usingItems.map(p => productCard(p, false)).join('') : emptyState(keyword, false);
     archiveContainer.innerHTML = archivedItems.length ? archivedItems.map(p => productCard(p, true)).join('') : emptyState(keyword, true);
   }
   
   function renderRecordsAndCollections() {
     const tabBar = document.getElementById('collections-tab-bar');
     if (tabBar) {
       tabBar.innerHTML = (appState.collections || []).map(col => `
         <button onclick="setCollectionFilter('${col}')"
           class="px-3.5 py-1.5 rounded-full text-xs transition whitespace-nowrap ${
             appState.selectedCollection === col
               ? 'bg-white text-black font-medium'
               : 'bg-brand-card text-brand-subtext border border-brand-border/60 hover:text-white'
           }">${col}</button>
       `).join('');
     }
   
     let list = appState.products || [];
     if (appState.selectedCollection !== '全部') {
       list = list.filter(p => Array.isArray(p.collections) && p.collections.includes(appState.selectedCollection));
     }
   
     const recordsList = document.getElementById('records-list');
     if (!recordsList) return;
     if (!list.length) {
       recordsList.innerHTML = `<div class="rounded-2xl border border-brand-border/40 bg-brand-card p-8 text-center text-xs text-brand-subtext">這個分類還沒有商品，新增商品後就能在這裡整理心得。</div>`;
       return;
     }
     recordsList.innerHTML = list.map(p => `
       <div class="rounded-2xl border border-brand-border/60 bg-brand-card p-4 space-y-3">
         <div class="flex items-center gap-3">
           <div class="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-brand-border bg-black flex items-center justify-center">
             ${p.photo ? `<img src="${p.photo}" alt="${p.name}" loading="lazy" class="h-full w-full object-cover">` : `<span class="text-xs text-[#d8b8a5]">${String(p.brand || 'MB').slice(0,2)}</span>`}
           </div>
           <div class="min-w-0 flex-1">
             <div class="text-[10px] uppercase tracking-wider text-[#cda68e]">${p.brand || ''}</div>
             <div class="truncate text-sm text-white">${p.name || ''}</div>
             <div class="text-[10px] text-brand-subtext mt-1">${(p.collections || []).filter(c => c !== '全部').join(' · ') || '尚未加入分類'} · 已使用 ${p.useCount || 0} 次</div>
           </div>
           <button onclick="openReviewModal('${p.id}')" class="shrink-0 rounded-lg border border-brand-border px-2.5 py-1.5 text-[10px] text-white hover:border-[#cda68e]">${p.rating || p.review ? '編輯心得' : '寫心得'}</button>
         </div>
         ${p.rating || p.review ? `<div class="rounded-xl border border-[#8d6a5b]/20 bg-black/30 p-3"><div class="text-xs text-[#e6c8b7]">${'★'.repeat(Math.min(5, Number(p.rating) || 0))}<span class="ml-2 text-brand-subtext">${p.rating || 0}/5</span></div><p class="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-brand-subtext">${p.review || '尚未填寫心得文字'}</p></div>` : `<div class="text-[11px] text-brand-subtext">還沒留下心得，點選「寫心得」記錄使用感受 (+20 EXP)。</div>`}
       </div>
     `).join('');
   }
   
   // 4. TODAY AI RECOMMENDATION & COMMUNITY (含你原本的冷/暖色調切換功能 + Skin Twin 渲染)
   function getRecommendationCategory(product) {
     if (product.category) return product.category;
     const text = `${product.name || ''} ${product.notes || ''}`.toLowerCase();
     if (/口紅|唇膏|唇釉|唇彩|lipstick/i.test(text)) return '口紅';
     if (/眼影|眼彩|彩妝盤|eyeshadow|palette/i.test(text)) return '眼影盤';
     if (/粉底|底妝|foundation|粉餅|氣墊/i.test(text)) return '粉底液';
     return '其他';
   }
   
   function getRecommendationTone(product) { return product.tone || '暖色調'; }
   function getRecommendationZone(product) { return product.zone || '未設定'; }
   
   function setRecommendTone(tone) {
     appState.selectedRecommendTone = tone;
     renderAIRecommendation();
   }
   
   function generateAIRecommendation() {
     const products = appState.products || [];
     const targetTone = appState.selectedRecommendTone || '暖色調';
   
     const scoredProducts = products.map(product => {
       let score = 0;
       const expired = isProductExpired(product);
       const expDays = getDaysToExpiry(product);
       if (expired) score -= 200;
       else if (expDays <= 15) score += 50;
       else if (expDays <= 30) score += 30;
       if (getRecommendationTone(product) === targetTone) score += 40;
       if (product.status === 'finished') score -= 200;
   
       return {
         ...product,
         recommendationCategory: getRecommendationCategory(product),
         recommendationZone: getRecommendationZone(product),
         aiScore: score,
         expired
       };
     });
   
     const categories = ['粉底液', '眼影盤', '口紅'];
     const selectedCombo = [];
     const selectedIds = new Set();
   
     categories.forEach(category => {
       const candidates = scoredProducts
         .filter(p => p.recommendationCategory === category && !selectedIds.has(p.id) && p.status === 'using' && !p.expired)
         .sort((a, b) => b.aiScore - a.aiScore);
       if (candidates.length > 0) {
         selectedCombo.push(candidates[0]);
         selectedIds.add(candidates[0].id);
       }
     });
   
     if (selectedCombo.length === 0) {
       scoredProducts
         .filter(p => !selectedIds.has(p.id) && p.status === 'using' && !p.expired)
         .sort((a, b) => b.aiScore - a.aiScore)
         .slice(0, 3)
         .forEach(p => selectedCombo.push(p));
     }
   
     return { themeName: `AI 推薦：${targetTone}日常妝`, targetTone, items: selectedCombo };
   }
   
   function renderAIRecommendation() {
     const container = document.getElementById('ai-combo-result');
     if (!container) return;
   
     const recommendation = generateAIRecommendation();
     const tones = ['暖色調', '冷色調', '中性色調'];
     const toneSwitcherHtml = `
       <div class="flex items-center gap-1.5 mb-3">
         ${tones.map(t => `
           <button onclick="setRecommendTone('${t}')"
             class="px-3 py-1 rounded-full text-[11px] transition ${
               recommendation.targetTone === t
                 ? 'bg-gradient-to-r from-[#e6c8b7] to-[#cda68e] text-[#1a1312] font-semibold'
                 : 'bg-[#2c2c2e] text-brand-subtext hover:text-white'
             }">${t}</button>
         `).join('')}
       </div>
     `;
   
     if (recommendation.items.length === 0) {
       container.innerHTML = `
         <div class="bg-brand-card border border-brand-border/60 rounded-2xl p-6 text-center">
           ${toneSwitcherHtml}
           <div class="text-3xl mb-3">📦</div>
           <div class="text-sm text-white mb-1">目前沒有可推薦的有效期內商品</div>
           <button onclick="switchTab('add')" class="mt-3 px-4 py-2 rounded-xl bg-white text-black text-xs font-medium">新增化妝品</button>
         </div>`;
       return;
     }
   
     const neededZones = [...new Set(recommendation.items.map(item => item.recommendationZone))].join('、');
     const itemRows = recommendation.items.map(item => `
       <div onclick="openProductDetail('${item.id}')" class="bg-[#2c2c2e] p-3 rounded-xl flex items-center cursor-pointer hover:bg-brand-cardHover transition">
         <div class="w-10 h-10 rounded-lg bg-black border border-brand-border overflow-hidden flex items-center justify-center shrink-0 mr-3">
           ${item.photo ? `<img src="${item.photo}" class="w-full h-full object-cover">` : `<span class="text-[10px] text-brand-subtext">${(item.brand || 'MB').substring(0,2)}</span>`}
         </div>
         <div class="min-w-0 flex-1">
           <div class="flex items-center">
             <span class="bg-[#3a3a3c] text-white text-[10px] font-semibold px-1.5 py-1 rounded-md mr-2">${item.recommendationZone}</span>
             <span class="text-sm text-white truncate">${item.name}</span>
           </div>
           <div class="text-[10px] text-brand-subtext mt-1">${item.recommendationCategory} · ${getRecommendationTone(item)}</div>
         </div>
       </div>`).join('');
   
     container.innerHTML = `
       <div class="bg-brand-card border border-brand-border/60 rounded-2xl p-5 shadow-xl">
         <div class="flex justify-between items-center mb-2">
           <span class="text-[11px] text-brand-subtext font-semibold tracking-widest">DAILY LOOK</span>
           <span class="text-[10px] text-brand-subtext bg-[#2c2c2e] px-2 py-1 rounded-lg">AI 智慧選配</span>
         </div>
         ${toneSwitcherHtml}
         <h2 class="text-lg font-medium text-white mb-4">${recommendation.themeName}</h2>
         <div class="space-y-2.5">${itemRows}</div>
         <div class="mt-4 p-3 bg-[#2c2c2e] rounded-xl flex justify-between items-center">
           <span class="text-xs text-brand-subtext">拿取區域</span>
           <span class="text-xs text-white font-semibold">${neededZones}</span>
         </div>
         <button onclick="applyCombo()" class="w-full mt-3 py-3 rounded-xl bg-white text-black font-medium text-sm hover:bg-brand-accentHover transition">
           套用今日妝容組合
         </button>
       </div>`;
   }
   
   function applyCombo() {
     const recommendation = generateAIRecommendation();
     const names = recommendation.items.map(item => item.name).join('、');
     appState.gamification.stats.aiApplied += 1;
     evaluateAllBadges();
     saveData();
     renderAll();
     showToast(names ? `已套用今日妝容：${names}` : '目前沒有可套用的妝容');
   }
   
   function renderCommunitySection() {
     const trust = getTrustStatus();
     const badgeEl = document.getElementById('community-trust-badge');
     const hintEl = document.getElementById('community-permission-hint');
     const formEl = document.getElementById('community-form-area');
     const listEl = document.getElementById('community-reviews-list');
     const filterTabsEl = document.getElementById('community-skin-filters');
     const twinBtnEl = document.getElementById('btn-skin-twin-match');
     const skinSelectEl = document.getElementById('community-skin-tag-select');
   
     if (badgeEl) badgeEl.textContent = trust.label;
     if (hintEl) hintEl.textContent = trust.reason;
     if (formEl) formEl.classList.toggle('hidden', !trust.canPost);
   
     const mySkin = getUserDetectedSkinTag();
     if (skinSelectEl && !skinSelectEl.dataset.initialized) {
       skinSelectEl.value = mySkin;
       skinSelectEl.dataset.initialized = 'true';
     }
   
     if (twinBtnEl) {
       const isTwinActive = appState.communitySkinFilter === mySkin;
       twinBtnEl.textContent = isTwinActive ? `✓ Skin Twin：${mySkin}` : `🪞 匹配我的膚質 (${mySkin})`;
       twinBtnEl.className = isTwinActive
         ? 'text-[11px] px-2.5 py-1 rounded-full bg-gradient-to-r from-[#e6c8b7] to-[#cda68e] text-[#1a1312] font-semibold transition'
         : 'text-[11px] px-2.5 py-1 rounded-full border border-[#cda68e]/60 bg-[#241c1a] text-[#e6c8b7] hover:bg-[#cda68e] hover:text-black transition';
     }
   
     const skinTags = [
       { id: 'ALL', label: '全部膚質' },
       { id: '偏乾肌', label: '💧 偏乾肌' },
       { id: '偏油肌', label: '🌿 偏油肌' },
       { id: '泛紅敏感', label: '🌸 泛紅敏感' },
       { id: '正常肌', label: '✨ 正常肌' }
     ];
   
     if (filterTabsEl) {
       filterTabsEl.innerHTML = skinTags.map(tag => `
         <button onclick="setCommunitySkinFilter('${tag.id}')"
           class="px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap transition ${
             appState.communitySkinFilter === tag.id
               ? 'bg-white text-black font-medium'
               : 'bg-black/40 text-brand-subtext border border-brand-border/60 hover:text-white'
           }">${tag.label}</button>
       `).join('');
     }
   
     const visibleReviews = appState.communitySkinFilter === 'ALL'
       ? appState.communityReviews
       : appState.communityReviews.filter(r => (r.skinType || '正常肌') === appState.communitySkinFilter);
   
     if (listEl) {
       if (visibleReviews.length === 0) {
         listEl.innerHTML = `<div class="rounded-2xl bg-black/30 border border-brand-border/40 p-5 text-center text-xs text-brand-subtext">目前尚無「${appState.communitySkinFilter}」的社群心得，歡迎成為第一位分享者！</div>`;
         return;
       }
   
       listEl.innerHTML = visibleReviews.map(r => {
         const skinType = r.skinType || '正常肌';
         const isTwin = skinType === mySkin;
         return `
           <div class="rounded-2xl bg-black/40 border ${isTwin ? 'border-[#cda68e]/50' : 'border-brand-border/50'} p-3.5 space-y-2">
             <div class="flex justify-between items-center">
               <div class="flex flex-wrap items-center gap-1.5">
                 <span class="text-xs font-medium text-white">${r.authorAlias}</span>
                 <span class="text-[9px] px-1.5 py-0.5 rounded bg-[#cda68e]/20 text-[#e6c8b7]">Lv.${r.level} · ${r.trustTier}</span>
                 <span class="text-[9px] px-1.5 py-0.5 rounded ${isTwin ? 'bg-[#e6c8b7] text-black font-semibold' : 'bg-white/10 text-white/80'}">
                   ${isTwin ? `🪞 Skin Twin · ${skinType}` : skinType}
                 </span>
               </div>
               <button onclick="reportCommunityReview('${r.id}')" class="text-[10px] text-brand-subtext hover:text-brand-danger shrink-0">檢舉</button>
             </div>
             <div class="text-[11px] text-[#e6c8b7]">品項：${r.productName} · ${'★'.repeat(r.rating)}</div>
             <p class="text-xs text-brand-subtext leading-relaxed">${r.content}</p>
             <div class="text-[10px] text-brand-subtext/60 font-mono">${r.createdAt}</div>
           </div>
         `;
       }).join('');
     }
   }
   
   // ==========================================================================
   // PROFILE PAGE, SHOWCASE & CUSTOMIZATION
   // ==========================================================================
   function renderProfilePage() {
     const lvInfo = calculateLevelFromExp(appState.gamification.exp);
     const title = getLevelTitle(lvInfo.level);
     const trust = getTrustStatus();
     const pct = Math.min(100, Math.round((lvInfo.currentLevelExp / lvInfo.nextLevelExp) * 100));
   
     const card = document.getElementById('profile-showcase-card');
     const cust = appState.gamification.customization;
     if (card) {
       card.className = `rounded-3xl p-5 space-y-4 transition-all ${cust.frame || 'frame-default'} ${cust.bg || 'bg-theme-noir'}`;
     }
   
     document.getElementById('profile-lv-tag').textContent = `Lv.${lvInfo.level} · ${title}`;
     document.getElementById('profile-trust-tag').textContent = trust.label;
     document.getElementById('profile-exp-ratio').textContent = `${lvInfo.currentLevelExp} / ${lvInfo.nextLevelExp} EXP`;
     document.getElementById('profile-exp-bar').style.width = `${pct}%`;
   
     const unlockedCount = Object.keys(appState.gamification.unlockedBadges).length;
     const recordCount = appState.products.filter(p => p.review || p.rating).length + getValidDailyUsageCount();
     document.getElementById('profile-stat-badges').textContent = `${unlockedCount} / ${BADGE_CATALOG.length}`;
     document.getElementById('profile-stat-products').textContent = `${appState.products.length} 件`;
     document.getElementById('profile-stat-records').textContent = `${recordCount} 筆`;
   
     const authBtn = document.getElementById('profile-auth-btn');
     const avatarEl = document.getElementById('profile-avatar');
     const nameEl = document.getElementById('profile-display-name');
     const subEl = document.getElementById('profile-email-sub');
     const verifiedEl = document.getElementById('profile-verified-icon');
   
     if (appState.currentUser) {
       const u = appState.currentUser;
       nameEl.textContent = u.name || '美妝會員';
       subEl.textContent = isGmailVerified() ? 'Gmail 信任認證會員（社群匿名保護中）' : u.email;
       verifiedEl.classList.toggle('hidden', !isGmailVerified());
       avatarEl.innerHTML = u.picture
         ? `<img src="${u.picture}" alt="頭像" class="w-full h-full object-cover">`
         : (u.name || 'MB').substring(0, 2).toUpperCase();
       authBtn.textContent = '登出';
       authBtn.onclick = () => logoutUser();
       authBtn.className = 'px-3 py-1.5 rounded-xl border border-brand-border text-white text-xs font-medium hover:bg-white/10 transition';
     } else {
       nameEl.textContent = '美妝愛好者';
       subEl.textContent = '訪客模式（登入 Gmail 可解鎖社群評論權限）';
       verifiedEl.classList.add('hidden');
       avatarEl.textContent = 'MB';
       authBtn.textContent = '登入 / 註冊';
       authBtn.onclick = () => openModal('modal-login');
       authBtn.className = 'px-3 py-1.5 rounded-xl bg-white text-black text-xs font-semibold hover:bg-brand-accentHover transition';
     }
   
     const featuredContainer = document.getElementById('profile-featured-badges');
     const featuredIds = appState.gamification.featuredBadges || [];
     const slots = [0, 1, 2].map(idx => {
       const bId = featuredIds[idx];
       const badge = BADGE_CATALOG.find(b => b.id === bId);
       if (!badge) {
         return `<div onclick="openShowcaseSelector()" class="cursor-pointer rounded-2xl border border-dashed border-white/15 bg-black/25 p-2.5 text-center text-[10px] text-brand-subtext hover:border-[#cda68e]">+ 展示欄位</div>`;
       }
       const rStyle = RARITY_STYLES[badge.rarity];
       return `
         <div onclick="openShowcaseSelector()" class="cursor-pointer rounded-2xl border border-[#cda68e]/50 bg-black/40 p-2.5 text-center space-y-1 hover:scale-[1.03] transition">
           <div class="w-8 h-8 mx-auto rounded-full bg-gradient-to-br ${rStyle.orb} text-[#1a1312] flex items-center justify-center text-sm">${badge.icon}</div>
           <div class="text-[11px] font-medium text-white truncate">${badge.name}</div>
         </div>`;
     });
     featuredContainer.innerHTML = slots.join('');
   
     document.getElementById('customization-frames').innerHTML = FRAME_OPTIONS.map(f => {
       const unlocked = lvInfo.level >= f.reqLv;
       const active = cust.frame === f.id;
       return `
         <button onclick="selectCustomization('frame', '${f.id}', ${f.reqLv})"
           class="p-2.5 rounded-xl border text-left transition ${
             active ? 'border-[#e6c8b7] bg-[#e6c8b7]/15' : unlocked ? 'border-brand-border bg-black/30 hover:border-white/40' : 'border-white/5 bg-black/20 opacity-45'
           }">
           <div class="text-xs font-medium text-white">${f.name}</div>
           <div class="text-[10px] text-brand-subtext">${unlocked ? (active ? '使用中' : '點擊套用') : f.desc}</div>
         </button>`;
     }).join('');
   
     document.getElementById('customization-bgs').innerHTML = BG_OPTIONS.map(bg => {
       const unlocked = lvInfo.level >= bg.reqLv;
       const active = cust.bg === bg.id;
       return `
         <button onclick="selectCustomization('bg', '${bg.id}', ${bg.reqLv})"
           class="p-2 rounded-xl border text-center transition ${
             active ? 'border-[#e6c8b7] bg-[#e6c8b7]/15' : unlocked ? 'border-brand-border bg-black/30' : 'border-white/5 bg-black/20 opacity-45'
           }">
           <div class="text-[11px] font-medium text-white">${bg.name}</div>
           <div class="text-[9px] text-brand-subtext">${unlocked ? (active ? '套用中' : '可選用') : `Lv.${bg.reqLv}`}</div>
         </button>`;
     }).join('');
   }
   
   function selectCustomization(type, value, reqLv) {
     const lv = calculateLevelFromExp(appState.gamification.exp).level;
     if (lv < reqLv) {
       showToast(`需達到 Lv.${reqLv} 才能解鎖此裝飾`);
       return;
     }
     appState.gamification.customization[type] = value;
     saveData();
     renderProfilePage();
     showToast('已更新個人頁面裝飾');
   }
   
   function openShowcaseSelector() {
     const unlockedIds = Object.keys(appState.gamification.unlockedBadges);
     const pickerEl = document.getElementById('showcase-picker-list');
     if (unlockedIds.length === 0) {
       pickerEl.innerHTML = `<div class="col-span-2 text-xs text-brand-subtext text-center py-4">尚未解鎖任何徽章，快去新增商品或撰寫心得吧！</div>`;
     } else {
       pickerEl.innerHTML = unlockedIds.map(id => {
         const b = BADGE_CATALOG.find(item => item.id === id);
         if (!b) return '';
         const selected = appState.gamification.featuredBadges.includes(id);
         return `
           <button onclick="toggleFeaturedBadge('${id}')"
             class="p-3 rounded-2xl border text-left flex items-center space-x-2.5 transition ${
               selected ? 'border-[#e6c8b7] bg-[#e6c8b7]/15' : 'border-brand-border bg-black/40'
             }">
             <span class="text-lg">${b.icon}</span>
             <div class="min-w-0">
               <div class="text-xs font-medium text-white truncate">${b.name}</div>
               <div class="text-[10px] text-[#cda68e]">${selected ? '✓ 展示中' : '點擊加入'}</div>
             </div>
           </button>`;
       }).join('');
     }
     openModal('modal-showcase-picker');
   }
   
   function toggleFeaturedBadge(badgeId) {
     let list = appState.gamification.featuredBadges || [];
     if (list.includes(badgeId)) {
       list = list.filter(id => id !== badgeId);
     } else {
       if (list.length >= 3) {
         showToast('最多只能同時展示 3 枚精選徽章');
         return;
       }
       list.push(badgeId);
     }
     appState.gamification.featuredBadges = list;
     saveData();
     renderProfilePage();
     openShowcaseSelector();
   }
   
   // ==========================================================================
   // SKIN CHECK
   // ==========================================================================
   let currentSkinImage = '';
   
   function getSavedSkinCheck() {
     try { return JSON.parse(localStorage.getItem('MY_BEAUTY_SKIN_CHECK') || 'null'); }
     catch (e) { return null; }
   }
   
   function saveSkinCheck(result) {
     try {
       localStorage.setItem('MY_BEAUTY_SKIN_CHECK', JSON.stringify({ ...result, checkedAt: new Date().toISOString() }));
     } catch (e) {}
   }
   
   function openSkinCheck() {
     const modal = document.getElementById('modal-skin-check');
     if (!modal) return;
     const saved = getSavedSkinCheck();
     const resultEl = document.getElementById('skin-result');
     if (saved) {
       resultEl.classList.remove('hidden');
       resultEl.innerHTML = renderSkinResult(saved);
     }
     modal.classList.remove('hidden');
   }
   
   function analyzeSkinPhoto() {
     if (!currentSkinImage) return;
     const btn = document.getElementById('btn-skin-analyze');
     const resultEl = document.getElementById('skin-result');
     btn.disabled = true;
     btn.textContent = 'AI 分析中…';
   
     const img = new Image();
     img.onload = () => {
       const canvas = document.createElement('canvas');
       const size = 160;
       canvas.width = size; canvas.height = size;
       const ctx = canvas.getContext('2d', { willReadFrequently: true });
       ctx.drawImage(img, 0, 0, size, size);
       const data = ctx.getImageData(0, 0, size, size).data;
       let lum = 0, sat = 0, red = 0, n = 0;
       for (let i = 0; i < data.length; i += 16) {
         const r = data[i], g = data[i+1], b = data[i+2];
         const max = Math.max(r,g,b), min = Math.min(r,g,b);
         lum += (r+g+b)/3;
         sat += max ? (max-min)/max : 0;
         red += r / Math.max(1,(r+g+b)/3);
         n++;
       }
       lum /= n; sat /= n; red /= n;
   
       let label = '正常', icon = '✨', advice = '整體外觀狀態穩定，可以依照平常妝容搭配。';
       if (lum < 92) { label = '偏乾'; icon = '💧'; advice = '今日可優先考慮較滋潤、妝感較柔和的底妝。'; }
       else if (sat > 0.30 && lum > 125) { label = '偏油'; icon = '🌿'; advice = '今日可優先考慮較清爽控油的底妝。'; }
       else if (red > 1.12) { label = '泛紅敏感'; icon = '🌸'; advice = '今日可優先選擇妝感較自然薄透的底妝。'; }
   
       const result = { label, icon, advice };
       saveSkinCheck(result);
       appState.gamification.stats.skinChecks += 1;
       const todayStr = new Date().toISOString().slice(0, 10);
       grantEXP(5, '完成今日膚況紀錄', `skin_${todayStr}`);
   
       const skinSelectEl = document.getElementById('community-skin-tag-select');
       if (skinSelectEl) skinSelectEl.value = getUserDetectedSkinTag();
   
       resultEl.classList.remove('hidden');
       resultEl.innerHTML = renderSkinResult(result);
       btn.disabled = false;
       btn.textContent = '重新分析';
   
       renderDashboard();
       renderCommunitySection();
       saveData();
     };
     img.src = currentSkinImage;
   }
   
   function renderSkinResult(result) {
     return `
       <div class="bg-brand-card border border-brand-border/60 rounded-2xl p-4">
         <div class="text-[10px] text-brand-subtext">今日膚況（已同步至 Skin Twin 標籤）</div>
         <div class="text-xl text-white mt-1">${result.icon} ${result.label}</div>
         <p class="text-xs text-brand-subtext leading-relaxed mt-2">${result.advice}</p>
       </div>`;
   }
   
   /* ==========================================================================
      PRODUCT DETAIL & ACTIONS (過期商品禁止開封與今日打卡)
      ========================================================================== */
   function openProductDetail(id) {
     const p = appState.products.find(item => item.id === id);
     if (!p) return;
   
     appState.selectedProductId = id;
     const expInfo = getEffectiveExpiryInfo(p);
     const cpuInfo = getCostPerUseInfo(p);
     const isExpired = isProductExpired(p);
     const isFinished = p.status === 'finished';
   
     document.getElementById('detail-brand').textContent = p.brand;
     document.getElementById('detail-name').textContent = p.name;
   
     document.getElementById('detail-use-count-badge').textContent = `已使用 ${cpuInfo.useCount} 次`;
     document.getElementById('detail-price-text').textContent = cpuInfo.hasPrice ? `NT$ ${cpuInfo.price.toLocaleString()}` : '未設定價格';
     document.getElementById('detail-cpu-text').textContent = cpuInfo.hasPrice
       ? (cpuInfo.useCount > 0 ? `NT$ ${cpuInfo.costPerUse} / 次` : `NT$ ${cpuInfo.price.toLocaleString()} (尚未使用)`)
       : '請在「修改商品」填入價格';
     document.getElementById('detail-cpu-hint').textContent = isExpired
       ? '⚠ 商品已過期，不可執行開封，今日打卡亦不適用。'
       : (cpuInfo.hasPrice
         ? (cpuInfo.useCount > 0
             ? `再多使用 1 次，單次花費將降至 NT$ ${(Math.round((cpuInfo.price / (cpuInfo.useCount + 1)) * 10) / 10)} / 次！`
             : '立即點擊下方打卡使用紀錄，開始計算你的高 CP 值回本進度！')
         : '填入購入價格後，系統會自動依打卡次數計算每次使用花費。');
   
     document.getElementById('detail-pao-badge').textContent = expInfo.paoMonths > 0 ? `PAO ${expInfo.paoMonths}M` : '未設 PAO';
     document.getElementById('detail-unopened-expiry').textContent = expInfo.unopenedExpiry || '未設定';
     document.getElementById('detail-effective-expiry').textContent = expInfo.isPaoActive
       ? `開封 ${expInfo.openedDate} → ${expInfo.effectiveDate}`
       : `尚未開封 (${expInfo.effectiveDate})`;
   
     const customDateInput = document.getElementById('detail-custom-opened-date');
     if (customDateInput) {
       customDateInput.value = expInfo.openedDate || '';
       customDateInput.disabled = isExpired;
       customDateInput.classList.toggle('opacity-50', isExpired);
       customDateInput.classList.toggle('cursor-not-allowed', isExpired);
     }
   
     const openTodayBtn = document.getElementById('btn-mark-opened-today');
     if (openTodayBtn) {
       if (isExpired) {
         openTodayBtn.disabled = true;
         openTodayBtn.textContent = '⚠ 商品已過期，無法執行開封操作';
         openTodayBtn.className = 'w-full py-2.5 rounded-xl bg-brand-card border border-brand-danger/40 text-brand-danger/80 text-xs font-medium cursor-not-allowed opacity-75';
       } else {
         openTodayBtn.disabled = false;
         openTodayBtn.textContent = expInfo.isPaoActive
           ? '↻ 更新為今日重新開封'
           : '✦ 點選今日開封 (啟動 PAO 倒數)';
         openTodayBtn.className = 'w-full py-2.5 rounded-xl bg-gradient-to-r from-[#e6c8b7] to-[#cda68e] text-[#1a1312] text-xs font-semibold hover:brightness-105 transition';
       }
     }
   
     document.getElementById('detail-status').textContent = isExpired ? '已過期・已封存' : (p.status === 'using' ? '使用中' : '已完用・已封存');
     document.getElementById('detail-collections').textContent = (p.collections && p.collections.length) ? p.collections.join(', ') : '無';
     document.getElementById('detail-notes').textContent = p.notes || '無備註';
   
     const imgEl = document.getElementById('detail-img');
     const imgContainer = document.getElementById('detail-img-container');
     if (p.photo) {
       imgEl.src = p.photo;
       imgContainer.classList.remove('hidden');
     } else {
       imgContainer.classList.add('hidden');
     }
   
     const logUsageBtn = document.getElementById('btn-log-usage');
     if (logUsageBtn) {
       if (isExpired) {
         logUsageBtn.disabled = true;
         logUsageBtn.textContent = '⚠ 商品已過期，每日打卡不適用';
         logUsageBtn.className = 'w-full py-3 rounded-xl bg-brand-card border border-brand-danger/40 text-brand-danger/80 text-xs font-medium cursor-not-allowed opacity-75';
       } else if (isFinished) {
         logUsageBtn.disabled = true;
         logUsageBtn.textContent = '♡ 商品已完用封存，無法打卡使用';
         logUsageBtn.className = 'w-full py-3 rounded-xl bg-brand-card border border-brand-border text-brand-subtext text-xs font-medium cursor-not-allowed opacity-75';
       } else {
         logUsageBtn.disabled = false;
         logUsageBtn.textContent = '✦ 打卡今日使用紀錄 (+5 EXP · 降低單次成本)';
         logUsageBtn.className = 'w-full py-3 rounded-xl bg-gradient-to-r from-[#e6c8b7] to-[#cda68e] text-[#1a1312] text-xs font-semibold hover:brightness-105 transition';
       }
     }
   
     const finishBtn = document.getElementById('btn-toggle-finish');
     finishBtn.textContent = isExpired ? '商品已過期' : (p.status === 'using' ? '標示為完用' : '恢復為使用中');
     finishBtn.disabled = isExpired;
     openModal('modal-detail');
   }
   
   let editedProductPhoto = null;
   
   function openEditProductModal() {
     const p = appState.products.find(item => item.id === appState.selectedProductId);
     if (!p) return;
     document.getElementById('edit-brand').value = p.brand || '';
     document.getElementById('edit-name').value = p.name || '';
     document.getElementById('edit-expiry').value = p.expiry || '';
     document.getElementById('edit-pao').value = String(p.paoMonths || 0);
     document.getElementById('edit-price').value = p.price || '';
     document.getElementById('edit-use-count').value = p.useCount || 0;
     document.getElementById('edit-category').value = p.category || '粉底液';
     document.getElementById('edit-tone').value = p.tone || '暖色調';
     document.getElementById('edit-zone').value = p.zone || 'A區';
     document.getElementById('edit-notes').value = p.notes || '';
     const preview = document.getElementById('edit-photo-preview');
     if (p.photo) { preview.src = p.photo; preview.classList.remove('hidden'); }
     else { preview.removeAttribute('src'); preview.classList.add('hidden'); }
     document.getElementById('edit-photo').value = '';
     editedProductPhoto = null;
     closeModal('modal-detail');
     openModal('modal-edit-product');
   }
   
   /* ==========================================================================
      EVENT LISTENERS & BINDINGS
      ========================================================================== */
   document.addEventListener('DOMContentLoaded', async () => {
     await loadData();
     evaluateAllBadges();
     renderAll();
     setTimeout(() => startOnboarding(false), 600);
   
     const addCatSelect = document.getElementById('input-category');
     const addToneSelect = document.getElementById('input-tone');
     if (addCatSelect) addCatSelect.addEventListener('change', evaluateDupeAndOverlapAlert);
     if (addToneSelect) addToneSelect.addEventListener('change', evaluateDupeAndOverlapAlert);
   
     const btnLogUsage = document.getElementById('btn-log-usage');
     if (btnLogUsage) {
       btnLogUsage.addEventListener('click', () => {
         if (!appState.selectedProductId) return;
         const p = appState.products.find(item => item.id === appState.selectedProductId);
         if (!p) return;
   
         if (isProductExpired(p)) {
           showToast('⚠ 商品已過期，每日打卡不適用');
           return;
         }
         if (p.status === 'finished') {
           showToast('商品已完用封存，無法打卡使用');
           return;
         }
   
         const todayStr = new Date().toISOString().slice(0, 10);
         const granted = grantEXP(5, `每日打卡：${p.name}`, `use_${p.id}_${todayStr}`);
         if (granted) {
           p.useCount = (Number(p.useCount) || 0) + 1;
           appState.gamification.stats.usageLogs = getValidDailyUsageCount();
           evaluateAllBadges();
           saveData();
           renderAll();
           openProductDetail(p.id);
           const cpuInfo = getCostPerUseInfo(p);
           if (cpuInfo.hasPrice) {
             showToast(`已打卡第 ${p.useCount} 次使用！目前單次成本降至 ${cpuInfo.displayText}`);
           }
         } else {
           showToast('今日已打過此商品的使用紀錄囉（防重複刷取機制）');
         }
       });
     }
   
     const btnLogin = document.getElementById('btn-submit-login');
     if (btnLogin) {
       btnLogin.addEventListener('click', async () => {
         const email = document.getElementById('login-email').value.trim();
         const password = document.getElementById('login-password').value;
         if (!email || !password) return showToast('請輸入 Email 與密碼');
         if (await loginUser(email, password)) {
           document.getElementById('login-email').value = '';
           document.getElementById('login-password').value = '';
           closeModal('modal-login');
         }
       });
     }
   
     const btnRegister = document.getElementById('btn-submit-register');
     if (btnRegister) {
       btnRegister.addEventListener('click', () => {
         const name = document.getElementById('reg-name').value.trim();
         const email = document.getElementById('reg-email').value.trim();
         const password = document.getElementById('reg-password').value;
         if (!name || !email || !password) return showToast('請填寫完整註冊資訊');
         if (registerUser(email, password, name)) {
           document.getElementById('reg-name').value = '';
           document.getElementById('reg-email').value = '';
           document.getElementById('reg-password').value = '';
           closeModal('modal-register');
           openModal('modal-login');
         }
       });
     }
   
     document.getElementById('btn-edit-product').addEventListener('click', openEditProductModal);
   
     document.getElementById('edit-photo').addEventListener('change', (e) => {
       const file = e.target.files && e.target.files[0];
       if (!file || !file.type.startsWith('image/')) return;
       const reader = new FileReader();
       reader.onload = (evt) => {
         editedProductPhoto = evt.target.result;
         const preview = document.getElementById('edit-photo-preview');
         preview.src = editedProductPhoto;
         preview.classList.remove('hidden');
       };
       reader.readAsDataURL(file);
     });
   
     document.getElementById('form-edit-product').addEventListener('submit', (e) => {
       e.preventDefault();
       const p = appState.products.find(item => item.id === appState.selectedProductId);
       if (!p) return;
       const expiryVal = document.getElementById('edit-expiry').value.trim();
       if (!isValidDateString(expiryVal)) {
         return showToast('請輸入正確的日期格式（例如 2027-06-15）或點選右側日曆');
       }
       p.brand = document.getElementById('edit-brand').value.trim();
       p.name = document.getElementById('edit-name').value.trim();
       p.expiry = expiryVal;
       p.paoMonths = parseInt(document.getElementById('edit-pao').value, 10) || 0;
       p.price = Math.max(0, Number(document.getElementById('edit-price').value) || 0);
       p.useCount = Math.max(0, parseInt(document.getElementById('edit-use-count').value, 10) || 0);
       p.category = document.getElementById('edit-category').value;
       p.tone = document.getElementById('edit-tone').value;
       p.zone = document.getElementById('edit-zone').value;
       p.notes = document.getElementById('edit-notes').value.trim();
       if (editedProductPhoto) p.photo = editedProductPhoto;
       appState.gamification.stats.usageLogs = getValidDailyUsageCount();
       saveData();
       renderAll();
       closeModal('modal-edit-product');
       openProductDetail(p.id);
       showToast('商品資料已更新');
     });
   
     document.getElementById('quick-add-btn').addEventListener('click', () => switchTab('add'));
     document.getElementById('product-search').addEventListener('input', () => renderProductsList());
   
     const photoInput = document.getElementById('input-photo');
     const photoPreview = document.getElementById('photo-preview');
     const photoPlaceholder = document.getElementById('photo-placeholder');
     let currentBase64Image = '';
   
     photoInput.addEventListener('change', (e) => {
       const file = e.target.files[0];
       if (!file || !file.type.startsWith('image/')) return;
       const reader = new FileReader();
       reader.onload = function(evt) {
         const img = new Image();
         img.onload = function() {
           const canvas = document.createElement('canvas');
           const MAX_WIDTH = 420;
           const scaleSize = Math.min(1, MAX_WIDTH / img.width);
           canvas.width = Math.round(img.width * scaleSize);
           canvas.height = Math.round(img.height * scaleSize);
           canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
           currentBase64Image = canvas.toDataURL('image/jpeg', 0.55);
           photoPreview.src = currentBase64Image;
           photoPreview.classList.remove('hidden');
           photoPlaceholder.classList.add('hidden');
         };
         img.src = evt.target.result;
       };
       reader.readAsDataURL(file);
     });
   
     document.getElementById('add-product-form').addEventListener('submit', (e) => {
       e.preventDefault();
       const brand = document.getElementById('input-brand').value.trim();
       const name = document.getElementById('input-name').value.trim();
       const expiry = document.getElementById('input-expiry').value.trim();
       const paoMonths = parseInt(document.getElementById('input-pao').value, 10) || 0;
       const price = Math.max(0, Number(document.getElementById('input-price').value) || 0);
       const openedNow = document.getElementById('input-opened-now').checked;
       const category = document.getElementById('input-category').value;
       const tone = document.getElementById('input-tone').value;
       const zone = document.getElementById('input-zone').value;
       const notes = document.getElementById('input-notes').value.trim();
   
       if (!brand || !name || !expiry) return showToast('請填寫所有必填欄位');
       if (!isValidDateString(expiry)) return showToast('請輸入正確的日期格式（例如 2027-06-15）或點選右側日曆');
   
       const alreadyExpired = getDaysToExpiry(expiry) < 0;
       const effectiveOpenedDate = (!alreadyExpired && openedNow) ? new Date().toISOString().slice(0, 10) : '';
   
       const newProduct = {
         id: 'p_' + Date.now(),
         brand,
         name,
         expiry,
         paoMonths,
         openedDate: effectiveOpenedDate,
         price,
         useCount: 0,
         category,
         tone,
         zone,
         status: 'using',
         collections: ['全部'],
         notes,
         rating: 0,
         review: '',
         photo: currentBase64Image,
         createdAt: new Date().toISOString()
       };
   
       appState.products.unshift(newProduct);
       e.target.reset();
       currentBase64Image = '';
       photoPreview.classList.add('hidden');
       photoPlaceholder.classList.remove('hidden');
   
       if (alreadyExpired && openedNow) {
         showToast('⚠ 商品效期已過期，已自動略過「今日已開封」設定');
       }
   
       grantEXP(10, `新增化妝品：${name}`, `add_${newProduct.id}`);
       switchTab('products');
     });
   
     document.getElementById('btn-toggle-finish').addEventListener('click', () => {
       if (!appState.selectedProductId) return;
       const p = appState.products.find(item => item.id === appState.selectedProductId);
       if (p) {
         if (isProductExpired(p)) return showToast('商品已過期，無法恢復為使用中');
         p.status = p.status === 'using' ? 'finished' : 'using';
         evaluateAllBadges();
         saveData();
         renderAll();
         closeModal('modal-detail');
         const cpuInfo = getCostPerUseInfo(p);
         if (p.status === 'finished' && cpuInfo.hasPrice && cpuInfo.useCount > 0) {
           showToast(`♻ 空瓶達成！此商品最終單次使用成本為 ${cpuInfo.displayText}`);
         } else {
           showToast(`已標示為 ${p.status === 'using' ? '使用中' : '已完用'}`);
         }
       }
     });
   
     document.getElementById('btn-delete-product').addEventListener('click', () => {
       if (!appState.selectedProductId) return;
       appState.products = appState.products.filter(item => item.id !== appState.selectedProductId);
       saveData();
       renderAll();
       closeModal('modal-detail');
       showToast('商品已刪除');
     });
   
     document.getElementById('btn-open-review').addEventListener('click', () => {
       closeModal('modal-detail');
       openReviewModal(appState.selectedProductId);
     });
   
     document.querySelectorAll('.star-btn').forEach(btn => {
       btn.addEventListener('click', () => {
         const ratingVal = parseInt(btn.getAttribute('data-star'));
         appState.tempRating = ratingVal;
         updateStarUI(ratingVal);
       });
     });
   
     document.getElementById('btn-save-review').addEventListener('click', () => {
       if (!appState.selectedProductId) return;
       const p = appState.products.find(item => item.id === appState.selectedProductId);
       if (p) {
         const reviewText = document.getElementById('input-review-text').value.trim();
         p.rating = appState.tempRating;
         p.review = reviewText;
         closeModal('modal-review');
         if (reviewText) {
           const granted = grantEXP(20, `完成產品心得：${p.name}`, `review_${p.id}`);
           if (!granted) {
             saveData();
             renderAll();
             showToast('已更新心得與評分');
           }
         } else {
           saveData();
           renderAll();
           showToast('已更新評分');
         }
       }
     });
   
     document.getElementById('manage-collections-btn').addEventListener('click', () => {
       renderCollectionsManager();
       openModal('modal-collections');
     });
   
     document.getElementById('btn-add-collection').addEventListener('click', () => {
       const input = document.getElementById('input-new-collection');
       const val = input.value.trim();
       if (val && !appState.collections.includes(val)) {
         appState.collections.push(val);
         input.value = '';
         evaluateAllBadges();
         saveData();
         renderCollectionsManager();
         renderRecordsAndCollections();
         renderAll();
         showToast('已新增分類');
       }
     });
   
     const skinInput = document.getElementById('skin-photo-input');
     const skinPreview = document.getElementById('skin-photo-preview');
     const skinPlaceholder = document.getElementById('skin-photo-placeholder');
     const skinBtn = document.getElementById('btn-skin-analyze');
     if (skinInput) {
       skinInput.addEventListener('change', (e) => {
         const file = e.target.files && e.target.files[0];
         if (!file || !file.type.startsWith('image/')) return;
         const reader = new FileReader();
         reader.onload = (ev) => {
           currentSkinImage = ev.target.result;
           skinPreview.src = currentSkinImage;
           skinPreview.classList.remove('hidden');
           skinPlaceholder.classList.add('hidden');
           skinBtn.disabled = false;
         };
         reader.readAsDataURL(file);
       });
     }
     if (skinBtn) skinBtn.addEventListener('click', analyzeSkinPhoto);
   });
   
   function updateStarUI(ratingVal) {
     document.querySelectorAll('.star-btn').forEach(btn => {
       const val = parseInt(btn.getAttribute('data-star'));
       btn.classList.toggle('text-white', val <= ratingVal);
       btn.classList.toggle('text-brand-border', val > ratingVal);
     });
   }
   
   function openReviewModal(productId) {
     appState.selectedProductId = productId;
     const p = appState.products.find(item => item.id === productId);
     if (!p) return;
     const currentRating = p.rating || 5;
     appState.tempRating = currentRating;
     updateStarUI(currentRating);
     document.getElementById('input-review-text').value = p.review || '';
     openModal('modal-review');
   }
   
   function renderCollectionsManager() {
     const container = document.getElementById('collections-manage-list');
     if (!container) return;
     container.innerHTML = appState.collections.filter(c => c !== '全部').map(col => `
       <div class="flex items-center justify-between p-3 rounded-xl bg-brand-card border border-brand-border/60">
         <span class="text-sm text-white font-medium">${col}</span>
         <button onclick="deleteCollection('${col}')" class="text-xs text-brand-danger hover:underline">刪除</button>
       </div>
     `).join('');
   }
   
   function deleteCollection(colName) {
     appState.collections = appState.collections.filter(c => c !== colName);
     if (appState.selectedCollection === colName) appState.selectedCollection = '全部';
     saveData();
     renderCollectionsManager();
     renderRecordsAndCollections();
     showToast('已移除分類');
   }
   
   function exportData() {
     const dataBlob = new Blob([JSON.stringify({
       products: appState.products,
       collections: appState.collections,
       gamification: appState.gamification,
       communityReviews: appState.communityReviews
     }, null, 2)], { type: 'application/json;charset=utf-8' });
     const dataUrl = URL.createObjectURL(dataBlob);
     const a = document.createElement('a');
     a.href = dataUrl;
     a.download = `NOVERDUE_V2_1_BACKUP_${new Date().toISOString().slice(0,10)}.json`;
     document.body.appendChild(a);
     a.click();
     a.remove();
     setTimeout(() => URL.revokeObjectURL(dataUrl), 1000);
     showToast('V2.1 完整備份檔已匯出');
   }
   
   function resetSystemData() {
     if (confirm('確定要清空所有化妝品、PAO 紀錄、等級與徽章資料嗎？此動作無法復原。')) {
       localStorage.removeItem(STORAGE_KEY);
       if (appState.currentUser && appState.currentUser.email) {
         localStorage.removeItem(`MY_BEAUTY_DATA_${appState.currentUser.email}`);
       }
       location.reload();
     }
   }
   
   /* ==========================================================================
      LUXURY ONBOARDING SPOTLIGHT TOUR
      ========================================================================== */
   const ONBOARDING_KEY = 'MY_BEAUTY_ONBOARDING_DONE_V2_1';
   
   const onboardingSteps = [
     {
       tab: 'dashboard',
       targetId: null,
       eyebrow: 'NOVERDUE V2.1 · SMART BEAUTY',
       title: '歡迎來到全新美妝成就殿堂',
       desc: '結合 PAO 開封雙軌倒數、單次使用成本統計與 Skin Twin 同膚質匿名社群，讓美妝管理更聰明。'
     },
     {
       tab: 'dashboard',
       targetId: 'dash-lv-pill',
       closestSelector: '.rounded-3xl',
       eyebrow: '01 · LEVEL & EXP',
       title: 'Lv.1～Lv.50 專屬美妝頭銜',
       desc: '每一次新增收藏、打卡使用與撰寫心得，都會累積 EXP 經驗值並解鎖 20 枚精品徽章。'
     },
     {
       tab: 'add',
       targetId: 'input-pao',
       closestSelector: '.grid.grid-cols-2',
       eyebrow: '02 · PAO & COST PER USE',
       title: 'PAO 開封倒數與單次使用成本',
       desc: '輸入購入價格與過期日（支援直接打字或點選日曆），每次使用打卡都會自動計算單次花費！'
     },
     {
       tab: 'recommend',
       targetId: 'btn-skin-twin-match',
       closestSelector: '.rounded-3xl',
       eyebrow: '03 · SKIN TWIN COMMUNITY',
       title: 'Skin Twin 同膚質匿名匹配',
       desc: '一鍵篩選出與你今日膚況檢測相同的認證會員真實心得，全程匿名絕不公開個資。'
     },
     {
       tab: 'profile',
       targetId: 'profile-showcase-card',
       eyebrow: '04 · SHOWCASE & DECORATIONS',
       title: '打造你的高訂個人展示櫃',
       desc: '自選最多 3 枚精選徽章展示，並隨等級解鎖星耀銀、香檳玫瑰金與黑金尊爵邊框！'
     }
   ];
   
   let currentOnboardingIdx = 0;
   
   function startOnboarding(force = false) {
     if (!force && localStorage.getItem(ONBOARDING_KEY)) return;
     currentOnboardingIdx = 0;
     const overlay = document.getElementById('onboarding-overlay');
     if (!overlay) return;
     overlay.classList.remove('hidden');
     requestAnimationFrame(() => {
       overlay.classList.remove('opacity-0');
       overlay.classList.add('opacity-100');
     });
     renderOnboardingStep();
   }
   
   function endOnboarding() {
     localStorage.setItem(ONBOARDING_KEY, 'true');
     const overlay = document.getElementById('onboarding-overlay');
     if (!overlay) return;
     overlay.classList.remove('opacity-100');
     overlay.classList.add('opacity-0');
     setTimeout(() => {
       overlay.classList.add('hidden');
       switchTab('dashboard');
     }, 400);
   }
   
   function nextOnboardingStep() {
     if (currentOnboardingIdx < onboardingSteps.length - 1) {
       currentOnboardingIdx++;
       renderOnboardingStep();
     } else {
       endOnboarding();
       showToast('✦ 導覽完成，開始你的 NOVERDUE V2.1 旅程！');
     }
   }
   
   function prevOnboardingStep() {
     if (currentOnboardingIdx > 0) {
       currentOnboardingIdx--;
       renderOnboardingStep();
     }
   }
   
   function renderOnboardingStep() {
     const step = onboardingSteps[currentOnboardingIdx];
     if (!step) return;
     if (appState.activeTab !== step.tab) switchTab(step.tab);
   
     document.getElementById('onboarding-eyebrow').textContent = step.eyebrow;
     document.getElementById('onboarding-title').textContent = step.title;
     document.getElementById('onboarding-desc').textContent = step.desc;
   
     document.getElementById('onboarding-dots').innerHTML = onboardingSteps.map((_, idx) => `
       <span class="h-1.5 rounded-full transition-all duration-300 ${
         idx === currentOnboardingIdx ? 'w-5 bg-[#e6c8b7]' : 'w-1.5 bg-white/20'
       }"></span>
     `).join('');
   
     document.getElementById('onboarding-prev').classList.toggle('hidden', currentOnboardingIdx === 0);
     document.getElementById('onboarding-next').textContent = currentOnboardingIdx === 0
       ? '開始導覽'
       : currentOnboardingIdx === onboardingSteps.length - 1 ? '完成體驗' : '下一步';
   
     setTimeout(() => positionSpotlightAndCard(step), 80);
   }
   
   function positionSpotlightAndCard(step) {
     const spotlight = document.getElementById('onboarding-spotlight');
     const card = document.getElementById('onboarding-card');
     if (!spotlight || !card) return;
   
     let targetEl = step.targetId ? document.getElementById(step.targetId) : null;
     if (targetEl && step.closestSelector) targetEl = targetEl.closest(step.closestSelector) || targetEl;
   
     if (!targetEl) {
       spotlight.style.opacity = '0';
       card.style.top = '50%';
       card.style.bottom = 'auto';
       card.style.transform = 'translate(-50%, -50%)';
       return;
     }
   
     targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
     const rect = targetEl.getBoundingClientRect();
     const pad = 8;
   
     spotlight.style.opacity = '1';
     spotlight.style.top = `${rect.top - pad}px`;
     spotlight.style.left = `${rect.left - pad}px`;
     spotlight.style.width = `${rect.width + pad * 2}px`;
     spotlight.style.height = `${rect.height + pad * 2}px`;
   
     const viewportHeight = window.innerHeight;
     const spaceBelow = viewportHeight - rect.bottom;
     card.style.transform = 'translateX(-50%)';
     if (spaceBelow > 240) {
       card.style.top = `${rect.bottom + 18}px`;
       card.style.bottom = 'auto';
     } else {
       card.style.top = 'auto';
       card.style.bottom = `${viewportHeight - rect.top + 18}px`;
     }
   }
   
   window.addEventListener('resize', () => {
     const overlay = document.getElementById('onboarding-overlay');
     if (overlay && !overlay.classList.contains('hidden')) {
       positionSpotlightAndCard(onboardingSteps[currentOnboardingIdx]);
     }
   });