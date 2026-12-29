(() => {
  'use strict';

  const STORAGE_KEY = 'atelier_desk_commissions_v1';

  const STAGES = ['sketch', 'lineart', 'coloring', 'delivered'];
  const SOURCES = ['VGen', '推特', '小红书', '其他'];

  const I18N = {
    zh: {
      pageTitle: '画笺 · 自由插画师委托进度台',
      brandTitle: '画笺',
      currencyLabel: '币种切换',
      languageLabel: '语言切换',
      calcButton: '试价计算器',
      backupButton: '备份与设置',
      addCommission: '新增委托',
      todayFocus: '今日聚焦',
      monthlyIncome: '本月实收',
      monthlyHours: '累计工时',
      monthlyRate: '平均实得时薪',
      allCommissions: '委托清单',
      clearSample: '清空示例数据',
      emptyTitle: '画桌上还没有委托',
      emptyDesc: '点右上角「新增委托」，15 秒记下一笔新画稿。',
      localOnlyNote: '所有记录仅保存在当前浏览器本地，建议定期导出 JSON 备份。',
      footerTarget: (rm, usd) => `目标时薪基准：RM ${rm}/h · USD ${usd}/h`,
      modalAddTitle: '新增委托',
      modalEditTitle: '编辑委托',
      labelClient: '客户昵称',
      placeholderClient: '例如 Mochi_09',
      errorClient: '请填写客户昵称。',
      labelDeadline: '截止日期',
      errorDeadline: '请选择截止日期。',
      labelPrice: '报价金额',
      errorPrice: '请输入大于 0 的报价金额。',
      labelSource: '来源渠道',
      sourceTwitter: '推特',
      sourceXhs: '小红书',
      sourceOther: '其他',
      labelNote: '一句话需求备注',
      placeholderNote: '半身插画、暖色调背景、需透明底 PNG',
      optionalTag: '选填',
      labelEstHours: '预计工时 (小时)',
      labelFee: '平台抽成 (%)',
      cancel: '取消',
      saveCommission: '保存委托',
      calcTitle: '试价计算器',
      calcSubtitle: '算清耗时与抽成，不接亏本单',
      calcResultLabel: '建议最低报价',
      calcTotalHours: '含缓冲总工时',
      calcNetIncome: '扣除抽成后实收',
      calcPlatformCut: '平台抽成预扣',
      calcTargetRate: '目标时薪',
      calcEstHours: '预估绘制小时数 (h)',
      calcFeePercent: '平台费用 (%)',
      calcBufferPercent: '修改缓冲时间 (%)',
      calcUseQuote: '用此报价新建委托',
      backupTitle: '备份与时薪基准',
      targetRateHeading: '目标时薪提醒线',
      targetRateDesc: '当某笔委托的实际时薪低于此值时，将以温和提示色提醒。',
      targetRateRm: 'RM 目标时薪',
      targetRateUsd: 'USD 目标时薪',
      fxRateLabel: '统计换算汇率 (1 USD = ? RM)',
      jsonBackupHeading: '本地数据备份',
      jsonBackupDesc: '换设备或清理浏览器缓存前，可一键导出 JSON 备份文件。',
      exportJson: '导出 JSON 备份',
      importJson: '导入 JSON 恢复',
      logTimeTitle: '记录工时',
      customMinutesLabel: '或直接输入本次绘制分钟数',
      addMinutesBtn: '加上工时',
      customMinutesHint: '输入负数（如 -30）可扣减误记工时',
      stages: {
        sketch: '草稿',
        lineart: '线稿',
        coloring: '上色',
        delivered: '交付'
      },
      sources: {
        VGen: 'VGen',
        '推特': '推特',
        '小红书': '小红书',
        '其他': '其他'
      },
      dueToday: '今天截止',
      dueTomorrow: '明天截止',
      dueInDays: (n) => `还有 ${n} 天`,
      overdueDays: (n) => `已逾期 ${n} 天`,
      dueLabel: (dateStr) => `截止 ${dateStr}`,
      deliveredTag: '已交付',
      waitingBadge: '等客户回复',
      waitingSwitch: '等客户回复',
      waitingBarTitle: (n) => `正在等待客户回复 (${n})：`,
      waitingBarEmpty: '目前没有等待客户回复的委托。',
      focusEmpty: '今天没有紧急待画的委托，泡杯咖啡歇一会吧。',
      ledgerSummary: (active, done) => `${active} 笔进行中 · ${done} 笔已交付`,
      deliveredDivider: (n) => `已交付 (${n})`,
      netNote: (amt, fee) => `实收 ${amt} (抽成 ${fee}%)`,
      loggedHours: (h) => `已画 ${h}h`,
      estSuffix: (h) => `/ 预计 ${h}h`,
      actualRate: (rateStr) => `实得 ${rateStr}/h`,
      actualRateLow: (rateStr) => `实得 ${rateStr}/h · 低于目标`,
      noHoursYet: '尚未记工时',
      logTimeBtn: '记录工时',
      editAria: '编辑委托',
      deleteAria: '删除委托',
      closeAria: '关闭',
      confirmDelete: (name) => `确定要删除「${name}」这笔委托吗？`,
      toastAdded: '已记下一笔新委托',
      toastUpdated: '委托信息已更新',
      toastDeleted: '已删除该笔委托',
      toastClearedSample: '已清空示例数据',
      toastTimeLogged: (deltaStr) => `已记录 ${deltaStr}`,
      toastExported: '已导出 JSON 备份文件',
      toastImported: (n) => `已成功导入 ${n} 笔委托数据`,
      toastImportError: '导入失败：请选择有效的画笺 JSON 备份文件',
      toastStageChanged: (stageName) => `进度已切换为「${stageName}」`,
      sampleNotes: {
        s1: '半身立绘，窗边暖光氛围，需要透明底 PNG',
        s2: '双人 Q 版头像，带咖啡杯小道具',
        s3: 'Live2D 表情差分草图，已发两版构图等确认'
      }
    },
    en: {
      pageTitle: 'Atelier Desk · Minimal Commission Tracker',
      brandTitle: 'Atelier Desk',
      currencyLabel: 'Currency',
      languageLabel: 'Language',
      calcButton: 'Quote Calc',
      backupButton: 'Backup & Rates',
      addCommission: 'New Commission',
      todayFocus: "Today's Focus",
      monthlyIncome: 'Monthly Net',
      monthlyHours: 'Hours Logged',
      monthlyRate: 'Avg Hourly',
      allCommissions: 'Commissions',
      clearSample: 'Clear sample data',
      emptyTitle: 'Your desk is clear',
      emptyDesc: 'Click "New Commission" above to log a piece in 15 seconds.',
      localOnlyNote: 'Saved locally in this browser only. Export a JSON backup occasionally.',
      footerTarget: (rm, usd) => `Target hourly floor: RM ${rm}/h · USD ${usd}/h`,
      modalAddTitle: 'New Commission',
      modalEditTitle: 'Edit Commission',
      labelClient: 'Client handle',
      placeholderClient: 'e.g. Mochi_09',
      errorClient: 'Please enter a client handle.',
      labelDeadline: 'Deadline',
      errorDeadline: 'Please choose a deadline.',
      labelPrice: 'Quote amount',
      errorPrice: 'Enter a quote amount greater than 0.',
      labelSource: 'Source',
      sourceTwitter: 'X / Twitter',
      sourceXhs: 'RedNote',
      sourceOther: 'Other',
      labelNote: 'One-line brief note',
      placeholderNote: 'Half-body, warm afternoon light, transparent PNG',
      optionalTag: 'Optional',
      labelEstHours: 'Estimated hours',
      labelFee: 'Platform fee (%)',
      cancel: 'Cancel',
      saveCommission: 'Save Commission',
      calcTitle: 'Quote Calculator',
      calcSubtitle: 'Price your hours, buffer, and fees before saying yes',
      calcResultLabel: 'Suggested Minimum Quote',
      calcTotalHours: 'Total buffered hours',
      calcNetIncome: 'Net after platform fee',
      calcPlatformCut: 'Platform fee withheld',
      calcTargetRate: 'Target hourly rate',
      calcEstHours: 'Estimated drawing hours',
      calcFeePercent: 'Platform fee (%)',
      calcBufferPercent: 'Revision buffer (%)',
      calcUseQuote: 'Use Quote for New Commission',
      backupTitle: 'Backup & Hourly Targets',
      targetRateHeading: 'Target hourly floor',
      targetRateDesc: 'Commissions below this actual hourly rate show a gentle reminder tone.',
      targetRateRm: 'RM target / hour',
      targetRateUsd: 'USD target / hour',
      fxRateLabel: 'Summary exchange rate (1 USD = ? RM)',
      jsonBackupHeading: 'Local JSON backup',
      jsonBackupDesc: 'Export your commissions before clearing browser data or switching devices.',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      logTimeTitle: 'Log Drawing Time',
      customMinutesLabel: 'Or enter minutes worked',
      addMinutesBtn: 'Add Time',
      customMinutesHint: 'Use a negative number (like -30) to subtract a mistake',
      stages: {
        sketch: 'Sketch',
        lineart: 'Lineart',
        coloring: 'Coloring',
        delivered: 'Delivered'
      },
      sources: {
        VGen: 'VGen',
        '推特': 'X / Twitter',
        '小红书': 'RedNote',
        '其他': 'Other'
      },
      dueToday: 'Due today',
      dueTomorrow: 'Due tomorrow',
      dueInDays: (n) => `In ${n} days`,
      overdueDays: (n) => `${n}d overdue`,
      dueLabel: (dateStr) => `Due ${dateStr}`,
      deliveredTag: 'Delivered',
      waitingBadge: 'Waiting on client',
      waitingSwitch: 'Waiting for reply',
      waitingBarTitle: (n) => `Waiting for client reply (${n}):`,
      waitingBarEmpty: 'No commissions waiting on client feedback right now.',
      focusEmpty: 'Nothing urgent on the board today. Enjoy a quiet cup of coffee.',
      ledgerSummary: (active, done) => `${active} active · ${done} delivered`,
      deliveredDivider: (n) => `Delivered (${n})`,
      netNote: (amt, fee) => `Net ${amt} (${fee}% fee)`,
      loggedHours: (h) => `${h}h logged`,
      estSuffix: (h) => `/ ${h}h est`,
      actualRate: (rateStr) => `${rateStr}/h`,
      actualRateLow: (rateStr) => `${rateStr}/h · below target`,
      noHoursYet: 'No hours yet',
      logTimeBtn: 'Log time',
      editAria: 'Edit commission',
      deleteAria: 'Delete commission',
      closeAria: 'Close',
      confirmDelete: (name) => `Delete commission for "${name}"?`,
      toastAdded: 'Commission added',
      toastUpdated: 'Commission updated',
      toastDeleted: 'Commission deleted',
      toastClearedSample: 'Sample data cleared',
      toastTimeLogged: (deltaStr) => `Logged ${deltaStr}`,
      toastExported: 'JSON backup exported',
      toastImported: (n) => `Imported ${n} commissions`,
      toastImportError: 'Import failed: please select a valid JSON backup file',
      toastStageChanged: (stageName) => `Stage moved to ${stageName}`,
      sampleNotes: {
        s1: 'Half-body illustration, warm window light, transparent PNG',
        s2: 'Couple chibi icons with warm coffee cup props',
        s3: 'Live2D expression roughs, sent 2 options for approval'
      }
    }
  };

  /* --------------------------------------------------------------------------
     Date & Number Helpers
     -------------------------------------------------------------------------- */

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toISODate(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function offsetDateISO(days) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + days);
    return toISODate(d);
  }

  function daysUntil(isoDate) {
    if (!isoDate) return 999;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const parts = isoDate.split('-').map(Number);
    const target = new Date(parts[0], parts[1] - 1, parts[2]);
    target.setHours(0, 0, 0, 0);
    return Math.round((target - today) / 86400000);
  }

  function formatShortDate(isoDate, lang) {
    if (!isoDate) return '';
    const [, m, d] = isoDate.split('-').map(Number);
    if (lang === 'zh') {
      return `${pad2(m)}月${pad2(d)}日`;
    }
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[m - 1]} ${d}`;
  }

  function formatTodayHeading(lang) {
    const now = new Date();
    if (lang === 'zh') {
      const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 · ${days[now.getDay()]}`;
    }
    return now.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function formatMoney(amount, currency, decimals = 0) {
    const safe = Number.isFinite(amount) ? amount : 0;
    const rounded = decimals > 0
      ? Number(safe.toFixed(decimals))
      : Math.round(safe);
    const formatted = rounded.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    });
    return currency === 'USD' ? `$${formatted}` : `RM ${formatted}`;
  }

  function formatHours(hours) {
    const safe = Math.max(0, Number(hours) || 0);
    const rounded = Math.round(safe * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isSameCalendarMonth(isoStr, now) {
    if (!isoStr) return false;
    const prefix = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}`;
    return String(isoStr).startsWith(prefix);
  }

  /* --------------------------------------------------------------------------
     Default State & Sample Data
     -------------------------------------------------------------------------- */

  function createSampleCommissions() {
    const nowIso = new Date().toISOString();
    return [
      {
        id: 'sample-1',
        sampleKey: 's1',
        isSample: true,
        client: 'Mochi_09',
        price: 110,
        currency: 'USD',
        deadline: offsetDateISO(2),
        source: 'VGen',
        note: I18N.zh.sampleNotes.s1,
        estHours: 8,
        feePercent: 5,
        stage: 'coloring',
        waitingForReply: false,
        loggedHours: 6.5,
        createdAt: nowIso,
        deliveredAt: null
      },
      {
        id: 'sample-2',
        sampleKey: 's2',
        isSample: true,
        client: '林间鹿茶',
        price: 260,
        currency: 'RM',
        deadline: offsetDateISO(5),
        source: '小红书',
        note: I18N.zh.sampleNotes.s2,
        estHours: 8,
        feePercent: 0,
        stage: 'lineart',
        waitingForReply: false,
        loggedHours: 10,
        createdAt: nowIso,
        deliveredAt: null
      },
      {
        id: 'sample-3',
        sampleKey: 's3',
        isSample: true,
        client: 'Kuroha_VT',
        price: 85,
        currency: 'USD',
        deadline: offsetDateISO(8),
        source: '推特',
        note: I18N.zh.sampleNotes.s3,
        estHours: 6,
        feePercent: 0,
        stage: 'sketch',
        waitingForReply: true,
        loggedHours: 2,
        createdAt: nowIso,
        deliveredAt: null
      }
    ];
  }

  function createDefaultState() {
    return {
      version: 1,
      settings: {
        lang: 'zh',
        displayCurrency: 'RM',
        targetRateRM: 30,
        targetRateUSD: 10,
        fxRate: 4.45
      },
      commissions: createSampleCommissions()
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.commissions)) return createDefaultState();
      const defaults = createDefaultState();
      return {
        version: 1,
        settings: {
          ...defaults.settings,
          ...(parsed.settings || {})
        },
        commissions: parsed.commissions.map(normalizeCommission).filter(Boolean)
      };
    } catch {
      return createDefaultState();
    }
  }

  function normalizeCommission(item) {
    if (!item || typeof item !== 'object' || !item.client) return null;
    const stage = STAGES.includes(item.stage) ? item.stage : 'sketch';
    const currency = item.currency === 'USD' ? 'USD' : 'RM';
    const source = SOURCES.includes(item.source) ? item.source : '其他';
    return {
      id: String(item.id || `c-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`),
      sampleKey: item.sampleKey || null,
      isSample: Boolean(item.isSample),
      client: String(item.client).trim(),
      price: Math.max(0, Number(item.price) || 0),
      currency,
      deadline: String(item.deadline || offsetDateISO(7)),
      source,
      note: String(item.note || '').trim(),
      estHours: item.estHours !== '' && item.estHours !== null && item.estHours !== undefined
        ? Math.max(0, Number(item.estHours) || 0)
        : 0,
      feePercent: Math.min(95, Math.max(0, Number(item.feePercent) || 0)),
      stage,
      waitingForReply: Boolean(item.waitingForReply),
      loggedHours: Math.max(0, Number(item.loggedHours) || 0),
      createdAt: item.createdAt || new Date().toISOString(),
      deliveredAt: item.deliveredAt || null
    };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage unavailable or full
    }
  }

  function t() {
    return I18N[state.settings.lang] || I18N.zh;
  }

  /* --------------------------------------------------------------------------
     Financial & Conversion Helpers
     -------------------------------------------------------------------------- */

  function getNetAmount(item) {
    const fee = Math.min(95, Math.max(0, Number(item.feePercent) || 0));
    return item.price * (1 - fee / 100);
  }

  function toDisplayCurrency(amount, fromCurrency) {
    const target = state.settings.displayCurrency;
    const fx = Number(state.settings.fxRate) || 4.45;
    if (fromCurrency === target) return amount;
    if (fromCurrency === 'USD' && target === 'RM') return amount * fx;
    if (fromCurrency === 'RM' && target === 'USD') return amount / fx;
    return amount;
  }

  function getTargetRate(currency) {
    return currency === 'USD'
      ? Number(state.settings.targetRateUSD) || 10
      : Number(state.settings.targetRateRM) || 30;
  }

  function getActualRate(item) {
    if (!item.loggedHours || item.loggedHours <= 0) return null;
    return getNetAmount(item) / item.loggedHours;
  }

  function getDisplayNote(item) {
    if (item.isSample && item.sampleKey && t().sampleNotes[item.sampleKey]) {
      return t().sampleNotes[item.sampleKey];
    }
    return item.note;
  }

  /* --------------------------------------------------------------------------
     DOM References
     -------------------------------------------------------------------------- */

  const els = {
    topbar: document.getElementById('topbar'),
    todayDateText: document.getElementById('today-date-text'),
    statIncome: document.getElementById('stat-income'),
    statHours: document.getElementById('stat-hours'),
    statRate: document.getElementById('stat-rate'),
    focusList: document.getElementById('focus-list'),
    waitingStrip: document.getElementById('waiting-strip'),
    ledgerSummaryText: document.getElementById('ledger-summary-text'),
    clearSampleBtn: document.getElementById('clear-sample-btn'),
    commissionList: document.getElementById('commission-list'),
    emptyDesk: document.getElementById('empty-desk'),
    footerTargetNote: document.getElementById('footer-target-note'),

    openAddBtn: document.getElementById('open-add-btn'),
    commissionDialog: document.getElementById('commission-dialog'),
    commissionDialogTitle: document.getElementById('commission-dialog-title'),
    closeCommissionDialog: document.getElementById('close-commission-dialog'),
    cancelCommissionBtn: document.getElementById('cancel-commission-btn'),
    commissionForm: document.getElementById('commission-form'),
    fieldId: document.getElementById('field-id'),
    fieldClient: document.getElementById('field-client'),
    fieldDeadline: document.getElementById('field-deadline'),
    fieldPrice: document.getElementById('field-price'),
    fieldNote: document.getElementById('field-note'),
    fieldEstHours: document.getElementById('field-est-hours'),
    fieldFee: document.getElementById('field-fee'),

    openCalcBtn: document.getElementById('open-calc-btn'),
    calcDrawer: document.getElementById('calc-drawer'),
    closeCalcBtn: document.getElementById('close-calc-btn'),
    calcRate: document.getElementById('calc-rate'),
    calcHours: document.getElementById('calc-hours'),
    calcFee: document.getElementById('calc-fee'),
    calcBuffer: document.getElementById('calc-buffer'),
    calcMinQuote: document.getElementById('calc-min-quote'),
    calcTotalHours: document.getElementById('calc-total-hours'),
    calcNetIncome: document.getElementById('calc-net-income'),
    calcFeeAmount: document.getElementById('calc-fee-amount'),
    calcUseQuoteBtn: document.getElementById('calc-use-quote-btn'),

    openBackupBtn: document.getElementById('open-backup-btn'),
    backupDialog: document.getElementById('backup-dialog'),
    closeBackupDialog: document.getElementById('close-backup-dialog'),
    settingTargetRm: document.getElementById('setting-target-rm'),
    settingTargetUsd: document.getElementById('setting-target-usd'),
    settingFx: document.getElementById('setting-fx'),
    exportJsonBtn: document.getElementById('export-json-btn'),
    importJsonInput: document.getElementById('import-json-input'),

    timeDialog: document.getElementById('time-dialog'),
    closeTimeDialog: document.getElementById('close-time-dialog'),
    timeDialogClient: document.getElementById('time-dialog-client'),
    timeCommissionId: document.getElementById('time-commission-id'),
    timeMinutesInput: document.getElementById('time-minutes-input'),
    timeForm: document.getElementById('time-form'),

    toastRegion: document.getElementById('toast-region'),
    formAnnouncer: document.getElementById('form-announcer')
  };

  /* --------------------------------------------------------------------------
     Toast Helper
     -------------------------------------------------------------------------- */

  let toastTimer = null;

  function showToast(message) {
    els.toastRegion.innerHTML = '';
    const node = document.createElement('div');
    node.className = 'toast';
    node.textContent = message;
    els.toastRegion.appendChild(node);
    requestAnimationFrame(() => node.classList.add('is-visible'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      node.classList.remove('is-visible');
      setTimeout(() => {
        if (node.parentNode) node.remove();
      }, 260);
    }, 2400);
  }

  /* --------------------------------------------------------------------------
     Rendering Functions
     -------------------------------------------------------------------------- */

  function applyStaticI18n() {
    const dict = t();
    document.documentElement.lang = state.settings.lang === 'en' ? 'en' : 'zh-CN';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (typeof dict[key] === 'string') {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    [els.closeCommissionDialog, els.closeCalcBtn, els.closeBackupDialog, els.closeTimeDialog].forEach((btn) => {
      if (btn) btn.setAttribute('aria-label', dict.closeAria);
    });

    els.todayDateText.textContent = formatTodayHeading(state.settings.lang);
    els.footerTargetNote.textContent = dict.footerTarget(
      state.settings.targetRateRM,
      state.settings.targetRateUSD
    );

    // Sync top segmented radios
    const curRadio = document.querySelector(`input[name="displayCurrency"][value="${state.settings.displayCurrency}"]`);
    if (curRadio) curRadio.checked = true;
    const langRadio = document.querySelector(`input[name="displayLang"][value="${state.settings.lang}"]`);
    if (langRadio) langRadio.checked = true;
  }

  function renderMonthlyStats() {
    const now = new Date();
    const cur = state.settings.displayCurrency;

    const monthlyItems = state.commissions.filter((item) => {
      return (
        isSameCalendarMonth(item.createdAt, now) ||
        isSameCalendarMonth(item.deadline, now) ||
        isSameCalendarMonth(item.deliveredAt, now)
      );
    });

    let totalNet = 0;
    let totalHours = 0;
    let loggedNet = 0;

    for (const item of monthlyItems) {
      const convertedNet = toDisplayCurrency(getNetAmount(item), item.currency);
      totalNet += convertedNet;
      if (item.loggedHours > 0) {
        totalHours += item.loggedHours;
        loggedNet += convertedNet;
      }
    }

    els.statIncome.textContent = formatMoney(totalNet, cur, 0);
    els.statHours.textContent = `${formatHours(totalHours)} h`;

    if (totalHours > 0) {
      const avg = loggedNet / totalHours;
      els.statRate.textContent = `${formatMoney(avg, cur, 1)}/h`;
      const target = getTargetRate(cur);
      els.statRate.classList.toggle('is-below-target', avg < target);
    } else {
      els.statRate.textContent = '--';
      els.statRate.classList.remove('is-below-target');
    }
  }

  function getDueStatusText(item) {
    const dict = t();
    const diff = daysUntil(item.deadline);
    if (diff < 0) return { text: dict.overdueDays(Math.abs(diff)), level: 'overdue' };
    if (diff === 0) return { text: dict.dueToday, level: 'urgent' };
    if (diff === 1) return { text: dict.dueTomorrow, level: 'urgent' };
    if (diff <= 3) return { text: dict.dueInDays(diff), level: 'urgent' };
    return { text: dict.dueInDays(diff), level: 'normal' };
  }

  function renderFocusSection() {
    const dict = t();

    // Top 3 urgent: exclude delivered AND exclude waitingForReply
    const urgentThree = state.commissions
      .filter((c) => c.stage !== 'delivered' && !c.waitingForReply)
      .sort((a, b) => a.deadline.localeCompare(b.deadline) || a.createdAt.localeCompare(b.createdAt))
      .slice(0, 3);

    if (urgentThree.length === 0) {
      els.focusList.innerHTML = `<div class="focus-empty">${escapeHtml(dict.focusEmpty)}</div>`;
    } else {
      els.focusList.innerHTML = urgentThree.map((item) => {
        const due = getDueStatusText(item);
        const cls = due.level === 'overdue' ? 'is-overdue' : (due.level === 'urgent' ? 'is-urgent' : '');
        const note = getDisplayNote(item);
        return `
          <button type="button" class="focus-slip ${cls}" data-jump-id="${escapeHtml(item.id)}">
            <div class="focus-slip-top">
              <span class="focus-due">${escapeHtml(due.text)}</span>
              <span class="focus-stage">${escapeHtml(dict.stages[item.stage])}</span>
            </div>
            <div class="focus-client">${escapeHtml(item.client)}</div>
            <div class="focus-note">${escapeHtml(note || dict.dueLabel(formatShortDate(item.deadline, state.settings.lang)))}</div>
          </button>
        `;
      }).join('');
    }

    // Dedicated single line for waiting-for-reply commissions
    const waitingItems = state.commissions
      .filter((c) => c.stage !== 'delivered' && c.waitingForReply)
      .sort((a, b) => a.deadline.localeCompare(b.deadline));

    if (waitingItems.length === 0) {
      els.waitingStrip.className = 'waiting-strip is-empty';
      els.waitingStrip.innerHTML = `<span>${escapeHtml(dict.waitingBarEmpty)}</span>`;
    } else {
      els.waitingStrip.className = 'waiting-strip';
      const linksHtml = waitingItems.map((item) => `
        <button type="button" class="waiting-jump-btn" data-jump-id="${escapeHtml(item.id)}">
          ${escapeHtml(item.client)} (${escapeHtml(dict.stages[item.stage])})
        </button>
      `).join('');
      els.waitingStrip.innerHTML = `
        <span class="waiting-strip-label">${escapeHtml(dict.waitingBarTitle(waitingItems.length))}</span>
        <div class="waiting-links">${linksHtml}</div>
      `;
    }
  }

  function renderCommissionCard(item) {
    const dict = t();
    const isDelivered = item.stage === 'delivered';
    const currentIdx = STAGES.indexOf(item.stage);
    const due = getDueStatusText(item);
    const shortDate = formatShortDate(item.deadline, state.settings.lang);
    const note = getDisplayNote(item);
    const netAmt = getNetAmount(item);
    const actualRate = getActualRate(item);
    const targetRate = getTargetRate(item.currency);
    const isLowRate = actualRate !== null && actualRate < targetRate;

    const cardClasses = [
      'commission-card',
      item.waitingForReply && !isDelivered ? 'is-waiting' : '',
      isDelivered ? 'is-delivered' : ''
    ].filter(Boolean).join(' ');

    const dueClass = isDelivered
      ? 'meta-delivered'
      : (due.level === 'overdue' ? 'meta-overdue' : (due.level === 'urgent' ? 'meta-urgent' : ''));

    const dueText = isDelivered
      ? dict.deliveredTag
      : `${dict.dueLabel(shortDate)} (${due.text})`;

    const netHtml = item.feePercent > 0
      ? `<div class="card-net-note tabular">${escapeHtml(dict.netNote(formatMoney(netAmt, item.currency, 0), item.feePercent))}</div>`
      : '';

    const noteHtml = note
      ? `<p class="card-note">${escapeHtml(note)}</p>`
      : '';

    const stepsHtml = STAGES.map((stageKey, idx) => {
      const stepClass = idx < currentIdx ? 'is-passed' : (idx === currentIdx ? 'is-current' : '');
      return `
        <button
          type="button"
          class="stage-step ${stepClass}"
          data-action="stage"
          data-id="${escapeHtml(item.id)}"
          data-stage="${stageKey}"
          aria-pressed="${idx === currentIdx ? 'true' : 'false'}"
        >
          <span class="stage-bar" aria-hidden="true"></span>
          <span class="stage-label">${escapeHtml(dict.stages[stageKey])}</span>
        </button>
      `;
    }).join('');

    const hoursText = item.loggedHours > 0
      ? `${dict.loggedHours(formatHours(item.loggedHours))}${item.estHours > 0 ? ` ${dict.estSuffix(formatHours(item.estHours))}` : ''}`
      : (item.estHours > 0 ? `${dict.noHoursYet} ${dict.estSuffix(formatHours(item.estHours))}` : dict.noHoursYet);

    let rateHtml = '';
    if (actualRate !== null) {
      const formattedRate = formatMoney(actualRate, item.currency, 1);
      rateHtml = isLowRate
        ? `<span class="actual-rate is-low tabular">${escapeHtml(dict.actualRateLow(formattedRate))}</span>`
        : `<span class="actual-rate tabular">${escapeHtml(dict.actualRate(formattedRate))}</span>`;
    }

    const switchRoleAttr = ('switch' in HTMLInputElement.prototype) ? '' : ' role="switch"';

    return `
      <article class="${cardClasses}" id="card-${escapeHtml(item.id)}" data-id="${escapeHtml(item.id)}">
        <div class="card-top">
          <div class="card-identity">
            <div class="card-client-row">
              <h3 class="card-client">${escapeHtml(item.client)}</h3>
            </div>
            <div class="card-meta-line">
              <span>${escapeHtml(dict.sources[item.source] || item.source)}</span>
              <span class="meta-dot" aria-hidden="true">·</span>
              <span class="${dueClass}">${escapeHtml(dueText)}</span>
              ${item.waitingForReply && !isDelivered ? `
                <span class="meta-dot" aria-hidden="true">·</span>
                <span class="meta-waiting">${escapeHtml(dict.waitingBadge)}</span>
              ` : ''}
            </div>
          </div>

          <div class="card-finance">
            <div class="price-block">
              <div class="card-price tabular">${escapeHtml(formatMoney(item.price, item.currency, 0))}</div>
              ${netHtml}
            </div>
            <div class="card-menu-actions">
              <button
                type="button"
                class="icon-subtle-btn"
                data-action="edit"
                data-id="${escapeHtml(item.id)}"
                aria-label="${escapeHtml(dict.editAria)}"
                title="${escapeHtml(dict.editAria)}"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M11.3 2.7L13.3 4.7L5.2 12.8L2.7 13.3L3.2 10.8L11.3 2.7Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>
                </svg>
              </button>
              <button
                type="button"
                class="icon-subtle-btn is-danger"
                data-action="delete"
                data-id="${escapeHtml(item.id)}"
                aria-label="${escapeHtml(dict.deleteAria)}"
                title="${escapeHtml(dict.deleteAria)}"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3.5 4.5H12.5M6 4.5V3.2C6 2.8 6.3 2.5 6.7 2.5H9.3C9.7 2.5 10 2.8 10 3.2V4.5M5 4.5V12.5C5 13 5.4 13.5 6 13.5H10C10.6 13.5 11 13 11 12.5V4.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        ${noteHtml}

        <div class="stage-track" role="group" aria-label="Stage progression">
          ${stepsHtml}
        </div>

        <div class="card-footer">
          <label class="wait-toggle ${item.waitingForReply && !isDelivered ? 'is-active' : ''}">
            <input
              type="checkbox"
              switch${switchRoleAttr}
              data-action="toggle-wait"
              data-id="${escapeHtml(item.id)}"
              ${item.waitingForReply ? 'checked' : ''}
              ${isDelivered ? 'disabled' : ''}
            >
            <span>${escapeHtml(dict.waitingSwitch)}</span>
          </label>

          <div class="time-rate-group">
            <div class="rate-readout">
              <span class="tabular">${escapeHtml(hoursText)}</span>
              ${rateHtml}
            </div>
            <div class="time-control-group">
              <button type="button" class="time-quick-btn tabular" data-action="quick-time" data-id="${escapeHtml(item.id)}" data-minutes="30">+0.5h</button>
              <button type="button" class="time-quick-btn tabular" data-action="quick-time" data-id="${escapeHtml(item.id)}" data-minutes="60">+1h</button>
              <button type="button" class="time-quick-btn" data-action="open-time" data-id="${escapeHtml(item.id)}">${escapeHtml(dict.logTimeBtn)}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderCommissionList() {
    const dict = t();
    const active = state.commissions
      .filter((c) => c.stage !== 'delivered')
      .sort((a, b) => a.deadline.localeCompare(b.deadline) || a.createdAt.localeCompare(b.createdAt));

    const delivered = state.commissions
      .filter((c) => c.stage === 'delivered')
      .sort((a, b) => (b.deliveredAt || b.deadline).localeCompare(a.deliveredAt || a.deadline));

    els.ledgerSummaryText.textContent = dict.ledgerSummary(active.length, delivered.length);

    const hasSample = state.commissions.some((c) => c.isSample);
    els.clearSampleBtn.hidden = !hasSample;

    if (state.commissions.length === 0) {
      els.commissionList.innerHTML = '';
      els.emptyDesk.hidden = false;
      return;
    }

    els.emptyDesk.hidden = true;
    let html = active.map(renderCommissionCard).join('');

    if (delivered.length > 0) {
      html += `<div class="group-separator">${escapeHtml(dict.deliveredDivider(delivered.length))}</div>`;
      html += delivered.map(renderCommissionCard).join('');
    }

    els.commissionList.innerHTML = html;
  }

  function renderAll() {
    applyStaticI18n();
    renderMonthlyStats();
    renderFocusSection();
    renderCommissionList();
    updateCalculator();
  }

  /* --------------------------------------------------------------------------
     Scroll & Jump Highlight
     -------------------------------------------------------------------------- */

  function jumpToCommission(id) {
    const card = document.getElementById(`card-${id}`);
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.remove('is-highlighted');
    void card.offsetWidth;
    card.classList.add('is-highlighted');
    setTimeout(() => card.classList.remove('is-highlighted'), 1800);
  }

  /* --------------------------------------------------------------------------
     Pricing Calculator Logic
     -------------------------------------------------------------------------- */

  function getCalcCurrency() {
    const checked = document.querySelector('input[name="calcCurrency"]:checked');
    return checked ? checked.value : state.settings.displayCurrency;
  }

  function syncCalculatorDefaults() {
    const cur = state.settings.displayCurrency;
    const radio = document.querySelector(`input[name="calcCurrency"][value="${cur}"]`);
    if (radio) radio.checked = true;
    els.calcRate.value = getTargetRate(cur);
    updateCalculator();
  }

  function updateCalculator() {
    const cur = getCalcCurrency();
    const rate = Math.max(0, Number(els.calcRate.value) || 0);
    const hours = Math.max(0, Number(els.calcHours.value) || 0);
    const feePct = Math.min(90, Math.max(0, Number(els.calcFee.value) || 0));
    const bufferPct = Math.max(0, Number(els.calcBuffer.value) || 0);

    const totalHours = hours * (1 + bufferPct / 100);
    const netTarget = totalHours * rate;
    const minQuoteRaw = netTarget / (1 - feePct / 100);
    const minQuote = Math.ceil(minQuoteRaw);
    const feeAmount = Math.max(0, minQuote - netTarget);

    els.calcMinQuote.textContent = formatMoney(minQuote, cur, 0);
    els.calcTotalHours.textContent = `${formatHours(totalHours)} h`;
    els.calcNetIncome.textContent = formatMoney(netTarget, cur, 0);
    els.calcFeeAmount.textContent = formatMoney(feeAmount, cur, 0);

    return { cur, minQuote, totalHours, feePct };
  }

  /* --------------------------------------------------------------------------
     Commission Add / Edit Modal
     -------------------------------------------------------------------------- */

  function resetFormValidation(form) {
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
    });
  }

  function openAddModal(prefill = null) {
    const dict = t();
    els.commissionForm.reset();
    resetFormValidation(els.commissionForm);

    els.fieldId.value = '';
    els.commissionDialogTitle.textContent = dict.modalAddTitle;
    els.fieldDeadline.value = offsetDateISO(7);
    els.fieldFee.value = '0';

    const defaultCur = (prefill && prefill.currency) || state.settings.displayCurrency;
    const curRadio = els.commissionForm.querySelector(`input[name="currency"][value="${defaultCur}"]`);
    if (curRadio) curRadio.checked = true;

    const srcRadio = els.commissionForm.querySelector('input[name="source"][value="VGen"]');
    if (srcRadio) srcRadio.checked = true;

    if (prefill) {
      if (prefill.price) els.fieldPrice.value = String(prefill.price);
      if (prefill.estHours) els.fieldEstHours.value = String(Math.round(prefill.estHours * 2) / 2);
      if (prefill.feePercent !== undefined) els.fieldFee.value = String(prefill.feePercent);
    }

    els.commissionDialog.showModal();
  }

  function openEditModal(id) {
    const item = state.commissions.find((c) => c.id === id);
    if (!item) return;

    const dict = t();
    els.commissionForm.reset();
    resetFormValidation(els.commissionForm);

    els.fieldId.value = item.id;
    els.commissionDialogTitle.textContent = dict.modalEditTitle;
    els.fieldClient.value = item.client;
    els.fieldDeadline.value = item.deadline;
    els.fieldPrice.value = String(item.price);
    els.fieldNote.value = getDisplayNote(item);
    els.fieldEstHours.value = item.estHours > 0 ? String(item.estHours) : '';
    els.fieldFee.value = String(item.feePercent || 0);

    const curRadio = els.commissionForm.querySelector(`input[name="currency"][value="${item.currency}"]`);
    if (curRadio) curRadio.checked = true;

    const srcRadio = els.commissionForm.querySelector(`input[name="source"][value="${item.source}"]`);
    if (srcRadio) srcRadio.checked = true;

    els.commissionDialog.showModal();
  }

  function handleCommissionSubmit(event) {
    event.preventDefault();
    const form = els.commissionForm;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      form.querySelectorAll('input').forEach((input) => {
        if (!input.validity.valid) {
          input.classList.add('user-invalid-fallback');
          syncAria(input, false);
        }
      });
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const id = els.fieldId.value.trim();
    const client = els.fieldClient.value.trim();
    const deadline = els.fieldDeadline.value;
    const price = Number(els.fieldPrice.value);
    const currency = form.querySelector('input[name="currency"]:checked')?.value || 'RM';
    const source = form.querySelector('input[name="source"]:checked')?.value || 'VGen';
    const note = els.fieldNote.value.trim();
    const estHours = els.fieldEstHours.value !== '' ? Math.max(0, Number(els.fieldEstHours.value) || 0) : 0;
    const feePercent = Math.min(95, Math.max(0, Number(els.fieldFee.value) || 0));

    if (id) {
      const existing = state.commissions.find((c) => c.id === id);
      if (existing) {
        existing.client = client;
        existing.deadline = deadline;
        existing.price = price;
        existing.currency = currency;
        existing.source = source;
        existing.note = note;
        existing.estHours = estHours;
        existing.feePercent = feePercent;
        existing.isSample = false;
        existing.sampleKey = null;
      }
      showToast(t().toastUpdated);
    } else {
      const newCommission = {
        id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sampleKey: null,
        isSample: false,
        client,
        price,
        currency,
        deadline,
        source,
        note,
        estHours,
        feePercent,
        stage: 'sketch',
        waitingForReply: false,
        loggedHours: 0,
        createdAt: new Date().toISOString(),
        deliveredAt: null
      };
      state.commissions.unshift(newCommission);
      showToast(t().toastAdded);
    }

    saveState();
    renderAll();
    els.commissionDialog.close();
  }

  /* --------------------------------------------------------------------------
     Time Logging
     -------------------------------------------------------------------------- */

  function addMinutesToCommission(id, minutes) {
    const item = state.commissions.find((c) => c.id === id);
    if (!item || !Number.isFinite(minutes) || minutes === 0) return;

    const deltaHours = minutes / 60;
    item.loggedHours = Math.max(0, Math.round((item.loggedHours + deltaHours) * 100) / 100);
    saveState();
    renderAll();

    const sign = minutes > 0 ? '+' : '';
    const label = Math.abs(minutes) >= 60 && minutes % 30 === 0
      ? `${sign}${minutes / 60}h`
      : `${sign}${minutes}m`;
    showToast(t().toastTimeLogged(label));
  }

  function openTimeDialog(id) {
    const item = state.commissions.find((c) => c.id === id);
    if (!item) return;
    els.timeCommissionId.value = item.id;
    els.timeDialogClient.textContent = `${item.client} · ${t().loggedHours(formatHours(item.loggedHours))}`;
    els.timeMinutesInput.value = '';
    els.timeDialog.showModal();
  }

  /* --------------------------------------------------------------------------
     Backup (JSON Export / Import) & Settings
     -------------------------------------------------------------------------- */

  function openBackupDialog() {
    els.settingTargetRm.value = state.settings.targetRateRM;
    els.settingTargetUsd.value = state.settings.targetRateUSD;
    els.settingFx.value = state.settings.fxRate;
    els.backupDialog.showModal();
  }

  function exportBackupJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'AtelierDesk',
      version: 1,
      settings: state.settings,
      commissions: state.commissions
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `commission-backup-${toISODate(new Date())}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t().toastExported);
  }

  function importBackupJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || !Array.isArray(parsed.commissions)) {
          throw new Error('Invalid schema');
        }
        const cleaned = parsed.commissions.map(normalizeCommission).filter(Boolean);
        state.commissions = cleaned;
        if (parsed.settings && typeof parsed.settings === 'object') {
          state.settings = { ...state.settings, ...parsed.settings };
        }
        saveState();
        renderAll();
        els.backupDialog.close();
        showToast(t().toastImported(cleaned.length));
      } catch {
        showToast(t().toastImportError);
      } finally {
        els.importJsonInput.value = '';
      }
    };
    reader.readAsText(file);
  }

  /* --------------------------------------------------------------------------
     Modern Web Guidance: Dialog Light-Dismiss Fallback & ARIA Form Validation
     -------------------------------------------------------------------------- */

  function setupDialogLightDismissFallback() {
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    });
  }

  const flaggedFields = new WeakSet();
  let announceTimer = null;

  function linkError(el, shown) {
    const errorId = el.dataset?.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  }

  function announceError(el) {
    const errorEl = document.getElementById(el.dataset?.error || '');
    if (!errorEl) return;
    clearTimeout(announceTimer);
    els.formAnnouncer.textContent = '';
    announceTimer = setTimeout(() => {
      els.formAnnouncer.textContent = errorEl.textContent.trim();
    }, 350);
  }

  function syncAria(el, shouldAnnounce = false) {
    if (!el || !el.matches?.('input, select, textarea')) return;
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const invalid = supportsUserInvalid
      ? (el.matches(':user-invalid') || el.classList.contains('user-invalid-fallback'))
      : el.classList.contains('user-invalid-fallback');

    if (invalid && !el.validity.valid) {
      if (shouldAnnounce) announceError(el);
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flaggedFields.add(el);
    } else if (flaggedFields.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.classList.remove('user-invalid-fallback');
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flaggedFields.delete(el);
    }
  }

  function setupValidationSync() {
    els.commissionForm.querySelectorAll('input').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    els.commissionForm.addEventListener('blur', (e) => {
      const target = e.target;
      if (target.matches?.('input') && !CSS.supports('selector(:user-invalid)')) {
        if (target.value !== '' || target.hasAttribute('required')) {
          target.classList.toggle('user-invalid-fallback', !target.validity.valid);
        }
      }
      syncAria(target, true);
    }, true);

    els.commissionForm.addEventListener('input', (e) => {
      const target = e.target;
      if (target.validity?.valid) {
        target.classList.remove('user-invalid-fallback');
      }
      if (target.hasAttribute('aria-invalid')) {
        syncAria(target, false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */

  function bindEvents() {
    // Sticky header border on scroll
    const onScroll = () => {
      els.topbar.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Display Currency switch
    document.querySelectorAll('input[name="displayCurrency"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        if (!e.target.checked) return;
        state.settings.displayCurrency = e.target.value;
        saveState();
        renderAll();
      });
    });

    // Language switch
    document.querySelectorAll('input[name="displayLang"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        if (!e.target.checked) return;
        state.settings.lang = e.target.value;
        saveState();
        renderAll();
      });
    });

    // Open Add Modal
    els.openAddBtn.addEventListener('click', () => openAddModal());
    els.closeCommissionDialog.addEventListener('click', () => els.commissionDialog.close());
    els.cancelCommissionBtn.addEventListener('click', () => els.commissionDialog.close());
    els.commissionForm.addEventListener('submit', handleCommissionSubmit);

    // Pricing Calculator Drawer
    els.openCalcBtn.addEventListener('click', () => {
      syncCalculatorDefaults();
      els.calcDrawer.showModal();
      els.openCalcBtn.setAttribute('aria-expanded', 'true');
    });

    els.closeCalcBtn.addEventListener('click', () => els.calcDrawer.close());
    els.calcDrawer.addEventListener('close', () => {
      els.openCalcBtn.setAttribute('aria-expanded', 'false');
    });

    [els.calcRate, els.calcHours, els.calcFee, els.calcBuffer].forEach((input) => {
      input.addEventListener('input', updateCalculator);
    });

    document.querySelectorAll('input[name="calcCurrency"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        if (!e.target.checked) return;
        els.calcRate.value = getTargetRate(e.target.value);
        updateCalculator();
      });
    });

    els.calcUseQuoteBtn.addEventListener('click', () => {
      const result = updateCalculator();
      els.calcDrawer.close();
      openAddModal({
        price: result.minQuote,
        currency: result.cur,
        estHours: result.totalHours,
        feePercent: result.feePct
      });
    });

    // Backup & Target Rate Dialog
    els.openBackupBtn.addEventListener('click', openBackupDialog);
    els.closeBackupDialog.addEventListener('click', () => els.backupDialog.close());

    const syncSettings = () => {
      const rm = Math.max(1, Number(els.settingTargetRm.value) || 30);
      const usd = Math.max(1, Number(els.settingTargetUsd.value) || 10);
      const fx = Math.max(0.1, Number(els.settingFx.value) || 4.45);
      state.settings.targetRateRM = rm;
      state.settings.targetRateUSD = usd;
      state.settings.fxRate = fx;
      saveState();
      renderAll();
    };

    [els.settingTargetRm, els.settingTargetUsd, els.settingFx].forEach((input) => {
      input.addEventListener('change', syncSettings);
    });

    els.exportJsonBtn.addEventListener('click', exportBackupJson);
    els.importJsonInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) importBackupJson(file);
    });

    // Time Dialog
    els.closeTimeDialog.addEventListener('click', () => els.timeDialog.close());
    els.timeDialog.querySelectorAll('.quick-add-hour').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = els.timeCommissionId.value;
        const mins = Number(btn.dataset.minutes);
        addMinutesToCommission(id, mins);
        els.timeDialog.close();
      });
    });

    els.timeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = els.timeCommissionId.value;
      const mins = Number(els.timeMinutesInput.value);
      if (Number.isFinite(mins) && mins !== 0) {
        addMinutesToCommission(id, mins);
        els.timeDialog.close();
      }
    });

    // Clear Sample Data
    els.clearSampleBtn.addEventListener('click', () => {
      state.commissions = state.commissions.filter((c) => !c.isSample);
      saveState();
      renderAll();
      showToast(t().toastClearedSample);
    });

    // Jump from Today's Focus or Waiting Strip
    const handleJumpClick = (e) => {
      const btn = e.target.closest('[data-jump-id]');
      if (!btn) return;
      jumpToCommission(btn.dataset.jumpId);
    };
    els.focusList.addEventListener('click', handleJumpClick);
    els.waitingStrip.addEventListener('click', handleJumpClick);

    // Delegated actions on Commission Cards
    els.commissionList.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      const id = target.dataset.id;

      if (action === 'stage') {
        const nextStage = target.dataset.stage;
        const item = state.commissions.find((c) => c.id === id);
        if (!item || !STAGES.includes(nextStage)) return;
        item.stage = nextStage;
        if (nextStage === 'delivered') {
          item.waitingForReply = false;
          item.deliveredAt = new Date().toISOString();
        } else {
          item.deliveredAt = null;
        }
        saveState();
        renderAll();
        showToast(t().toastStageChanged(t().stages[nextStage]));
      } else if (action === 'quick-time') {
        addMinutesToCommission(id, Number(target.dataset.minutes));
      } else if (action === 'open-time') {
        openTimeDialog(id);
      } else if (action === 'edit') {
        openEditModal(id);
      } else if (action === 'delete') {
        const item = state.commissions.find((c) => c.id === id);
        if (!item) return;
        if (window.confirm(t().confirmDelete(item.client))) {
          state.commissions = state.commissions.filter((c) => c.id !== id);
          saveState();
          renderAll();
          showToast(t().toastDeleted);
        }
      }
    });

    els.commissionList.addEventListener('change', (e) => {
      const input = e.target.closest('[data-action="toggle-wait"]');
      if (!input) return;
      const item = state.commissions.find((c) => c.id === input.dataset.id);
      if (!item) return;
      item.waitingForReply = input.checked;
      saveState();
      renderAll();
    });
  }

  /* --------------------------------------------------------------------------
     PWA Service Worker Registration (HTTPS / Localhost only)
     -------------------------------------------------------------------------- */

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const isSecureOrigin =
      window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    if (!isSecureOrigin) return;

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore registration error in restricted preview contexts
      });
    });
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */

  setupDialogLightDismissFallback();
  setupValidationSync();
  bindEvents();
  renderAll();
  registerServiceWorker();
})();
