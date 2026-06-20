// ============================================
// State Management
// ============================================
const DEFAULT_TABLE_COLUMNS = [
  { field: 'rowNumber', label: 'ردیف', visible: true, locked: true },
  { field: 'declarationSerial', label: 'سریال', visible: true },
  { field: 'declarationDate', label: 'تاریخ اظهارنامه', visible: true },
  { field: 'validityDate', label: 'تاریخ ثبت سفارش', visible: true },
  { field: 'allocationDate', label: 'تاریخ تخصیص ارز', visible: false },
  { field: 'customs', label: 'گمرک', visible: true },
  { field: 'bankMelli', label: '🏦 بانک عامل', visible: true },
  { field: 'shippingMethod', label: '🚢 روش حمل', visible: true },
  { field: 'goodsType', label: 'کالا', visible: true },
  { field: 'totalValue', label: 'ارزش', visible: true },
  { field: 'currency', label: 'ارز', visible: true },
  { field: 'status', label: 'وضعیت', visible: true },
  { field: 'orderNumber', label: 'ثبت سفارش', visible: false },
  { field: 'proformaNumber', label: 'پروفرم', visible: false },
  { field: 'sataNumber', label: 'شماره ساتا', visible: false },
  { field: 'reducedValue1405', label: 'ارزش کاسته شده', visible: false },
  { field: 'containerCount', label: 'تعداد/وزن', visible: false },
  { field: 'cargoStatus', label: 'وضعیت بار', visible: false },
  { field: 'depreciationStatus', label: 'استهلاک ارز', visible: false },
  { field: 'refundStatus', label: 'استرداد', visible: false },
  { field: 'obligationStatus', label: 'رفع تعهد', visible: false },
  { field: 'bankGuaranteeStatus', label: 'ضمانت حقوق ورودی', visible: false },
  { field: 'bankGuaranteeExtension', label: 'تمدید ضمانت', visible: false },
  { field: 'checkIssuanceStatus', label: 'چک تضمین', visible: false },
  { field: 'tenPercentGuaranteeStatus', label: 'ضمانت ۱۰٪', visible: false },
  { field: 'clearanceStatus', label: 'وضعیت ترخیص', visible: false },
  { field: 'paymentType', label: 'نوع پرداخت', visible: false },
  { field: 'quotaUsagePercent', label: 'درصد سهمیه', visible: false },
  { field: 'allocationDays', label: 'روزهای انتظار', visible: false },
  { field: 'notes', label: 'توضیحات', visible: false },
];

const STATE = {
  records: [],
  drafts: [],
  deleted: [],
  savedReports: [],
  dashboardWidgets: [],
  currentView: 'dashboard',
  theme: 'light',
  notifications: [],
  notifFilter: 'all',
  tableColumns: JSON.parse(JSON.stringify(DEFAULT_TABLE_COLUMNS)),
  filters: {
    search: '',
    status: '',
    goods: '',
    customs: '',
    currency: '',
    year: '',
    bankMelli: '',
    shippingMethod: ''
  },
  sorting: { mode: 'default', field: 'rowNumber', direction: 'asc' },
  editingId: null,
  editingDraftId: null,
};

// Predefined options for autocomplete fields
const FIELD_OPTIONS = {
  customs: ['قزوین', 'منطقه ویژه اقتصادی شهید رجایی', 'تهران', 'فرودگاه امام خمینی (ره)', 'بندر عباس', 'اصفهان', 'مشهد', 'شیراز', 'تبریز', 'کرج', 'اهواز'],
  currency: ['یورو', 'درهم امارات', 'دلار امریکا', 'یوان چین', 'روپیه هندوستان', 'لیر ترکیه', 'پوند'],
  status: ['اظهار', 'پروانه کامل', 'ابطال شده', 'در راه', 'در انتظار ثبت سفارش', 'سفارش گذاری نگردیده'],
  cargoStatus: ['100%ترخیص شده', 'در راه', '2 کانتینر از 4 کانتینر آمده و 90% خروج خرده', 'بار نیامده', 'سفارش گذاری نگردیده'],
  paymentType: ['مرکز مبادله ارز و طلا (100% پیش پرداخت)', 'صادرات خود (100% پیش پرداخت)', 'حواله ارزی', 'اعتبار اسنادی', 'برات'],
  goodsType: ['اسانس نعنا', 'گام بیس', 'سوربیتول', 'ایزومالت DIMES SA', 'اسانس نعنا / آرومسا', 'اسید سیتریک', 'شکر', 'برنج'],
  bankMelli: ['بانک ملی ایران', 'بانک صادرات', 'بانک تجارت', 'بانک ملت', 'بانک سپه', 'بانک کشاورزی', 'بانک صنعت و معدن', 'بانک توسعه صادرات', 'بانک رفاه', 'بانک پاسارگاد', 'بانک ملت - شعبه مرکزی', 'بانک سامان', 'بانک اقتصاد نوین', 'بانک شهر', 'بانک دی', 'بانک سینا', 'بانک کارآفرین', 'بانک ایران زمین', 'بانک حکمت ایرانیان', 'بانک گردشگری'],
  shippingMethod: ['دریایی (کشتی)', 'هوایی', 'زمینی (کامیون)', 'ریلی', 'دریایی + زمینی (چند وجهی)', 'هوایی اکسپرس', 'پست بین الملل', 'حمل با کانتینر FCL', 'حمل با کانتینر LCL', 'حمل فله'],
  bankGuaranteeStatus: ['به خزانه‏دار اطلاع داده شده', 'صادر شده', 'تمدید شده', 'در انتظار صدور', 'مسترد شده'],
  depreciationStatus: ['مستهلک شده', 'مستهلک شده (ریالی شود)', 'در انتظار خرید ارز', 'خریداری شده'],
  refundStatus: ['فعلا ندارد', 'مسترد شده', 'در انتظار استرداد', 'ندارد'],
  obligationStatus: ['رفع تعهد شده', 'رفع تعهد نشده', 'فعلا ندارد', 'در حال رفع تعهد'],
  clearanceStatus: ['ترخیص شده', 'ترخیص نشده', 'در حال ترخیص', 'عدم صدور تخصیص ارز'],
};

// Storage keys
const STORAGE_KEY = 'customs_app_data_v1';

// ============================================
// Initialize
// ============================================
function init() {
  loadData();
  setupEventListeners();
  renderCurrentView();
  updateStorageInfo();
  setInterval(updateStorageInfo, 5000);
}

// ============================================
// Data Persistence
// ============================================
function saveData() {
  const data = {
    records: STATE.records,
    drafts: STATE.drafts,
    deleted: STATE.deleted,
    savedReports: STATE.savedReports,
    dashboardWidgets: STATE.dashboardWidgets,
    theme: STATE.theme,
    tableColumns: STATE.tableColumns,
    savedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    document.getElementById('last-save-time').textContent = 'ذخیره شد: ' + new Date().toLocaleTimeString('fa-IR');
  } catch (e) {
    toast('خطا در ذخیره‌سازی: ' + e.message, 'error');
  }
}

function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      STATE.records = (data.records || []).map(r => ensureFields(r));
      STATE.drafts = (data.drafts || []).map(r => ensureFields(r));
      STATE.deleted = (data.deleted || []).map(r => ensureFields(r));
      STATE.savedReports = data.savedReports || [];
      STATE.dashboardWidgets = data.dashboardWidgets || getDefaultWidgets();
      STATE.theme = data.theme || 'light';
      STATE.tableColumns = data.tableColumns || JSON.parse(JSON.stringify(DEFAULT_TABLE_COLUMNS));
    } else {
      STATE.records = [...INITIAL_DATA];
      STATE.drafts = [];
      STATE.deleted = [];
      STATE.savedReports = [];
      STATE.dashboardWidgets = getDefaultWidgets();
      STATE.tableColumns = JSON.parse(JSON.stringify(DEFAULT_TABLE_COLUMNS));
      saveData();
    }
    applyTheme();
  } catch (e) {
    console.error('Error loading data:', e);
    STATE.records = [...INITIAL_DATA];
    STATE.dashboardWidgets = getDefaultWidgets();
    STATE.tableColumns = JSON.parse(JSON.stringify(DEFAULT_TABLE_COLUMNS));
    saveData();
  }
}

// Ensure all FIELDS have values (default empty string) on a record
function ensureFields(record) {
  const result = { ...record };
  FIELDS.forEach(f => {
    if (!(f.key in result) || result[f.key] === null || result[f.key] === undefined) {
      result[f.key] = '';
    }
  });
  return result;
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', STATE.theme);
  updateActiveThemeOption();
}

function updateActiveThemeOption() {
  document.querySelectorAll('.theme-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.theme === STATE.theme);
  });
}

// ============================================
// Default Widgets
// ============================================
function getDefaultWidgets() {
  return [
    'totalRecords', 'totalValue', 'distinctGoods', 'distinctCurrencies',
    'statusBreakdown', 'goodsBreakdown', 'currencyBreakdown',
    'customsBreakdown', 'recentRecords', 'yearBreakdown', 'topByValue',
    'depreciationBreakdown', 'quotaUsage'
  ];
}

// ============================================
// Report Library (Pre-built Reports)
// ============================================
const REPORT_LIBRARY = [
  { id: 'r1', name: '📊 خلاصه کلی', icon: '📊', type: 'count', group: 'status', field: 'totalValue', chart: 'pie', desc: 'تعداد اظهارنامه‌ها به تفکیک وضعیت' },
  { id: 'r2', name: '📈 تفکیک نوع کالا', icon: '📈', type: 'count', group: 'goodsType', field: 'totalValue', chart: 'bar', desc: 'تعداد به تفکیک نوع کالا' },
  { id: 'r3', name: '💱 تفکیک نوع ارز', icon: '💱', type: 'sum', group: 'currency', field: 'totalValue', chart: 'bar', desc: 'جمع ارزش به تفکیک ارز' },
  { id: 'r4', name: '🏛️ تفکیک گمرک', icon: '🏛️', type: 'count', group: 'customs', field: 'totalValue', chart: 'pie', desc: 'تعداد به تفکیک گمرک ترخیص' },
  { id: 'r5', name: '📅 تفکیک سال', icon: '📅', type: 'count', group: 'declarationDate', field: 'totalValue', chart: 'bar', desc: 'تعداد به تفکیک سال' },
  { id: 'r6', name: '🗓️ تفکیک ماه', icon: '🗓️', type: 'count', group: 'declarationDate', field: 'totalValue', chart: 'line', desc: 'تعداد به تفکیک ماه' },
  { id: 'r7', name: '💰 برترین ارزش‌ها', icon: '💰', type: 'sum', group: 'goodsType', field: 'totalValue', chart: 'bar', desc: 'بیشترین ارزش‌ها بر اساس نوع کالا' },
  { id: 'r8', name: '✅ وضعیت استهلاک', icon: '✅', type: 'count', group: 'depreciationStatus', field: 'totalValue', chart: 'pie', desc: 'تعداد به تفکیک وضعیت استهلاک' },
  { id: 'r9', name: '↩️ وضعیت استرداد', icon: '↩️', type: 'count', group: 'refundStatus', field: 'totalValue', chart: 'pie', desc: 'تعداد به تفکیک وضعیت استرداد' },
  { id: 'r10', name: '🚛 وضعیت ترخیص', icon: '🚛', type: 'count', group: 'clearanceStatus', field: 'totalValue', chart: 'pie', desc: 'تعداد به تفکیک وضعیت ترخیص' },
  { id: 'r11', name: '💳 نوع پرداخت', icon: '💳', type: 'count', group: 'paymentType', field: 'totalValue', chart: 'pie', desc: 'تعداد به تفکیک نوع پرداخت ارزی' },
  { id: 'r12', name: '📍 وضعیت بار', icon: '📍', type: 'count', group: 'cargoStatus', field: 'totalValue', chart: 'bar', desc: 'تعداد به تفکیک وضعیت بار' },
  { id: 'r13', name: '🔔 نیاز به تمدیدیه', icon: '🔔', type: 'count', group: 'bankGuaranteeExtension', field: 'totalValue', chart: 'table', desc: 'گزارش موارد نیاز به تمدید' },
  { id: 'r14', name: '🌍 صادرات خود', icon: '🌍', type: 'count', group: 'paymentType', field: 'totalValue', chart: 'pie', desc: 'گزارش صادرات خود (پیش‌پرداخت)' },
  { id: 'r15', name: '📝 سفارش‌های فعال', icon: '📝', type: 'count', group: 'proformaNumber', field: 'totalValue', chart: 'bar', desc: 'سفارش‌های در جریان (بدون ردیف)' },
  { id: 'r16', name: '📊 آمار روزانه', icon: '📊', type: 'count', group: 'declarationDate', field: 'totalValue', chart: 'line', desc: 'تعداد اظهارنامه‌های امروز' },
  { id: 'r17', name: '📈 آمار هفتگی', icon: '📈', type: 'count', group: 'declarationDate', field: 'totalValue', chart: 'line', desc: 'تعداد اظهارنامه‌های هفته جاری' },
  { id: 'r18', name: '📉 آمار ماهانه', icon: '📉', type: 'count', group: 'declarationDate', field: 'totalValue', chart: 'line', desc: 'تعداد اظهارنامه‌های ماه جاری' },
  { id: 'r19', name: '📊 آمار سالانه', icon: '📊', type: 'count', group: 'declarationDate', field: 'totalValue', chart: 'bar', desc: 'تعداد اظهارنامه‌های سال جاری' },
  { id: 'r20', name: '💵 ارزش کاسته شده', icon: '💵', type: 'sum', group: 'goodsType', field: 'reducedValue1405', chart: 'bar', desc: 'جمع ارزش کاسته شده از سهمیه ۱۴۰۵' },
];

// ============================================
// Available Widgets (Master List)
// ============================================
const AVAILABLE_WIDGETS = [
  { id: 'totalRecords', name: 'تعداد کل اظهارنامه‌ها', icon: '📋', span: 1 },
  { id: 'totalValue', name: 'مجموع ارزش کل', icon: '💰', span: 1 },
  { id: 'distinctGoods', name: 'تعداد انواع کالا', icon: '📦', span: 1 },
  { id: 'distinctCurrencies', name: 'تعداد انواع ارز', icon: '💱', span: 1 },
  { id: 'distinctCustoms', name: 'تعداد گمرک‌ها', icon: '🏛️', span: 1 },
  { id: 'statusBreakdown', name: 'تفکیک بر اساس وضعیت', icon: '📊', span: 1 },
  { id: 'goodsBreakdown', name: 'تفکیک بر اساس نوع کالا', icon: '🛒', span: 1 },
  { id: 'currencyBreakdown', name: 'تفکیک بر اساس نوع ارز', icon: '💵', span: 1 },
  { id: 'customsBreakdown', name: 'تفکیک بر اساس گمرک', icon: '🏢', span: 1 },
  { id: 'yearBreakdown', name: 'تفکیک بر اساس سال', icon: '📅', span: 2 },
  { id: 'monthBreakdown', name: 'تفکیک بر اساس ماه', icon: '🗓️', span: 2 },
  { id: 'recentRecords', name: 'آخرین اظهارنامه‌ها', icon: '🆕', span: 1 },
  { id: 'topByValue', name: 'برترین‌ها از نظر ارزش', icon: '🏆', span: 1 },
  { id: 'depreciationBreakdown', name: 'وضعیت استهلاک ارز', icon: '💸', span: 1 },
  { id: 'quotaUsage', name: 'مصرف سهمیه ارزی', icon: '📈', span: 1 },
  { id: 'refundBreakdown', name: 'وضعیت استرداد', icon: '↩️', span: 1 },
  { id: 'obligationBreakdown', name: 'وضعیت رفع تعهد', icon: '✅', span: 1 },
  { id: 'pendingAllocations', name: 'تخصیص‌های در انتظار', icon: '⏳', span: 1 },
  { id: 'allocationDays', name: 'میانگین روزهای انتظار تخصیص', icon: '⏱️', span: 1 },
  { id: 'clearanceStatus', name: 'وضعیت ترخیص', icon: '🚛', span: 1 },
  { id: 'paymentType', name: 'نوع پرداخت ارزی', icon: '💳', span: 1 },
  { id: 'cargoStatus', name: 'وضعیت بار', icon: '📍', span: 1 },
  { id: 'extensionNeeded', name: 'نیاز به تمدیدیه', icon: '🔔', span: 1 },
  { id: 'activeOrders', name: 'سفارش‌های فعال (بدون ردیف)', icon: '📝', span: 1 },
  { id: 'exportedGoods', name: 'صادرات خود (پیش‌پرداخت)', icon: '🌍', span: 1 },
];

// ============================================
// Event Listeners
// ============================================
function setupEventListeners() {
  // Navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(link.dataset.view);
    });
  });

  // Menu toggle
  document.getElementById('menu-toggle').addEventListener('click', () => {
    document.querySelector('.sidebar').classList.toggle('collapsed');
  });

  // Theme picker
  const themeToggle = document.getElementById('theme-toggle');
  const themePicker = document.getElementById('theme-picker');
  if (themeToggle && themePicker) {
    themeToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      themePicker.style.display = themePicker.style.display === 'none' ? 'block' : 'none';
    });
    document.addEventListener('click', () => {
      themePicker.style.display = 'none';
    });
    themePicker.querySelectorAll('.theme-option').forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        STATE.theme = opt.dataset.theme;
        applyTheme();
        saveData();
        updateActiveThemeOption();
        themePicker.style.display = 'none';
        toast('تم تغییر کرد: ' + opt.querySelector('span:last-child').textContent, 'success');
      });
    });
  }

  // Notifications button
  const notifBtn = document.getElementById('notifications-btn');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => switchView('notifications'));
  }

  // Notification filters
  document.querySelectorAll('.notif-filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.notif-filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      STATE.notifFilter = chip.dataset.filter;
      renderNotificationsList();
    });
  });

  // Refresh notifications
  const refreshNotif = document.getElementById('refresh-notifications');
  if (refreshNotif) {
    refreshNotif.addEventListener('click', () => {
      updateNotifications();
      renderNotificationsView();
      toast('اعلانات به‌روزرسانی شد', 'success');
    });
  }

  // Export notifications
  const exportNotif = document.getElementById('export-notifications');
  if (exportNotif) {
    exportNotif.addEventListener('click', () => exportNotificationsAsExcel());
  }

  // Global search
  document.getElementById('global-search').addEventListener('input', (e) => {
    document.getElementById('search-input').value = e.target.value;
    STATE.filters.search = e.target.value;
    renderRecordsTable();
  });

  // Records view filters
  ['search-input', 'filter-status', 'filter-goods', 'filter-customs', 'filter-currency', 'filter-year', 'filter-bankMelli', 'filter-shippingMethod'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        STATE.filters.search = document.getElementById('search-input').value;
        STATE.filters.status = document.getElementById('filter-status').value;
        STATE.filters.goods = document.getElementById('filter-goods').value;
        STATE.filters.customs = document.getElementById('filter-customs').value;
        STATE.filters.currency = document.getElementById('filter-currency').value;
        STATE.filters.year = document.getElementById('filter-year').value;
        STATE.filters.bankMelli = document.getElementById('filter-bankMelli')?.value || '';
        STATE.filters.shippingMethod = document.getElementById('filter-shippingMethod')?.value || '';
        renderRecordsTable();
      });
    }
  });

  // Sort tabs in records view
  document.querySelectorAll('.sort-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.sort-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      STATE.sorting.mode = tab.dataset.sort;
      renderRecordsTable();
    });
  });

  // Column manager button (records view)
  const manageColsBtn = document.getElementById('manage-columns');
  if (manageColsBtn) {
    manageColsBtn.addEventListener('click', () => openColumnManager());
  }

  // Column manager button (admin view)
  const adminManageColsBtn = document.getElementById('admin-manage-columns');
  if (adminManageColsBtn) {
    adminManageColsBtn.addEventListener('click', () => {
      openColumnManager();
    });
  }

  // Buttons
  document.getElementById('new-record').addEventListener('click', () => openRecordForm());
  document.getElementById('new-record-btn').addEventListener('click', () => openRecordForm());
  document.getElementById('quick-add').addEventListener('click', () => openRecordForm());

  document.getElementById('export-records').addEventListener('click', () => exportFilteredRecords('excel'));
  document.getElementById('export-records-pdf').addEventListener('click', () => exportFilteredRecords('pdf'));
  document.getElementById('export-records-csv').addEventListener('click', () => exportFilteredRecords('csv'));

  // Dropdown toggle
  const dropdown = document.getElementById('export-dropdown');
  if (dropdown) {
    dropdown.querySelector('.btn').addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    });
    document.addEventListener('click', () => dropdown.classList.remove('active'));
  }

  document.getElementById('customize-dashboard').addEventListener('click', () => openCustomizeModal());
  document.getElementById('reset-dashboard').addEventListener('click', () => {
    if (confirm('داشبورد به حالت پیش‌فرض بازنشانی شود؟')) {
      STATE.dashboardWidgets = getDefaultWidgets();
      saveData();
      renderDashboard();
      toast('داشبورد بازنشانی شد', 'success');
    }
  });

  // Reports view handlers (new clean design)
  setupCaseLookup();

  const detailedPeriod = document.getElementById('detailed-period');
  if (detailedPeriod) {
    detailedPeriod.addEventListener('change', (e) => {
      document.getElementById('detailed-custom-range').style.display = e.target.value === 'custom' ? 'flex' : 'none';
    });
  }

  const detailedFilters = ['detailed-status', 'detailed-goods', 'detailed-customs', 'detailed-bank', 'detailed-shipping', 'detailed-currency', 'detailed-date-field'];
  detailedFilters.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => {
      // Auto-update filters data when filters change
      if (STATE.detailedReport) generateDetailedReport();
    });
  });

  document.getElementById('detailed-search')?.addEventListener('input', () => {
    if (STATE.detailedReport) generateDetailedReport();
  });
  document.getElementById('detailed-sort')?.addEventListener('change', () => {
    if (STATE.detailedReport) generateDetailedReport();
  });
  document.getElementById('detailed-sort-dir')?.addEventListener('change', () => {
    if (STATE.detailedReport) generateDetailedReport();
  });

  document.getElementById('generate-detailed-report')?.addEventListener('click', () => generateDetailedReport());
  document.getElementById('detailed-select-all-cols')?.addEventListener('click', () => {
    const container = document.getElementById('detailed-columns-picker');
    if (container) {
      container.querySelectorAll('.multi-group-chip[data-field]').forEach(chip => {
        chip.classList.add('selected');
        updateChipX(chip);
      });
      toast('همه ستون‌ها انتخاب شدند', 'success');
    }
  });
  document.getElementById('export-detailed-excel')?.addEventListener('click', () => exportDetailedExcel());
  document.getElementById('export-detailed-pdf')?.addEventListener('click', () => exportDetailedPDF());
  document.getElementById('export-detailed-csv')?.addEventListener('click', () => exportDetailedCSV());

  document.getElementById('export-json').addEventListener('click', exportJSON);
  document.getElementById('export-csv').addEventListener('click', exportCSV);
  document.getElementById('export-excel').addEventListener('click', exportExcel);
  document.getElementById('export-pdf').addEventListener('click', exportPDF);
  document.getElementById('import-file').addEventListener('change', importJSON);
  document.getElementById('import-csv-file').addEventListener('change', importCSV);
  document.getElementById('paste-data').addEventListener('click', pasteData);
  document.getElementById('clear-data').addEventListener('click', clearAllData);

  // Modal
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });

  // Admin tabs
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('admin-' + tab.dataset.tab).classList.add('active');
      renderAdminPanel(tab.dataset.tab);
    });
  });
}

// ============================================
// View Management
// ============================================
function switchView(view) {
  STATE.currentView = view;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelector(`.nav-link[data-view="${view}"]`)?.classList.add('active');

  const titles = {
    dashboard: 'پیشخوان',
    records: 'لیست اظهارنامه‌ها',
    admin: 'مدیریت',
    reports: 'گزارش‌ها',
    backup: 'پشتیبان‌گیری'
  };
  document.getElementById('page-title').textContent = titles[view] || view;

  renderCurrentView();

  // Close mobile sidebar
  if (window.innerWidth <= 768) {
    document.querySelector('.sidebar').classList.add('collapsed');
  }
}

function renderCurrentView() {
  switch (STATE.currentView) {
    case 'dashboard': renderDashboard(); break;
    case 'notifications': renderNotificationsView(); break;
    case 'records': renderRecordsView(); break;
    case 'admin': renderAdminView(); break;
    case 'reports': renderReportsView(); break;
    case 'backup': renderBackupView(); break;
  }
}

// ============================================
// Notifications View
// ============================================
function renderNotificationsView() {
  updateNotifications();
  renderNotificationsSummary();
  renderNotificationsList();
}

function renderNotificationsSummary() {
  const container = document.getElementById('notifications-summary');
  if (!container) return;

  const notifs = STATE.notifications;
  const expired = notifs.filter(n => n.urgency === 'expired').length;
  const critical = notifs.filter(n => n.urgency === 'critical').length;
  const warning = notifs.filter(n => n.urgency === 'warning').length;
  const info = notifs.filter(n => n.urgency === 'info').length;
  const total = notifs.length;

  container.innerHTML = `
    <div class="notif-summary-card">
      <div class="notif-summary-icon">📋</div>
      <div class="notif-summary-content">
        <div class="notif-summary-value">${total.toLocaleString('fa-IR')}</div>
        <div class="notif-summary-label">کل اعلانات</div>
      </div>
    </div>
    <div class="notif-summary-card critical">
      <div class="notif-summary-icon">🔴</div>
      <div class="notif-summary-content">
        <div class="notif-summary-value">${expired.toLocaleString('fa-IR')}</div>
        <div class="notif-summary-label">منقضی شده</div>
      </div>
    </div>
    <div class="notif-summary-card critical">
      <div class="notif-summary-icon">⚠️</div>
      <div class="notif-summary-content">
        <div class="notif-summary-value">${critical.toLocaleString('fa-IR')}</div>
        <div class="notif-summary-label">بحرانی (کمتر از ۷ روز)</div>
      </div>
    </div>
    <div class="notif-summary-card warning">
      <div class="notif-summary-icon">🟡</div>
      <div class="notif-summary-content">
        <div class="notif-summary-value">${warning.toLocaleString('fa-IR')}</div>
        <div class="notif-summary-label">هشدار (کمتر از ۳۰ روز)</div>
      </div>
    </div>
    <div class="notif-summary-card info">
      <div class="notif-summary-icon">🔵</div>
      <div class="notif-summary-content">
        <div class="notif-summary-value">${info.toLocaleString('fa-IR')}</div>
        <div class="notif-summary-label">اطلاع‌رسانی (کمتر از ۹۰ روز)</div>
      </div>
    </div>
  `;

  // Update filter counts
  const orderCount = notifs.filter(n => n.type === 'order').length;
  const guaranteeCount = notifs.filter(n => n.type === 'guarantee').length;
  const obligationCount = notifs.filter(n => n.type === 'obligation').length;
  const allocationCount = notifs.filter(n => n.type === 'allocation').length;

  document.getElementById('count-all').textContent = total;
  document.getElementById('count-expired').textContent = expired;
  document.getElementById('count-critical').textContent = critical;
  document.getElementById('count-warning').textContent = warning;
  document.getElementById('count-info').textContent = info;
  document.getElementById('count-order').textContent = orderCount;
  document.getElementById('count-guarantee').textContent = guaranteeCount;
  document.getElementById('count-obligation').textContent = obligationCount;
  document.getElementById('count-allocation').textContent = allocationCount;
}

function renderNotificationsList() {
  const container = document.getElementById('notifications-list');
  if (!container) return;

  let notifs = STATE.notifications;

  // Apply filter
  const filter = STATE.notifFilter;
  if (filter === 'expired') notifs = notifs.filter(n => n.urgency === 'expired');
  else if (filter === 'critical') notifs = notifs.filter(n => n.urgency === 'critical');
  else if (filter === 'warning') notifs = notifs.filter(n => n.urgency === 'warning');
  else if (filter === 'info') notifs = notifs.filter(n => n.urgency === 'info');
  else if (filter === 'type:order') notifs = notifs.filter(n => n.type === 'order');
  else if (filter === 'type:guarantee') notifs = notifs.filter(n => n.type === 'guarantee');
  else if (filter === 'type:obligation') notifs = notifs.filter(n => n.type === 'obligation');
  else if (filter === 'type:allocation') notifs = notifs.filter(n => n.type === 'allocation');

  if (!notifs.length) {
    container.innerHTML = `
      <div class="notifications-empty">
        <div class="empty-icon">🎉</div>
        <h3>عالی! اعلانی برای نمایش وجود ندارد</h3>
        <p>در این دسته هیچ سررسید یا اعلانی یافت نشد.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = notifs.map(n => {
    const badgeText = getUrgencyLabel(n.daysLeft);
    const urgencyClass = n.urgency;
    return `
      <div class="notification-item ${urgencyClass}">
        <div class="notif-item-header">
          <div class="notif-item-title">
            <span>${n.typeLabel}</span>
          </div>
          <span class="notif-item-badge ${urgencyClass}">${badgeText}</span>
        </div>
        <div class="notif-item-meta">
          ${n.record.rowNumber ? `<span class="notif-item-meta-item">📌 ردیف: ${n.record.rowNumber}</span>` : ''}
          ${n.record.declarationSerial ? `<span class="notif-item-meta-item">📄 ${n.record.declarationSerial}</span>` : ''}
          ${n.record.proformaNumber ? `<span class="notif-item-meta-item">📋 ${n.record.proformaNumber}</span>` : ''}
          ${n.record.customs ? `<span class="notif-item-meta-item">🏛️ ${n.record.customs}</span>` : ''}
          ${n.record.goodsType ? `<span class="notif-item-meta-item">📦 ${n.record.goodsType}</span>` : ''}
        </div>
        <div class="notif-item-description">${escapeHtml(n.description)}</div>
        <div class="notif-item-actions">
          <button class="btn btn-secondary" onclick="viewRecordById('${n.record.id}')">👁️ مشاهده رکورد</button>
          <button class="btn btn-primary" onclick="editRecordById('${n.record.id}')">✏️ ویرایش</button>
        </div>
      </div>
    `;
  }).join('');
}

function viewRecordById(id) {
  switchView('records');
  setTimeout(() => viewRecord(id), 100);
}

function editRecordById(id) {
  switchView('admin');
  setTimeout(() => openRecordForm(id), 100);
}

// ============================================
// Dashboard
// ============================================
function renderDashboard() {
  const container = document.getElementById('dashboard-widgets');
  container.innerHTML = '';
  STATE.dashboardWidgets.forEach(widgetId => {
    const widget = document.createElement('div');
    widget.className = 'widget';
    const meta = AVAILABLE_WIDGETS.find(w => w.id === widgetId);
    if (meta && meta.span === 2) widget.classList.add('span-2');
    if (meta && meta.span === 3) widget.classList.add('span-3');
    widget.dataset.widgetId = widgetId;
    widget.innerHTML = renderWidget(widgetId);
    widget.querySelector('.widget-remove')?.addEventListener('click', () => {
      STATE.dashboardWidgets = STATE.dashboardWidgets.filter(w => w !== widgetId);
      saveData();
      renderDashboard();
      toast('ویجت حذف شد', 'success');
    });
    container.appendChild(widget);
  });
}

function renderWidget(widgetId) {
  const meta = AVAILABLE_WIDGETS.find(w => w.id === widgetId);
  if (!meta) return '';
  const data = computeWidgetData(widgetId);
  return `
    <button class="widget-remove" title="حذف">✕</button>
    <div class="widget-header">
      <span class="widget-title">${meta.name}</span>
      <span class="widget-icon">${meta.icon}</span>
    </div>
    ${data}
  `;
}

function computeWidgetData(widgetId) {
  const records = STATE.records.filter(r => !r.isDeleted);
  switch (widgetId) {
    case 'totalRecords':
      return `<div class="widget-value">${records.length.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">اظهارنامه ثبت شده</div>`;

    case 'totalValue':
      const total = records.reduce((sum, r) => sum + (parseFloat(r.totalValue) || 0), 0);
      return `<div class="widget-value">${formatNumber(total)}</div>
              <div class="widget-meta">مجموع ارزش به ارزش‌های مختلف</div>`;

    case 'distinctGoods':
      const goods = new Set(records.map(r => r.goodsType).filter(Boolean));
      return `<div class="widget-value">${goods.size.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">نوع کالای متفاوت</div>`;

    case 'distinctCurrencies':
      const currencies = new Set(records.map(r => r.currency).filter(Boolean));
      return `<div class="widget-value">${currencies.size.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">نوع ارز استفاده شده</div>`;

    case 'distinctCustoms':
      const customs = new Set(records.map(r => r.customs).filter(Boolean));
      return `<div class="widget-value">${customs.size.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">گمرک مختلف</div>`;

    case 'statusBreakdown':
      return renderBarWidget(groupBy(records, 'status'));

    case 'goodsBreakdown':
      return renderBarWidget(groupBy(records, 'goodsType'));

    case 'currencyBreakdown':
      return renderBarWidget(groupBy(records, 'currency'));

    case 'customsBreakdown':
      return renderBarWidget(groupBy(records, 'customs'));

    case 'yearBreakdown': {
      const byYear = {};
      records.forEach(r => {
        const year = extractYear(r.declarationDate);
        if (year) byYear[year] = (byYear[year] || 0) + 1;
      });
      return renderListWidget(byYear, 'تعداد در سال');
    }

    case 'monthBreakdown': {
      const byMonth = {};
      records.forEach(r => {
        const ym = extractYearMonth(r.declarationDate);
        if (ym) byMonth[ym] = (byMonth[ym] || 0) + 1;
      });
      return renderListWidget(byMonth, 'تعداد در ماه');
    }

    case 'recentRecords':
      const recent = records.slice(-5).reverse();
      return `<ul class="widget-list">${recent.map(r => `
        <li>
          <span class="label">ردیف ${r.rowNumber || '—'} - ${r.goodsType || r.proformaNumber || '—'}</span>
          <span class="value">${r.customs || '—'}</span>
        </li>`).join('')}</ul>`;

    case 'topByValue':
      const top = [...records].sort((a, b) => (parseFloat(b.totalValue) || 0) - (parseFloat(a.totalValue) || 0)).slice(0, 5);
      return `<ul class="widget-list">${top.map(r => `
        <li>
          <span class="label">ردیف ${r.rowNumber || '—'} - ${r.goodsType || '—'}</span>
          <span class="value">${formatNumber(r.totalValue)} ${r.currency || ''}</span>
        </li>`).join('')}</ul>`;

    case 'depreciationBreakdown':
      return renderBarWidget(groupBy(records, 'depreciationStatus'));

    case 'quotaUsage':
      const usage = groupBy(records, 'quotaUsagePercent');
      return renderBarWidget(usage);

    case 'refundBreakdown':
      return renderBarWidget(groupBy(records, 'refundStatus'));

    case 'obligationBreakdown':
      return renderBarWidget(groupBy(records, 'obligationStatus'));

    case 'pendingAllocations':
      const pending = records.filter(r => r.allocationDate && !r.allocationDate.includes('تخصیص یافته') && r.allocationDate).length;
      return `<div class="widget-value">${pending.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">در انتظار تخصیص ارز</div>`;

    case 'allocationDays':
      const days = records.map(r => parseFloat(r.allocationDays) || 0).filter(d => d > 0);
      const avg = days.length ? Math.round(days.reduce((a, b) => a + b, 0) / days.length) : 0;
      return `<div class="widget-value">${avg.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">میانگین روز</div>`;

    case 'clearanceStatus':
      return renderBarWidget(groupBy(records, 'clearanceStatus'));

    case 'paymentType':
      return renderBarWidget(groupBy(records, 'paymentType'));

    case 'cargoStatus':
      return renderBarWidget(groupBy(records, 'cargoStatus'));

    case 'extensionNeeded':
      const need = records.filter(r => r.bankGuaranteeExtension && r.bankGuaranteeExtension.includes('تمدید')).length;
      return `<div class="widget-value">${need.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">نیاز به تمدیدیه</div>`;

    case 'activeOrders':
      const active = records.filter(r => !r.rowNumber && r.orderNumber).length;
      return `<div class="widget-value">${active.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">سفارش‌های در جریان</div>`;

    case 'exportedGoods':
      const exp = records.filter(r => r.paymentType && r.paymentType.includes('صادرات')).length;
      return `<div class="widget-value">${exp.toLocaleString('fa-IR')}</div>
              <div class="widget-meta">صادرات خود</div>`;

    default:
      return '<div class="widget-meta">بدون داده</div>';
  }
}

function renderBarWidget(data) {
  const entries = Object.entries(data).filter(([k]) => k).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const max = Math.max(...entries.map(([, v]) => v));
  if (!entries.length) return '<div class="widget-meta">داده‌ای موجود نیست</div>';
  return `<div class="widget-content">${entries.map(([k, v]) => `
    <div class="widget-bar">
      <span class="widget-bar-label" title="${k}">${k}</span>
      <div class="widget-bar-track">
        <div class="widget-bar-fill" style="width: ${(v / max * 100).toFixed(1)}%"></div>
      </div>
      <span class="widget-bar-value">${v.toLocaleString('fa-IR')}</span>
    </div>`).join('')}</div>`;
}

function renderListWidget(data, label) {
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1]).slice(0, 8);
  if (!entries.length) return '<div class="widget-meta">داده‌ای موجود نیست</div>';
  return `<ul class="widget-list">${entries.map(([k, v]) => `
    <li><span class="label">${k}</span><span class="value">${v.toLocaleString('fa-IR')}</span></li>
  `).join('')}</ul>`;
}

function groupBy(records, field) {
  const result = {};
  records.forEach(r => {
    const v = r[field];
    if (v !== undefined && v !== null && v !== '') {
      result[v] = (result[v] || 0) + 1;
    }
  });
  return result;
}

// ============================================
// Records View
// ============================================
function renderRecordsView() {
  populateFilters();
  renderRecordsTable();
}

function populateFilters() {
  const records = STATE.records.filter(r => !r.isDeleted);
  const fillSelect = (id, values) => {
    const select = document.getElementById(id);
    const current = select.value;
    select.innerHTML = '<option value="">همه</option>' +
      [...new Set(values)].filter(Boolean).sort().map(v => `<option value="${escapeHtml(v)}">${v}</option>`).join('');
    select.value = current;
  };
  fillSelect('filter-status', records.map(r => r.status));
  fillSelect('filter-goods', records.map(r => r.goodsType));
  fillSelect('filter-customs', records.map(r => r.customs));
  fillSelect('filter-currency', records.map(r => r.currency));
  fillSelect('filter-year', records.map(r => extractYear(r.declarationDate)).filter(Boolean));
  fillSelect('filter-bankMelli', records.map(r => r.bankMelli));
  fillSelect('filter-shippingMethod', records.map(r => r.shippingMethod));
}

function renderRecordsTable() {
  let records = STATE.records.filter(r => !r.isDeleted);

  // Apply filters
  const { search, status, goods, customs, currency, year, bankMelli, shippingMethod } = STATE.filters;
  if (search) {
    const s = search.toLowerCase();
    records = records.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(s)));
  }
  if (status) records = records.filter(r => r.status === status);
  if (goods) records = records.filter(r => r.goodsType === goods);
  if (customs) records = records.filter(r => r.customs === customs);
  if (currency) records = records.filter(r => r.currency === currency);
  if (year) records = records.filter(r => extractYear(r.declarationDate) === year);
  if (bankMelli) records = records.filter(r => r.bankMelli === bankMelli);
  if (shippingMethod) records = records.filter(r => r.shippingMethod === shippingMethod);

  // Sort based on mode
  const sortMode = STATE.sorting.mode || 'default';
  if (sortMode === 'default') {
    // Default: pre-registrations (no declarationSerial) first, then by row number
    records.sort((a, b) => {
      const aHasSerial = !!a.declarationSerial;
      const bHasSerial = !!b.declarationSerial;
      if (aHasSerial !== bHasSerial) return aHasSerial ? 1 : -1; // pre-reg first
      // Both same type, sort by row number
      const ar = parseInt(a.rowNumber) || 999999;
      const br = parseInt(b.rowNumber) || 999999;
      return ar - br;
    });
  } else if (sortMode === 'declarationDate') {
    records.sort((a, b) => {
      // Pre-registrations first
      const aHasSerial = !!a.declarationSerial;
      const bHasSerial = !!b.declarationSerial;
      if (aHasSerial !== bHasSerial) return aHasSerial ? 1 : -1;
      // Both same type, sort by declaration date (Persian date)
      const ad = parsePersianDate(a.declarationDate);
      const bd = parsePersianDate(b.declarationDate);
      if (!ad && !bd) return 0;
      if (!ad) return 1;
      if (!bd) return -1;
      return bd - ad; // newest first
    });
  } else if (sortMode === 'allocationDate') {
    records.sort((a, b) => {
      const aHasSerial = !!a.declarationSerial;
      const bHasSerial = !!b.declarationSerial;
      if (aHasSerial !== bHasSerial) return aHasSerial ? 1 : -1;
      const ad = parsePersianDate(a.allocationDate) || parsePersianDate(a.declarationDate);
      const bd = parsePersianDate(b.allocationDate) || parsePersianDate(b.declarationDate);
      if (!ad && !bd) return 0;
      if (!ad) return 1;
      if (!bd) return -1;
      return bd - ad;
    });
  } else if (sortMode === 'customs' || sortMode === 'bankMelli' || sortMode === 'shippingMethod') {
    records.sort((a, b) => {
      const aHasSerial = !!a.declarationSerial;
      const bHasSerial = !!b.declarationSerial;
      if (aHasSerial !== bHasSerial) return aHasSerial ? 1 : -1;
      const av = (a[sortMode] || '').toString();
      const bv = (b[sortMode] || '').toString();
      if (!av && !bv) return 0;
      if (!av) return 1;
      if (!bv) return -1;
      return av.localeCompare(bv, 'fa');
    });
  } else {
    // Default sort by row number
    const { field, direction } = STATE.sorting;
    records.sort((a, b) => {
      let av = a[field], bv = b[field];
      if (field === 'rowNumber') {
        av = parseInt(av) || 999999;
        bv = parseInt(bv) || 999999;
      }
      if (typeof av === 'string') av = av.toLowerCase();
      if (typeof bv === 'string') bv = bv.toLowerCase();
      if (av < bv) return direction === 'asc' ? -1 : 1;
      if (av > bv) return direction === 'asc' ? 1 : -1;
      return 0;
    });
  }

  // Add section dividers
  const preRegistrations = records.filter(r => !r.declarationSerial);
  const withDeclarations = records.filter(r => r.declarationSerial);

  document.getElementById('records-count').textContent =
    `${records.length.toLocaleString('fa-IR')} رکورد (${preRegistrations.length.toLocaleString('fa-IR')} پیش‌ثبت + ${withDeclarations.length.toLocaleString('fa-IR')} اظهارنامه)`;

  // Use user-configured columns
  const cols = STATE.tableColumns.filter(c => c.visible);

  // Helper to render cell value for a column (returns content only, no <td>)
  const renderCell = (r, col) => {
    const val = r[col.field];
    switch (col.field) {
      case 'rowNumber':
        return r.rowNumber || '—';
      case 'declarationSerial':
        return val || '<span style="color: var(--warning); font-weight: 600;">بدون شماره</span>';
      case 'declarationDate':
        return val || '—';
      case 'allocationDate':
        return val || '—';
      case 'validityDate':
        return val || '—';
      case 'customs':
        return val || '—';
      case 'bankMelli':
        return val || '—';
      case 'shippingMethod':
        return val || '—';
      case 'totalValue':
        return val ? formatNumber(val) : '—';
      case 'currency':
        return val || '—';
      case 'status':
        return `<span class="badge ${getStatusBadge(val)}">${val || '—'}</span>`;
      case 'goodsType':
        return val || '—';
      case 'orderNumber':
        return val || '—';
      case 'proformaNumber':
        return val || '—';
      case 'sataNumber':
        return val || '—';
      case 'reducedValue1405':
        return val ? formatNumber(val) : '—';
      case 'containerCount':
        return val || '—';
      case 'cargoStatus':
        return val || '—';
      case 'depreciationStatus':
        return val || '—';
      case 'refundStatus':
        return val || '—';
      case 'obligationStatus':
        return val || '—';
      case 'bankGuaranteeStatus':
        return val || '—';
      case 'bankGuaranteeExtension':
        return val || '—';
      case 'checkIssuanceStatus':
        return val || '—';
      case 'tenPercentGuaranteeStatus':
        return val || '—';
      case 'clearanceStatus':
        return val || '—';
      case 'paymentType':
        return val || '—';
      case 'quotaUsagePercent':
        return val || '—';
      case 'allocationDays':
        return val || '—';
      case 'notes':
        return val ? (val.length > 50 ? val.substring(0, 50) + '...' : val) : '—';
      default:
        return val || '—';
    }
  };

  let rowHtml = '';
  let lastWasPreReg = null;
  records.slice(0, 500).forEach(r => {
    const isPreReg = !r.declarationSerial;
    if (lastWasPreReg !== null && lastWasPreReg !== isPreReg) {
      rowHtml += `<tr class="section-divider"><td colspan="${cols.length + 1}" style="background: var(--primary-light); color: var(--primary); text-align: center; padding: 8px; font-weight: 600;">
        ${isPreReg ? '↓ اظهارنامه‌ها (دارای شماره) ↓' : '↓ پیش‌ثبت‌ها (بدون شماره اظهارنامه) ↓'}
      </td></tr>`;
    }
    lastWasPreReg = isPreReg;
    rowHtml += `<tr data-id="${r.id}" ${isPreReg ? 'style="background: rgba(245, 158, 11, 0.05);"' : ''}>${cols.map(c => {
      const cellContent = renderCell(r, c);
      const cellValue = r[c.field] || '';
      // Add title attribute for long text
      const titleAttr = String(cellValue).length > 30 ? ` title="${escapeHtml(cellValue)}"` : '';
      return `<td${titleAttr}>${cellContent}</td>`;
    }).join('')}<td><div class="row-actions">
      <button class="row-btn" data-action="edit" data-id="${r.id}" title="ویرایش">✏️</button>
      <button class="row-btn" data-action="view" data-id="${r.id}" title="مشاهده">👁️</button>
      <button class="row-btn delete" data-action="delete" data-id="${r.id}" title="حذف">🗑️</button>
    </div></td></tr>`;
  });

  const html = `<table class="data-table">
    <thead>
      <tr>
        ${cols.map((c, idx) => `<th draggable="${!c.locked}" data-field="${c.field}" data-col-index="${idx}" title="${c.locked ? 'این ستون قابل جابجایی نیست' : 'برای جابجایی بکشید و رها کنید'}">
          <span class="drag-handle">⋮⋮</span>
          <span class="th-content">${c.label}</span>
          <span class="sort-icon">↕</span>
        </th>`).join('')}
        <th>عملیات</th>
      </tr>
    </thead>
    <tbody>
      ${records.length === 0 ? `<tr class="empty-row"><td colspan="${cols.length + 1}">هیچ رکوردی یافت نشد</td></tr>` : rowHtml}
    </tbody>
  </table>`;

  document.getElementById('records-table-container').innerHTML = html;

  setupTableColumnDragDrop();
  setupTableSortHandlers();
  setupTableRowActions();
}

// Setup drag-and-drop for table columns
function setupTableColumnDragDrop() {
  const headers = document.querySelectorAll('.data-table th[draggable="true"]');
  let draggedIndex = null;

  headers.forEach((th, idx) => {
    th.addEventListener('dragstart', (e) => {
      if (th.dataset.colIndex === undefined) return;
      draggedIndex = parseInt(th.dataset.colIndex);
      th.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', draggedIndex);
    });

    th.addEventListener('dragend', (e) => {
      th.classList.remove('dragging');
      document.querySelectorAll('.data-table th').forEach(h => h.classList.remove('drag-over'));
      draggedIndex = null;
    });

    th.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      th.classList.add('drag-over');
    });

    th.addEventListener('dragleave', (e) => {
      th.classList.remove('drag-over');
    });

    th.addEventListener('drop', (e) => {
      e.preventDefault();
      e.stopPropagation();
      th.classList.remove('drag-over');

      const sourceIdx = parseInt(e.dataTransfer.getData('text/plain'));
      const targetIdx = parseInt(th.dataset.colIndex);

      if (sourceIdx === targetIdx || isNaN(sourceIdx) || isNaN(targetIdx)) return;

      // Reorder STATE.tableColumns based on visible columns
      const visibleCols = STATE.tableColumns.filter(c => c.visible);
      const [moved] = visibleCols.splice(sourceIdx, 1);
      visibleCols.splice(targetIdx, 0, moved);

      // Rebuild STATE.tableColumns with new order
      const newOrder = visibleCols.map(c => c.field);
      const newTableColumns = [];
      newOrder.forEach(f => {
        const col = STATE.tableColumns.find(c => c.field === f);
        if (col) newTableColumns.push(col);
      });
      // Add hidden columns at the end
      STATE.tableColumns.filter(c => !c.visible).forEach(c => newTableColumns.push(c));
      STATE.tableColumns = newTableColumns;

      saveData();
      renderRecordsTable();
      toast('ستون جابجا شد', 'success');
    });
  });
}

// Setup sort handlers for table headers
function setupTableSortHandlers() {
  document.querySelectorAll('.data-table th[data-field]').forEach(th => {
    th.addEventListener('click', (e) => {
      // Don't trigger sort on drag handle click
      if (e.target.classList.contains('drag-handle')) return;

      const field = th.dataset.field;
      if (STATE.sorting.mode === 'default' && STATE.sorting.field === field) {
        STATE.sorting.direction = STATE.sorting.direction === 'asc' ? 'desc' : 'asc';
      } else {
        STATE.sorting = { mode: 'default', field, direction: 'asc' };
      }
      renderRecordsTable();
    });
  });
}

// Setup row action handlers
function setupTableRowActions() {
  document.querySelectorAll('.row-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      if (action === 'edit') openRecordForm(id);
      else if (action === 'view') viewRecord(id);
      else if (action === 'delete') deleteRecord(id);
    });
  });
}

// ============================================
// Column Manager
// ============================================
function openColumnManager() {
  const html = `
    <p style="margin-bottom: 16px; color: var(--text-muted); font-size: 13px;">
      ستون‌هایی که می‌خواهید در جدول نمایش داده شوند را انتخاب کنید. 
      برای تغییر ترتیب، هدر ستون را در جدول بکشید و رها کنید.
    </p>
    <div class="column-manager">
      ${STATE.tableColumns.map((c, idx) => `
        <label class="column-toggle ${c.locked ? 'locked' : ''}">
          <input type="checkbox" data-field="${c.field}" ${c.visible ? 'checked' : ''} ${c.locked ? 'disabled' : ''}>
          <span class="column-name">${c.label}</span>
          ${c.locked ? '<span class="column-locked">🔒</span>' : ''}
        </label>
      `).join('')}
    </div>
    <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); display: flex; gap: 8px;">
      <button class="btn btn-secondary" id="reset-columns">🔄 بازنشانی به پیش‌فرض</button>
      <button class="btn btn-primary" id="apply-columns">✅ اعمال</button>
    </div>
  `;

  openModal('⚙️ مدیریت ستون‌ها', html, () => {
    STATE.tableColumns.forEach(c => {
      const cb = document.querySelector(`.column-toggle input[data-field="${c.field}"]`);
      if (cb && !c.locked) {
        c.visible = cb.checked;
      }
    });
    saveData();
    renderRecordsTable();
    if (STATE.currentView === 'admin') renderAdminView();
    closeModal();
    toast('ستون‌ها به‌روزرسانی شدند', 'success');
  });

  // Reset columns handler
  setTimeout(() => {
    const resetBtn = document.getElementById('reset-columns');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        STATE.tableColumns = JSON.parse(JSON.stringify(DEFAULT_TABLE_COLUMNS));
        saveData();
        renderRecordsTable();
        openColumnManager(); // Reopen
        toast('ستون‌ها بازنشانی شدند', 'success');
      });
    }
  }, 0);
}

function getStatusBadge(status) {
  if (!status) return 'badge-gray';
  if (status.includes('پروانه')) return 'badge-success';
  if (status.includes('اظهار')) return 'badge-info';
  if (status.includes('ابطال')) return 'badge-danger';
  if (status.includes('در راه')) return 'badge-warning';
  return 'badge-gray';
}

// ============================================
// Admin View
// ============================================
function renderAdminView() {
  renderAdminPanel('records');
}

function renderAdminPanel(panel) {
  if (panel === 'records') {
    renderAdminTable(STATE.records.filter(r => !r.isDeleted && !r.isDraft));
  } else if (panel === 'drafts') {
    renderAdminTable(STATE.drafts, true);
  } else if (panel === 'deleted') {
    renderAdminTable(STATE.deleted, false, true);
  }
}

function renderAdminTable(records, isDraft = false, isDeleted = false) {
  const id = isDraft ? 'admin-drafts' : isDeleted ? 'admin-deleted' : 'admin-records';

  // Use the same column configuration as the records view
  const cols = STATE.tableColumns.filter(c => c.visible);

  // Reuse the same cell renderer logic as records view
  const renderAdminCell = (r, field) => {
    const val = r[field];
    switch (field) {
      case 'rowNumber':
        return r.rowNumber || '—';
      case 'declarationSerial':
        return val || '<span style="color: var(--warning); font-weight: 600;">بدون شماره</span>';
      case 'totalValue':
      case 'reducedValue1405':
        return val ? formatNumber(val) : '—';
      case 'status':
        return `<span class="badge ${getStatusBadge(val)}">${val || '—'}</span>`;
      default:
        return val || '—';
    }
  };

  const headers = cols.map(c => `<th>${c.label}</th>`).join('') + '<th>عملیات</th>';

  const rows = records.map(r => {
    const cells = cols.map(c => {
      const content = renderAdminCell(r, c.field);
      const titleAttr = String(r[c.field] || '').length > 30 ? ` title="${escapeHtml(r[c.field])}"` : '';
      return `<td${titleAttr}>${content}</td>`;
    }).join('');
    const isPreReg = !r.declarationSerial;
    const rowStyle = isPreReg ? 'style="background: rgba(245, 158, 11, 0.05);"' : '';

    const actions = `
      <div class="row-actions">
        ${isDraft ? `<button class="row-btn" onclick="openRecordForm(null, '${r.id}')" title="ویرایش پیش‌نویس">✏️</button>` :
                    `<button class="row-btn" onclick="openRecordForm('${r.id}')" title="ویرایش">✏️</button>`}
        ${isDeleted ? `<button class="row-btn" onclick="restoreRecord('${r.id}')" title="بازیابی">↩️</button>
                        <button class="row-btn delete" onclick="permanentDelete('${r.id}')" title="حذف دائمی">❌</button>` :
                      `<button class="row-btn delete" onclick="deleteRecord('${r.id}')" title="حذف">🗑️</button>`}
      </div>
    `;

    return `<tr ${rowStyle}>${cells}<td>${actions}</td></tr>`;
  }).join('');

  const html = `<div class="table-container">
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>${headers}</tr>
        </thead>
        <tbody>
          ${records.length === 0 ? `<tr class="empty-row"><td colspan="${cols.length + 1}">هیچ رکوردی موجود نیست</td></tr>` : rows}
        </tbody>
      </table>
    </div>
  </div>`;
  document.getElementById(id).innerHTML = html;
}

// ============================================
// Reports View (REDESIGNED - Each Row = One Case)
// ============================================
function renderReportsView() {
  // Populate filter dropdowns
  populateDetailedFilters();
  
  // Populate column picker
  renderDetailedColumnsPicker();
  
  // Auto-generate report on first view
  setTimeout(() => {
    if (STATE.records.length > 0 && !STATE.detailedReport) {
      generateDetailedReport();
    }
  }, 100);
}

// ============================================
// Quick Case Lookup (by any number)
// ============================================
function setupCaseLookup() {
  const input = document.getElementById('case-lookup-input');
  const btn = document.getElementById('case-lookup-btn');
  const clearBtn = document.getElementById('case-lookup-clear');
  const result = document.getElementById('case-lookup-result');

  if (!input || !btn) return;

  const performLookup = () => {
    const query = input.value.trim();
    if (!query) {
      result.innerHTML = '';
      return;
    }

    const records = STATE.records.filter(r => !r.isDeleted);
    const found = records.filter(r => {
      return String(r.rowNumber || '').includes(query) ||
             String(r.declarationSerial || '').includes(query) ||
             String(r.orderNumber || '').includes(query) ||
             String(r.sataNumber || '').includes(query) ||
             String(r.proformaNumber || '').includes(query) ||
             String(r.validityDate || '').includes(query);
    });

    if (found.length === 0) {
      result.innerHTML = `<div style="padding: 20px; text-align: center; background: var(--warning-light); border-radius: var(--radius); color: var(--warning);">
        <span style="font-size: 24px;">🔍</span>
        <p style="margin-top: 8px; font-weight: 600;">پرونده‌ای با شماره "${escapeHtml(query)}" یافت نشد</p>
      </div>`;
      return;
    }

    if (found.length === 1) {
      // Show full details for single match
      result.innerHTML = renderCaseDetail(found[0]);
    } else {
      // Show list for multiple matches
      result.innerHTML = `<div style="padding: 12px; background: var(--info-light); border-radius: var(--radius); color: var(--info); margin-bottom: 12px;">
        <strong>${found.length} پرونده</strong> با این جستجو یافت شد:
      </div>` + found.map(r => renderCaseSummary(r)).join('');
    }
  };

  btn.addEventListener('click', performLookup);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performLookup();
  });
  clearBtn?.addEventListener('click', () => {
    input.value = '';
    result.innerHTML = '';
  });
}

// Render a complete case detail with all fields and warnings
function renderCaseDetail(record) {
  // Find related warnings
  const warnings = findWarningsForRecord(record);

  // Get allocation status
  const allocStatus = getAllocationStatus(record);

  // Group fields
  const groupedFields = {};
  FIELDS.forEach(f => {
    if (!groupedFields[f.group]) groupedFields[f.group] = [];
    groupedFields[f.group].push(f);
  });
  const groupLabels = {
    basic: '📋 اطلاعات پایه',
    values: '💰 ارزش‌ها',
    status: '📊 وضعیت',
    orders: '📝 سفارشات',
    allocation: '💱 تخصیص ارز',
    cargo: '📦 بار و کالا',
    financial: '🏦 وضعیت مالی'
  };

  let html = `<div style="background: var(--primary-light); padding: 12px; border-radius: var(--radius); margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
    <div>
      <strong style="color: var(--primary); font-size: 16px;">📋 پرونده: ${record.declarationSerial || record.proformaNumber || record.orderNumber || 'بدون شماره'}</strong>
      ${allocStatus ? `
        <div style="margin-top: 6px;">
          <span class="badge ${allocStatus.isAllocated ? 'badge-success' : (allocStatus.urgency === 'critical' ? 'badge-danger' : allocStatus.urgency === 'warning' ? 'badge-warning' : 'badge-info')}">
            💱 ${allocStatus.label}
          </span>
          ${allocStatus.daysSince !== null && !allocStatus.isAllocated ?
            `<span style="margin-right: 8px; font-size: 11px; color: var(--text-muted);">از ${allocStatus.daysSince} روز پیش در صف</span>` : ''}
        </div>
      ` : ''}
    </div>
    <div style="display: flex; gap: 8px;">
      <button class="btn btn-secondary" onclick="editRecordById('${record.id}')" style="padding: 6px 12px; font-size: 12px;">✏️ ویرایش</button>
      <button class="btn btn-secondary" onclick="exportCaseDetails('${record.id}')" style="padding: 6px 12px; font-size: 12px;">📥 خروجی</button>
    </div>
  </div>`;

  // Warnings section
  if (warnings.length > 0) {
    html += `<div style="margin-bottom: 16px;">
      <h3 style="color: var(--danger); font-size: 14px; margin-bottom: 8px;">🚨 هشدارها و سررسیدها (${warnings.length} مورد)</h3>
      <div style="display: grid; gap: 6px;">
        ${warnings.map(w => `<div class="notification-item ${w.urgency}" style="padding: 8px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span><strong>${w.typeLabel}</strong> - ${w.title}</span>
            <span class="notif-item-badge ${w.urgency}" style="font-size: 10px;">${getUrgencyLabel(w.daysLeft)}</span>
          </div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">${escapeHtml(w.description)}</div>
        </div>`).join('')}
      </div>
    </div>`;
  } else {
    html += `<div style="background: var(--success-light); color: var(--success); padding: 8px 12px; border-radius: var(--radius); margin-bottom: 16px; font-size: 13px;">
      ✓ هیچ هشدار یا سررسید فعالی برای این پرونده وجود ندارد
    </div>`;
  }

  // Fields grid
  html += `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">`;
  Object.entries(groupedFields).forEach(([group, fields]) => {
    html += `<fieldset style="grid-column: 1/-1; border: 1px solid var(--border); border-radius: var(--radius); padding: 12px; margin: 0;">
      <legend style="font-weight: 600; padding: 0 8px; color: var(--primary);">${groupLabels[group] || group}</legend>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px;">`;
    fields.forEach(f => {
      const val = record[f.key] || '—';
      const hasValue = record[f.key] && record[f.key].trim() !== '';
      html += `<div style="padding: 6px 8px; background: var(--bg-secondary); border-radius: 4px;">
        <div style="font-size: 10px; color: var(--text-muted); margin-bottom: 2px;">${f.label}</div>
        <div style="font-weight: 600; font-size: 12px; word-break: break-word; ${hasValue ? 'color: var(--text);' : 'color: var(--text-muted);'}">${val}</div>
      </div>`;
    });
    html += `</div></fieldset>`;
  });
  html += `</div>`;

  return html;
}

// Render a brief case summary for multiple matches
function renderCaseSummary(record) {
  const warnings = findWarningsForRecord(record);
  const warningCount = warnings.length;
  return `<div class="notification-item" style="cursor: pointer;" onclick="document.getElementById('case-lookup-result').innerHTML = renderCaseDetail(STATE.records.find(r => r.id === '${record.id}'))">
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <div>
        <strong>${record.declarationSerial || record.proformaNumber || record.orderNumber || 'بدون شماره'}</strong>
        <span style="color: var(--text-muted); font-size: 11px; margin-right: 8px;">ردیف ${record.rowNumber || '—'}</span>
      </div>
      ${warningCount > 0 ? `<span class="notif-item-badge warning">${warningCount} هشدار</span>` : `<span class="notif-item-badge normal">بدون هشدار</span>`}
    </div>
    <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
      ${record.goodsType || '—'} | ${record.customs || '—'} | ${record.totalValue ? formatNumber(record.totalValue) + ' ' + (record.currency || '') : '—'}
    </div>
  </div>`;
}

// Find all warnings/deadlines for a specific record
function findWarningsForRecord(record) {
  const allNotifs = STATE.notifications || analyzeDeadlines();
  return allNotifs.filter(n => n.record && n.record.id === record.id);
}

// ============================================
// Allocation Status Helper
// ============================================
function getAllocationStatus(record) {
  // Returns object with status info
  if (!record) return null;

  const allocation = record.allocationDate || '';
  const isAllocated = allocation.includes('تخصیص یافته') || allocation.includes('✓') || allocation.toLowerCase().includes('done');
  const status = isAllocated ? 'allocated' : 'pending';

  let daysSince = null;
  let queuePosition = null;
  let urgency = 'normal';

  if (!isAllocated && allocation.match(/\d/)) {
    // It's a date - calculate days since entered queue
    const date = extractPersianDate(allocation);
    if (date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const target = new Date(date);
      target.setHours(0, 0, 0, 0);
      daysSince = Math.round((today - target) / (1000 * 60 * 60 * 24));
      if (daysSince < 0) daysSince = 0; // future date
    }
  } else if (isAllocated) {
    // For allocated records, the "queue days" can come from allocationDays field
    daysSince = parseInt(record.allocationDays) || null;
  }

  if (daysSince !== null) {
    if (daysSince >= 60) urgency = 'critical';
    else if (daysSince >= 30) urgency = 'warning';
    else if (daysSince >= 14) urgency = 'info';
  }

  return {
    status,
    isAllocated,
    label: isAllocated ? 'تخصیص یافته ✓' : (daysSince !== null ? `در صف تخصیص (${daysSince} روز)` : 'در انتظار تخصیص'),
    daysSince,
    urgency
  };
}

// Export a single case to Excel
function exportCaseDetails(id) {
  const record = STATE.records.find(r => r.id == id);
  if (!record) return;

  const headers = FIELDS.map(f => f.label);
  const rows = [FIELDS.map(f => String(record[f.key] || '').replace(/"/g, '""'))];

  let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8">
<style>
  body { font-family: Tahoma, Arial; direction: rtl; }
  table { border-collapse: collapse; }
  th { background: #4f46e5; color: white; padding: 8px; border: 1px solid #ddd; }
  td { padding: 6px; border: 1px solid #ddd; }
</style>
</head>
<body>
<h2 style="text-align: center;">جزئیات پرونده: ${record.declarationSerial || record.proformaNumber || record.orderNumber || '—'}</h2>
<table>
<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
<tbody><tr>${rows[0].map(v => `<td>${escapeHtml(v)}</td>`).join('')}</tr></tbody>
</table>
</body>
</html>`;

  downloadFile(html, `case-${record.declarationSerial || record.orderNumber || Date.now()}.xls`, 'application/vnd.ms-excel;charset=utf-8');
  toast('جزئیات پرونده خروج شد', 'success');
}

// ============================================
// Detailed Report (Each row = One case)
// ============================================
function populateDetailedFilters() {
  const records = STATE.records.filter(r => !r.isDeleted);
  const fillSelect = (id, values) => {
    const select = document.getElementById(id);
    if (!select) return;
    const current = select.value;
    const firstOption = select.querySelector('option[value=""]');
    select.innerHTML = '';
    if (firstOption) select.appendChild(firstOption);
    [...new Set(values)].filter(Boolean).sort().forEach(v => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      select.appendChild(opt);
    });
    select.value = current;
  };
  fillSelect('detailed-goods', records.map(r => r.goodsType));
  fillSelect('detailed-customs', records.map(r => r.customs));
  fillSelect('detailed-bank', records.map(r => r.bankMelli));
  fillSelect('detailed-shipping', records.map(r => r.shippingMethod));
  fillSelect('detailed-currency', records.map(r => r.currency));
}

const DETAILED_REPORT_DEFAULT_COLUMNS = [
  'rowNumber', 'declarationSerial', 'declarationDate', 'validityDate',
  'customs', 'bankMelli', 'shippingMethod', 'goodsType', 'currency', 'totalValue', 'status'
];

const DETAILED_REPORT_PRESETS = {
  'همه ستون‌ها (۳۰ فیلد)': null, // null = all
  'اطلاعات اصلی': ['rowNumber', 'declarationSerial', 'declarationDate', 'validityDate', 'customs', 'bankMelli', 'shippingMethod', 'goodsType', 'currency', 'totalValue', 'status'],
  'اطلاعات مالی': ['rowNumber', 'declarationSerial', 'totalValue', 'currency', 'reducedValue1405', 'bankMelli', 'paymentType', 'quotaUsagePercent', 'depreciationStatus'],
  'وضعیت پرونده': ['rowNumber', 'declarationSerial', 'declarationDate', 'status', 'clearanceStatus', 'cargoStatus', 'obligationStatus', 'refundStatus'],
  'سررسیدها': ['rowNumber', 'declarationSerial', 'validityDate', 'bankGuaranteeExtension', 'tenPercentGuaranteeStatus', 'allocationDate', 'allocationDays'],
  'سفارشات': ['rowNumber', 'declarationSerial', 'orderNumber', 'sataNumber', 'proformaNumber', 'validityDate'],
  'گمرک و حمل': ['rowNumber', 'declarationSerial', 'customs', 'shippingMethod', 'containerCount', 'cargoStatus', 'goodsType'],
  'پیش‌فرض': DETAILED_REPORT_DEFAULT_COLUMNS
};

function renderDetailedColumnsPicker() {
  const container = document.getElementById('detailed-columns-picker');
  if (!container) return;

  const fields = FIELDS.filter(f => f.key !== 'id' && f.key !== 'isDraft' && f.key !== 'isDeleted' && f.key !== 'createdAt' && f.key !== 'updatedAt');

  container.innerHTML = `
    <div style="width: 100%; margin-bottom: 12px;">
      <strong style="font-size: 12px; color: var(--primary); display: block; margin-bottom: 6px;">📌 گزارش‌های آماده (یک کلیک انتخاب کنید):</strong>
      <div class="multi-group-picker" style="margin-bottom: 12px;">
        ${Object.keys(DETAILED_REPORT_PRESETS).map(name => 
          `<span class="multi-group-chip" data-preset="${name}">📋 ${name}</span>`
        ).join('')}
      </div>
      <strong style="font-size: 12px; color: var(--primary); display: block; margin-bottom: 6px;">🔧 یا انتخاب دستی ستون‌ها:</strong>
      <div style="display: flex; gap: 8px; margin-bottom: 8px;">
        <button type="button" class="btn btn-secondary" id="detailed-select-all" style="padding: 4px 10px; font-size: 11px;">انتخاب همه</button>
        <button type="button" class="btn btn-secondary" id="detailed-deselect-all" style="padding: 4px 10px; font-size: 11px;">حذف همه</button>
      </div>
    </div>
    <div class="multi-group-picker">${fields.map(f => {
      const isSelected = DETAILED_REPORT_DEFAULT_COLUMNS.includes(f.key);
      return `<span class="multi-group-chip ${isSelected ? 'selected' : ''}" data-field="${f.key}">${f.label}</span>`;
    }).join('')}</div>
  `;

  // Column chip handlers
  container.querySelectorAll('.multi-group-chip[data-field]').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
      updateChipX(chip);
    });
  });

  // Preset handlers
  container.querySelectorAll('.multi-group-chip[data-preset]').forEach(chip => {
    chip.addEventListener('click', () => {
      const presetName = chip.dataset.preset;
      const presetCols = DETAILED_REPORT_PRESETS[presetName];

      container.querySelectorAll('.multi-group-chip[data-field]').forEach(c => {
        let shouldSelect;
        if (presetCols === null) {
          shouldSelect = true; // All columns
        } else {
          shouldSelect = presetCols.includes(c.dataset.field);
        }
        c.classList.toggle('selected', shouldSelect);
        updateChipX(c);
      });

      container.querySelectorAll('.multi-group-chip[data-preset]').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      setTimeout(() => chip.classList.remove('selected'), 2000);

      const count = presetCols === null ? fields.length : presetCols.length;
      toast(`پیش‌تنظیم "${presetName}" - ${count} ستون`, 'success');
    });
  });

  // Action buttons
  document.getElementById('detailed-select-all')?.addEventListener('click', () => {
    container.querySelectorAll('.multi-group-chip[data-field]').forEach(chip => {
      chip.classList.add('selected');
      updateChipX(chip);
    });
  });
  document.getElementById('detailed-deselect-all')?.addEventListener('click', () => {
    container.querySelectorAll('.multi-group-chip[data-field]').forEach(chip => {
      chip.classList.remove('selected');
      updateChipX(chip);
    });
  });
}

function updateChipX(chip) {
  chip.querySelector('.x')?.remove();
  if (chip.classList.contains('selected')) {
    const x = document.createElement('span');
    x.className = 'x';
    x.textContent = '×';
    chip.prepend(x);
  }
}

function getSelectedDetailedColumns() {
  const container = document.getElementById('detailed-columns-picker');
  return [...container.querySelectorAll('.multi-group-chip[data-field].selected')].map(c => c.dataset.field);
}

function getDetailedFilteredRecords() {
  let records = STATE.records.filter(r => !r.isDeleted);

  // Search filter
  const search = document.getElementById('detailed-search')?.value || '';
  if (search) {
    const s = search.toLowerCase();
    records = records.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(s)));
  }

  // Period filter
  const period = document.getElementById('detailed-period')?.value || 'all';
  records = applyPeriodFilter(records, period);

  // Date range
  if (period === 'custom') {
    const dateField = document.getElementById('detailed-date-field')?.value || 'declarationDate';
    const from = parsePersianDate(document.getElementById('detailed-date-from')?.value || '');
    const to = parsePersianDate(document.getElementById('detailed-date-to')?.value || '');
    if (from || to) {
      records = records.filter(r => {
        const d = parsePersianDate(r[dateField]) || parseExpiryDate(r[dateField]);
        if (!d) return false;
        if (from && d < from) return false;
        if (to && d > to) return false;
        return true;
      });
    }
  }

  // Other filters
  const status = document.getElementById('detailed-status')?.value || '';
  const goods = document.getElementById('detailed-goods')?.value || '';
  const customs = document.getElementById('detailed-customs')?.value || '';
  const bank = document.getElementById('detailed-bank')?.value || '';
  const shipping = document.getElementById('detailed-shipping')?.value || '';
  const currency = document.getElementById('detailed-currency')?.value || '';

  if (status === 'pre_reg') {
    records = records.filter(r => !r.declarationSerial);
  } else if (status) {
    records = records.filter(r => r.status === status);
  }
  if (goods) records = records.filter(r => r.goodsType === goods);
  if (customs) records = records.filter(r => r.customs === customs);
  if (bank) records = records.filter(r => r.bankMelli === bank);
  if (shipping) records = records.filter(r => r.shippingMethod === shipping);
  if (currency) records = records.filter(r => r.currency === currency);

  // Sort
  const sortField = document.getElementById('detailed-sort')?.value || 'rowNumber';
  const sortDir = document.getElementById('detailed-sort-dir')?.value || 'asc';
  records.sort((a, b) => {
    let av = a[sortField], bv = b[sortField];
    if (sortField === 'rowNumber') {
      av = parseInt(av) || 999999;
      bv = parseInt(bv) || 999999;
    } else if (sortField === 'totalValue') {
      av = parseFloat(av) || 0;
      bv = parseFloat(bv) || 0;
    }
    if (typeof av === 'string') av = av.toLowerCase();
    if (typeof bv === 'string') bv = bv.toLowerCase();
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  return records;
}

function generateDetailedReport() {
  const selectedColumns = getSelectedDetailedColumns();

  if (selectedColumns.length === 0) {
    toast('حداقل یک ستون انتخاب کنید', 'warning');
    return;
  }

  const records = getDetailedFilteredRecords();

  STATE.detailedReport = {
    columns: selectedColumns,
    records
  };

  // Build table HTML
  const headers = selectedColumns.map(field => {
    const f = FIELDS.find(ff => ff.key === field);
    return `<th>${f ? f.label : field}</th>`;
  }).join('');

  const rows = records.map(r => {
    const warnings = findWarningsForRecord(r);
    const warningBadge = warnings.length > 0 ? 
      `<span style="background: var(--danger); color: white; padding: 1px 6px; border-radius: 8px; font-size: 9px; margin-right: 4px;">${warnings.length}</span>` : '';
    return `<tr style="cursor: pointer;" onclick="document.getElementById('case-lookup-result').innerHTML = renderCaseDetail(STATE.records.find(rec => rec.id === '${r.id}')); document.getElementById('case-lookup-result').scrollIntoView({behavior: 'smooth'});" title="کلیک برای مشاهده جزئیات و هشدارها">
      ${selectedColumns.map(field => {
        const val = r[field];
        if (field === 'status') {
          return `<td><span class="badge ${getStatusBadge(val)}">${val || '—'}</span></td>`;
        }
        if (field === 'totalValue' || field === 'reducedValue1405') {
          return `<td>${val ? formatNumber(val) : '—'}</td>`;
        }
        if (field === 'rowNumber') {
          return `<td><strong>${val || '—'}</strong>${warningBadge}</td>`;
        }
        return `<td>${val || '—'}</td>`;
      }).join('')}
    </tr>`;
  }).join('');

  const html = `
    <div class="report-meta" style="margin-bottom: 12px; padding: 12px; background: var(--bg-secondary); border-radius: var(--radius); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
      <div>
        <strong>📋 ${records.length.toLocaleString('fa-IR')} پرونده</strong> - ستون‌ها: <strong>${selectedColumns.length}</strong>
        <span style="color: var(--text-muted); font-size: 11px;"> (💡 روی هر ردیف کلیک کنید برای مشاهده جزئیات و هشدارها)</span>
      </div>
      <div class="report-export-buttons">
        <button class="btn btn-secondary" onclick="exportDetailedExcel()">📥 Excel</button>
        <button class="btn btn-secondary" onclick="exportDetailedPDF()">📄 PDF</button>
        <button class="btn btn-secondary" onclick="exportDetailedCSV()">📋 CSV</button>
      </div>
    </div>
    <div style="overflow-x: auto;">
      <table class="data-table detailed-table">
        <thead><tr>${headers}</tr></thead>
        <tbody>
          ${records.length === 0 ? '<tr><td colspan="100%" style="text-align: center; padding: 20px;">هیچ پرونده‌ای یافت نشد</td></tr>' : rows}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('detailed-report-result').innerHTML = html;
}

function exportDetailedExcel() {
  if (!STATE.detailedReport) {
    toast('ابتدا گزارش را ایجاد کنید', 'warning');
    return;
  }
  const { columns, records } = STATE.detailedReport;
  const headers = columns.map(f => f.label);
  const rowsHtml = records.map(r => 
    `<tr>${columns.map(f => {
      const val = String(r[f] || '').replace(/"/g, '""');
      return `<td>${val}</td>`;
    }).join('')}</tr>`
  ).join('');

  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8">
<style>
  body { font-family: Tahoma, Arial; direction: rtl; }
  h2 { text-align: center; color: #4f46e5; }
  table { border-collapse: collapse; width: 100%; margin-top: 20px; }
  th { background: #4f46e5; color: white; padding: 8px; border: 1px solid #ddd; }
  td { padding: 6px; border: 1px solid #ddd; }
  tr:nth-child(even) { background: #f9fafb; }
</style>
</head>
<body>
<h2>گزارش پرونده‌های واردات - ${records.length} پرونده</h2>
<table>
<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
<tbody>${rowsHtml}</tbody>
</table>
</body>
</html>`;

  downloadFile(html, `cases-${Date.now()}.xls`, 'application/vnd.ms-excel;charset=utf-8');
  toast('فایل Excel دانلود شد', 'success');
}

function exportDetailedPDF() {
  if (!STATE.detailedReport) {
    toast('ابتدا گزارش را ایجاد کنید', 'warning');
    return;
  }
  const { columns, records } = STATE.detailedReport;
  const printWindow = window.open('', '_blank', 'width=900,height=700');

  const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<title>گزارش پرونده‌ها - PDF</title>
<style>
  @page { size: A4 landscape; margin: 1cm; }
  body { font-family: Tahoma, Arial; direction: rtl; padding: 20px; color: #000; font-size: 10px; }
  h1 { text-align: center; color: #4f46e5; border-bottom: 3px solid #4f46e5; padding-bottom: 10px; }
  .meta { background: #f0f0f0; padding: 12px; margin: 10px 0; border-radius: 5px; text-align: center; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; }
  th { background: #4f46e5; color: white; padding: 6px; border: 1px solid #333; text-align: right; font-size: 9px; }
  td { padding: 4px; border: 1px solid #999; text-align: right; font-size: 8px; }
  tr:nth-child(even) { background: #f5f5f5; }
  .footer { text-align: center; margin-top: 20px; font-size: 9px; color: #999; }
  @media print { .no-print { display: none; } body { padding: 0; } }
  .print-btn { position: fixed; top: 10px; left: 10px; padding: 10px 20px; background: #4f46e5; color: white; border: none; border-radius: 5px; cursor: pointer; }
</style>
</head>
<body>
<button class="print-btn no-print" onclick="window.print()">🖨️ چاپ / ذخیره PDF</button>
<h1>سامانه تجارت خارجی شرکت ایران زاک</h1>
<h2 style="text-align: center;">گزارش پرونده‌های واردات</h2>
<div class="meta">تاریخ: ${new Date().toLocaleDateString('fa-IR')} | تعداد: ${records.length} پرونده | ستون‌ها: ${columns.length}</div>
<table>
<thead><tr>${columns.map(f => `<th>${FIELDS.find(ff => ff.key === f)?.label || f}</th>`).join('')}</tr></thead>
<tbody>${records.map(r => `<tr>${columns.map(f => `<td>${r[f] || '—'}</td>`).join('')}</tr>`).join('')}</tbody>
</table>
<div class="footer">${new Date().toLocaleString('fa-IR')}</div>
</body>
</html>`;

  printWindow.document.write(html);
  printWindow.document.close();
  toast('پنجره PDF باز شد', 'info');
}

function exportDetailedCSV() {
  if (!STATE.detailedReport) {
    toast('ابتدا گزارش را ایجاد کنید', 'warning');
    return;
  }
  const { columns, records } = STATE.detailedReport;
  const headers = columns.map(f => `"${(FIELDS.find(ff => ff.key === f)?.label || f).replace(/"/g, '""')}"`);
  const rows = records.map(r => columns.map(f => `"${(r[f] || '').toString().replace(/"/g, '""')}"`).join(','));
  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  downloadFile(csv, `cases-${Date.now()}.csv`, 'text/csv;charset=utf-8');
  toast('فایل CSV دانلود شد', 'success');
}

function applyPeriodFilter(records, period) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return records.filter(r => {
    const d = parsePersianDate(r.declarationDate);
    if (!d && period !== 'all' && period !== 'custom') return false;
    if (period === 'all') return true;
    if (period === 'custom') {
      const from = parsePersianDate(document.getElementById('date-from').value);
      const to = parsePersianDate(document.getElementById('date-to').value);
      if (!d) return false;
      if (from && d < from) return false;
      if (to && d > to) return false;
      return true;
    }
    if (!d) return false;
    const diff = (today - d) / (1000 * 60 * 60 * 24);

    if (period === 'today') return diff < 1;
    if (period === 'yesterday') return diff >= 1 && diff < 2;
    if (period === 'this-week') return diff < 7;
    if (period === 'last-week') return diff >= 7 && diff < 14;
    if (period === 'this-month') return diff < 30;
    if (period === 'last-month') return diff >= 30 && diff < 60;
    if (period === 'this-year') return diff < 365;
    if (period === 'last-year') return diff >= 365 && diff < 730;
    return true;
  });
}

function getReportTypeLabel(type) {
  const labels = { count: 'تعداد', sum: 'جمع', average: 'میانگین', max: 'بیشترین', min: 'کمترین' };
  return labels[type] || type;
}

// ============================================
// Customize Dashboard Modal
// ============================================
function openCustomizeModal() {
  const html = `
    <p style="margin-bottom: 16px; color: var(--text-muted)">ویجت‌هایی که می‌خواهید در داشبورد نمایش داده شوند را انتخاب کنید:</p>
    <div class="widget-picker">
      ${AVAILABLE_WIDGETS.map(w => `
        <label class="widget-option ${STATE.dashboardWidgets.includes(w.id) ? 'selected' : ''}">
          <span style="font-size: 20px">${w.icon}</span>
          <span style="flex: 1">${w.name}</span>
          <input type="checkbox" data-widget="${w.id}" ${STATE.dashboardWidgets.includes(w.id) ? 'checked' : ''}>
        </label>
      `).join('')}
    </div>
  `;
  openModal('شخصی‌سازی داشبورد', html, () => {
    const selected = [];
    document.querySelectorAll('.widget-picker input:checked').forEach(cb => selected.push(cb.dataset.widget));
    STATE.dashboardWidgets = selected;
    saveData();
    renderDashboard();
    closeModal();
    toast('داشبورد به‌روزرسانی شد', 'success');
  });
  // Update selected state on change
  document.querySelectorAll('.widget-picker input').forEach(cb => {
    cb.addEventListener('change', () => {
      cb.closest('.widget-option').classList.toggle('selected', cb.checked);
    });
  });
}

// ============================================
// Record Form (Add/Edit)
// ============================================
function openRecordForm(id = null, draftId = null) {
  let record;
  if (draftId) {
    record = STATE.drafts.find(r => r.id == draftId);
    id = null;
  } else if (id) {
    record = STATE.records.find(r => r.id == id);
  }
  const isNew = !record;
  if (isNew) {
    // Initialize with defaults for all fields
    record = {};
    FIELDS.forEach(f => record[f.key] = '');
    record.status = 'اظهار';
  }

  STATE.editingId = id;
  STATE.editingDraftId = draftId;

  const groupedFields = {};
  FIELDS.forEach(f => {
    if (!groupedFields[f.group]) groupedFields[f.group] = [];
    groupedFields[f.group].push(f);
  });

  const groupLabels = {
    basic: 'اطلاعات پایه',
    values: 'ارزش‌ها',
    status: 'وضعیت',
    orders: 'سفارشات',
    allocation: 'تخصیص ارز',
    cargo: 'بار و کالا',
    financial: 'وضعیت مالی'
  };

  // Build field input HTML with autocomplete/date picker
  const buildFieldInput = (f) => {
    const value = escapeHtml(record[f.key] || '');
    const options = FIELD_OPTIONS[f.key] || [];

    if (f.type === 'date') {
      return `<div class="form-group calendar-picker">
        <label>${f.label}</label>
        <div class="calendar-input-wrapper">
          <input type="text" data-field="${f.key}" value="${value}" placeholder="مثال: ۱۴۰۵/۰۲/۰۵ یا 2026/04/25" class="date-input" readonly>
          <button type="button" class="calendar-icon-btn" data-date-field="${f.key}" title="انتخاب از تقویم">📅</button>
        </div>
      </div>`;
    }

    if (options.length > 0) {
      // Has predefined options - create datalist for autocomplete
      const datalistId = 'list-' + f.key;
      const inputEl = `<div class="form-group autocomplete-wrapper">
        <label>${f.label}</label>
        <input type="text" data-field="${f.key}" value="${value}" list="${datalistId}" placeholder="${options[0]}" autocomplete="off">
        <datalist id="${datalistId}">
          ${options.map(opt => `<option value="${escapeHtml(opt)}">`).join('')}
        </datalist>
      </div>`;
      return inputEl;
    }

    return `<div class="form-group">
      <label>${f.label}</label>
      <input type="text" data-field="${f.key}" value="${value}" placeholder="${value || '—'}">
    </div>`;
  };

  const html = `
    <div class="form-grid">
      ${Object.entries(groupedFields).map(([group, fields]) => `
        <fieldset style="grid-column: 1/-1; border: 1px solid var(--border); border-radius: var(--radius); padding: 12px;">
          <legend style="font-weight: 600; padding: 0 8px;">${groupLabels[group] || group}</legend>
          <div class="form-grid">
            ${fields.map(f => buildFieldInput(f)).join('')}
          </div>
        </fieldset>
      `).join('')}
    </div>
  `;

  openModal(isNew ? 'ایجاد رکورد جدید' : 'ویرایش رکورد', html,
    () => saveRecord(draftId ? 'draft' : 'record'),
    `<button class="btn btn-warning" id="save-draft-btn">📝 ذخیره پیش‌نویس</button>
     <button class="btn btn-danger" id="delete-from-form-btn" style="display:${isNew ? 'none' : 'inline-flex'}">🗑️ حذف</button>`
  );

  // Setup date pickers and other interactions
  setTimeout(() => {
    setupFormInteractions();

    const draftBtn = document.getElementById('save-draft-btn');
    if (draftBtn) draftBtn.addEventListener('click', () => saveRecord('draft'));
    const delBtn = document.getElementById('delete-from-form-btn');
    if (delBtn) delBtn.addEventListener('click', () => {
      if (confirm('این رکورد حذف شود؟')) {
        deleteRecord(id || draftId);
        closeModal();
      }
    });
  }, 0);
}

// Setup form interactions (date pickers, autocomplete)
function setupFormInteractions() {
  // Date picker buttons
  document.querySelectorAll('.calendar-icon-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const field = btn.dataset.dateField;
      const input = document.querySelector(`input[data-field="${field}"]`);
      if (input) openCalendar(input);
    });
  });

  // Click on date input also opens calendar
  document.querySelectorAll('input.date-input').forEach(input => {
    input.addEventListener('click', (e) => {
      e.preventDefault();
      openCalendar(input);
    });
  });
}

// ============================================
// Simple Date Picker (Modal-based)
// ============================================
let CALENDAR_STATE = {
  active: false,
  currentInput: null,
  view: 'days',
  calType: 'jalali',
  year: 1405,
  month: 1
};

function openCalendar(input) {
  CALENDAR_STATE.currentInput = input;
  CALENDAR_STATE.view = 'days';
  
  const val = input.value || '';
  if (val.match(/^\d{4}-\d{1,2}-\d{1,2}$/) || val.match(/[A-Za-z]+/)) {
    CALENDAR_STATE.calType = 'gregorian';
  } else {
    CALENDAR_STATE.calType = 'jalali';
  }
  
  if (val) {
    const persianMatch = val.match(/(\d{4})\/(\d{1,2})/);
    if (persianMatch) {
      CALENDAR_STATE.year = parseInt(persianMatch[1]);
      CALENDAR_STATE.month = parseInt(persianMatch[2]);
    } else {
      const isoMatch = val.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (isoMatch) {
        const d = new Date(parseInt(isoMatch[1]), parseInt(isoMatch[2]) - 1, parseInt(isoMatch[3]));
        const j = gregorianToJalali(d.getFullYear(), d.getMonth() + 1, d.getDate());
        CALENDAR_STATE.year = j[0];
        CALENDAR_STATE.month = j[1];
      } else {
        const today = new Date();
        const j = gregorianToJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());
        CALENDAR_STATE.year = j[0];
        CALENDAR_STATE.month = j[1];
      }
    }
  } else {
    const today = new Date();
    const j = gregorianToJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());
    CALENDAR_STATE.year = j[0];
    CALENDAR_STATE.month = j[1];
  }
  
  CALENDAR_STATE.active = true;
  renderCalendarModal();
}

function closeCalendar() {
  const modal = document.getElementById('calendar-modal');
  if (modal) modal.classList.remove('active');
  CALENDAR_STATE.active = false;
  CALENDAR_STATE.currentInput = null;
}

function renderCalendarModal() {
  let modal = document.getElementById('calendar-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'calendar-modal';
    modal.className = 'modal-overlay calendar-modal-overlay';
    document.body.appendChild(modal);
  }
  
  const monthNames = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  const dayNames = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];
  
  let content = '<div class="modal calendar-modal" onclick="event.stopPropagation()">';
  content += '<div class="modal-header"><h2>📅 انتخاب تاریخ</h2>';
  content += '<button class="modal-close" onclick="closeCalendar()">✕</button></div>';
  content += '<div class="modal-body calendar-body">';
  content += '<div class="calendar-toolbar">';
  content += '<button onclick="calPrev()" class="cal-nav-btn">‹</button>';
  
  if (CALENDAR_STATE.view === 'days') {
    content += '<button onclick="calShowMonths()" class="cal-title-btn">' + monthNames[CALENDAR_STATE.month - 1] + ' ' + CALENDAR_STATE.year + '</button>';
  } else if (CALENDAR_STATE.view === 'months') {
    content += '<button onclick="calShowYears()" class="cal-title-btn">' + CALENDAR_STATE.year + '</button>';
  } else {
    content += '<button onclick="calShowYears()" class="cal-title-btn">' + CALENDAR_STATE.year + '</button>';
  }
  
  content += '<button onclick="calNext()" class="cal-nav-btn">›</button>';
  content += '<div style="flex: 1"></div>';
  content += '<button onclick="calToggleType()" class="cal-toggle-btn">' + (CALENDAR_STATE.calType === 'jalali' ? 'میلادی' : 'شمسی') + '</button>';
  content += '</div>';
  
  if (CALENDAR_STATE.view === 'days') {
    content += renderDaysView(monthNames, dayNames);
  } else if (CALENDAR_STATE.view === 'months') {
    content += renderMonthsView(monthNames);
  } else {
    content += renderYearsView();
  }
  
  content += '<div class="calendar-footer">';
  content += '<button onclick="calSelectToday()" class="btn btn-secondary">امروز</button>';
  content += '<button onclick="calClearDate()" class="btn btn-secondary">پاک کردن</button>';
  content += '<button onclick="closeCalendar()" class="btn btn-primary">انصراف</button>';
  content += '</div>';
  content += '</div></div>';
  
  modal.innerHTML = content;
  modal.classList.add('active');
  
  modal.onclick = (e) => {
    if (e.target === modal) closeCalendar();
  };
}

function renderDaysView(monthNames, dayNames) {
  let content = '<div class="calendar-grid-container">';
  
  dayNames.forEach(d => {
    content += '<div class="calendar-dayname">' + d + '</div>';
  });
  
  let year, month, daysInMonth, firstDayOfWeek;
  if (CALENDAR_STATE.calType === 'jalali') {
    year = CALENDAR_STATE.year;
    month = CALENDAR_STATE.month;
    daysInMonth = month <= 6 ? 31 : (month <= 11 ? 30 : (isJalaliLeap(year) ? 30 : 29));
    const firstG = jalaliToGregorian(year, month, 1);
    const firstDay = new Date(firstG[0], firstG[1] - 1, firstG[2]);
    firstDayOfWeek = (firstDay.getDay() + 1) % 7;
  } else {
    const g = jalaliToGregorian(CALENDAR_STATE.year, CALENDAR_STATE.month, 1);
    const firstDay = new Date(g[0], g[1] - 1, g[2]);
    firstDayOfWeek = (firstDay.getDay() + 1) % 7;
    year = g[0];
    month = g[1];
    daysInMonth = new Date(year, month, 0).getDate();
  }
  
  let selectedYear, selectedMonth, selectedDay;
  if (CALENDAR_STATE.currentInput && CALENDAR_STATE.currentInput.value) {
    const val = CALENDAR_STATE.currentInput.value;
    const pm = val.match(/(\d{4})\/(\d{1,2})\/(\d{1,2})/);
    if (pm) {
      selectedYear = parseInt(pm[1]);
      selectedMonth = parseInt(pm[2]);
      selectedDay = parseInt(pm[3]);
    } else {
      const im = val.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (im) {
        selectedYear = parseInt(im[1]);
        selectedMonth = parseInt(im[2]);
        selectedDay = parseInt(im[3]);
      }
    }
  }
  
  const today = new Date();
  const todayJ = gregorianToJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());
  
  for (let i = 0; i < firstDayOfWeek; i++) {
    content += '<div class="calendar-day empty"></div>';
  }
  
  for (let d = 1; d <= daysInMonth; d++) {
    let classes = 'calendar-day';
    let dateStr;
    
    if (CALENDAR_STATE.calType === 'jalali') {
      if (d === todayJ[2] && todayJ[0] === year && todayJ[1] === month) classes += ' today';
      if (d === selectedDay && selectedYear === year && selectedMonth === month) classes += ' selected';
      dateStr = year + '/' + String(month).padStart(2, '0') + '/' + String(d).padStart(2, '0');
    } else {
      if (today.getFullYear() === year && today.getMonth() + 1 === month && today.getDate() === d) classes += ' today';
      if (d === selectedDay && selectedYear === year && selectedMonth === month) classes += ' selected';
      dateStr = year + '-' + String(month).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    }
    
    content += '<div class="' + classes + '" onclick="calSelectDay(' + d + ')">' + d + '</div>';
  }
  
  content += '</div>';
  return content;
}

function renderMonthsView(monthNames) {
  let content = '<div class="calendar-months-grid">';
  for (let i = 0; i < 12; i++) {
    let classes = 'calendar-month-cell';
    if (i + 1 === CALENDAR_STATE.month) classes += ' selected';
    content += '<div class="' + classes + '" onclick="calSelectMonth(' + (i + 1) + ')">' + monthNames[i] + '</div>';
  }
  content += '</div>';
  return content;
}

function renderYearsView() {
  let content = '<div class="calendar-years-grid">';
  const startYear = CALENDAR_STATE.calType === 'jalali' ? 1390 : 2020;
  const endYear = CALENDAR_STATE.calType === 'jalali' ? 1410 : 2030;
  for (let y = startYear; y <= endYear; y++) {
    let classes = 'calendar-year-cell';
    if (y === CALENDAR_STATE.year) classes += ' selected';
    content += '<div class="' + classes + '" onclick="calSelectYear(' + y + ')">' + y + '</div>';
  }
  content += '</div>';
  return content;
}

function calPrev() {
  if (CALENDAR_STATE.view === 'days') {
    if (CALENDAR_STATE.month === 1) {
      CALENDAR_STATE.month = 12;
      CALENDAR_STATE.year--;
    } else {
      CALENDAR_STATE.month--;
    }
  } else if (CALENDAR_STATE.view === 'months') {
    CALENDAR_STATE.year--;
  } else {
    CALENDAR_STATE.year -= 12;
  }
  renderCalendarModal();
}

function calNext() {
  if (CALENDAR_STATE.view === 'days') {
    if (CALENDAR_STATE.month === 12) {
      CALENDAR_STATE.month = 1;
      CALENDAR_STATE.year++;
    } else {
      CALENDAR_STATE.month++;
    }
  } else if (CALENDAR_STATE.view === 'months') {
    CALENDAR_STATE.year++;
  } else {
    CALENDAR_STATE.year += 12;
  }
  renderCalendarModal();
}

function calShowMonths() {
  CALENDAR_STATE.view = 'months';
  renderCalendarModal();
}

function calShowYears() {
  CALENDAR_STATE.view = 'years';
  renderCalendarModal();
}

function calToggleType() {
  CALENDAR_STATE.calType = CALENDAR_STATE.calType === 'jalali' ? 'gregorian' : 'jalali';
  const today = new Date();
  if (CALENDAR_STATE.calType === 'jalali') {
    const j = gregorianToJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());
    CALENDAR_STATE.year = j[0];
    CALENDAR_STATE.month = j[1];
  } else {
    CALENDAR_STATE.year = today.getFullYear();
    CALENDAR_STATE.month = today.getMonth() + 1;
  }
  renderCalendarModal();
}

function calSelectDay(d) {
  let dateStr;
  if (CALENDAR_STATE.calType === 'jalali') {
    dateStr = CALENDAR_STATE.year + '/' + String(CALENDAR_STATE.month).padStart(2, '0') + '/' + String(d).padStart(2, '0');
  } else {
    dateStr = CALENDAR_STATE.year + '-' + String(CALENDAR_STATE.month).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  }
  if (CALENDAR_STATE.currentInput) {
    CALENDAR_STATE.currentInput.value = dateStr;
  }
  closeCalendar();
  toast('تاریخ انتخاب شد: ' + dateStr, 'success');
}

function calSelectMonth(m) {
  CALENDAR_STATE.month = m;
  CALENDAR_STATE.view = 'days';
  renderCalendarModal();
}

function calSelectYear(y) {
  CALENDAR_STATE.year = y;
  CALENDAR_STATE.view = 'months';
  renderCalendarModal();
}

function calSelectToday() {
  const today = new Date();
  let dateStr;
  if (CALENDAR_STATE.calType === 'jalali') {
    const j = gregorianToJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());
    dateStr = j[0] + '/' + String(j[1]).padStart(2, '0') + '/' + String(j[2]).padStart(2, '0');
  } else {
    dateStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  }
  if (CALENDAR_STATE.currentInput) {
    CALENDAR_STATE.currentInput.value = dateStr;
  }
  closeCalendar();
  toast('تاریخ امروز انتخاب شد', 'success');
}

function calClearDate() {
  if (CALENDAR_STATE.currentInput) {
    CALENDAR_STATE.currentInput.value = '';
  }
  closeCalendar();
  toast('تاریخ پاک شد', 'info');
}

// Jalali date conversion helpers (improved algorithm)
// Jalali date conversion (working algorithm using reference dates)
function isJalaliLeap(jy) {
  // Jalali leap year cycle
  // Returns true if year is a leap year (has 30 days in Esfand)
  // Cycle: (jy - 474) % 33 gives 0..32. Leap years are: 1, 5, 9, 13, 17, 22, 26, 30
  const r = (jy - 474) % 33;
  return [1, 5, 9, 13, 17, 22, 26, 30].includes(r);
}

function jalaliDaysSince1390(jy, jm, jd) {
  // Calculate days from 1390/1/1 (which is approximately 2011/3/21)
  // This is simpler and avoids epoch issues
  let days = 0;
  for (let y = 1390; y < jy; y++) {
    days += isJalaliLeap(y) ? 366 : 365;
  }
  // Add months
  const monthDays = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30];
  for (let m = 1; m < jm; m++) {
    if (m <= 6) days += 31;
    else if (m <= 11) days += 30;
    else days += isJalaliLeap(jy) ? 30 : 29;
  }
  days += jd - 1;
  return days;
}

// Reference: 1390/1/1 = JDN 2455640 (March 21, 2011)
const JDN_1390_1_1 = 2455642; // 1390/1/1 = March 21, 2011 = JDN 2455642

function gregorianToJDN(gy, gm, gd) {
  const a = Math.floor((14 - gm) / 12);
  const y = gy + 4800 - a;
  const m = gm + 12 * a - 3;
  return gd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function jdnToGregorian(jdn) {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return [
    100 * b + d - 4800 + Math.floor(m / 10),
    m + 3 - 12 * Math.floor(m / 10),
    e - Math.floor((153 * m + 2) / 5) + 1
  ];
}

function gregorianToJalali(gy, gm, gd) {
  const jdn = gregorianToJDN(gy, gm, gd);
  const daysSinceRef = jdn - JDN_1390_1_1;
  // Binary search for year
  let jy = 1390 + Math.floor(daysSinceRef / 365);
  // Adjust
  while (jalaliDaysSince1390(jy + 1, 1, 1) <= daysSinceRef) jy++;
  while (jalaliDaysSince1390(jy, 1, 1) > daysSinceRef) jy--;
  const dayOfYear = daysSinceRef - jalaliDaysSince1390(jy, 1, 1);
  let jm = 1;
  let remaining = dayOfYear;
  while (jm <= 12) {
    let mDays;
    if (jm <= 6) mDays = 31;
    else if (jm <= 11) mDays = 30;
    else mDays = isJalaliLeap(jy) ? 30 : 29;
    if (remaining < mDays) break;
    remaining -= mDays;
    jm++;
  }
  return [jy, jm, remaining + 1];
}

function jalaliToGregorian(jy, jm, jd) {
  const daysSinceRef = jalaliDaysSince1390(jy, jm, jd);
  return jdnToGregorian(JDN_1390_1_1 + daysSinceRef);
}

function isGregorianLeap(gy) {
  return (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
}

function saveRecord(target) {
  const data = {};
  document.querySelectorAll('#modal-body [data-field]').forEach(el => {
    data[el.dataset.field] = el.value;
  });

  if (target === 'draft') {
    if (STATE.editingDraftId) {
      const idx = STATE.drafts.findIndex(r => r.id == STATE.editingDraftId);
      STATE.drafts[idx] = { ...STATE.drafts[idx], ...data, updatedAt: new Date().toISOString() };
    } else {
      STATE.drafts.push({ ...data, id: Date.now() + '', isDraft: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    saveData();
    closeModal();
    toast('پیش‌نویس ذخیره شد', 'success');
    renderAdminPanel('drafts');
  } else {
    if (STATE.editingId) {
      const idx = STATE.records.findIndex(r => r.id == STATE.editingId);
      STATE.records[idx] = { ...STATE.records[idx], ...data, updatedAt: new Date().toISOString() };
    } else {
      STATE.records.push({ ...data, id: Date.now() + '', isDraft: false, isDeleted: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    saveData();
    closeModal();
    toast('رکورد ذخیره شد', 'success');
    if (STATE.currentView === 'records') renderRecordsTable();
    if (STATE.currentView === 'dashboard') renderDashboard();
    if (STATE.currentView === 'admin') renderAdminView();
    populateFilters();
  }
}

function viewRecord(id) {
  const record = STATE.records.find(r => r.id == id);
  if (!record) return;

  // Group fields by category
  const groupedFields = {};
  FIELDS.forEach(f => {
    if (!groupedFields[f.group]) groupedFields[f.group] = [];
    groupedFields[f.group].push(f);
  });
  const groupLabels = {
    basic: '📋 اطلاعات پایه',
    values: '💰 ارزش‌ها',
    status: '📊 وضعیت',
    orders: '📝 سفارشات',
    allocation: '💱 تخصیص ارز',
    cargo: '📦 بار و کالا',
    financial: '🏦 وضعیت مالی'
  };

  const html = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; max-height: 60vh; overflow-y: auto;">
      ${Object.entries(groupedFields).map(([group, fields]) => `
        <fieldset style="grid-column: 1/-1; border: 1px solid var(--border); border-radius: var(--radius); padding: 12px; margin: 0;">
          <legend style="font-weight: 600; padding: 0 8px; color: var(--primary);">${groupLabels[group] || group}</legend>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px;">
            ${fields.map(f => `
              <div style="padding: 6px 8px; background: var(--bg-secondary); border-radius: 4px;">
                <div style="font-size: 10px; color: var(--text-muted); margin-bottom: 2px;">${f.label}</div>
                <div style="font-weight: 600; font-size: 13px; word-break: break-word;">${record[f.key] || '—'}</div>
              </div>
            `).join('')}
          </div>
        </fieldset>
      `).join('')}
    </div>
  `;
  openModal('📋 جزئیات کامل پرونده - ' + (record.declarationSerial || record.proformaNumber || record.rowNumber || 'بدون شماره'), html, null, null, true);
}

function deleteRecord(id) {
  if (!confirm('این رکورد حذف شود؟')) return;
  const idx = STATE.records.findIndex(r => r.id == id);
  if (idx >= 0) {
    STATE.records[idx].isDeleted = true;
    STATE.deleted.push({ ...STATE.records[idx] });
    saveData();
    if (STATE.currentView === 'records') renderRecordsTable();
    if (STATE.currentView === 'admin') renderAdminView();
    toast('رکورد حذف شد (قابل بازیابی)', 'success');
  }
}

function restoreRecord(id) {
  const idx = STATE.deleted.findIndex(r => r.id == id);
  if (idx >= 0) {
    STATE.deleted[idx].isDeleted = false;
    const rIdx = STATE.records.findIndex(r => r.id == id);
    if (rIdx >= 0) STATE.records[rIdx].isDeleted = false;
    saveData();
    renderAdminPanel('deleted');
    toast('رکورد بازیابی شد', 'success');
  }
}

function permanentDelete(id) {
  if (!confirm('این رکورد برای همیشه حذف شود؟')) return;
  STATE.deleted = STATE.deleted.filter(r => r.id != id);
  STATE.records = STATE.records.filter(r => r.id != id);
  saveData();
  renderAdminPanel('deleted');
  toast('رکورد برای همیشه حذف شد', 'success');
}

// ============================================
// Modal
// ============================================
function openModal(title, bodyHtml, onSave = null, extraButtons = null, viewOnly = false) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  document.getElementById('modal-overlay').classList.add('active');

  const saveBtn = document.getElementById('modal-save');
  const cancelBtn = document.getElementById('modal-cancel');
  const footer = document.getElementById('modal-footer');

  footer.innerHTML = '';
  if (extraButtons) footer.innerHTML += extraButtons;
  if (viewOnly) {
    footer.innerHTML += `<button class="btn btn-secondary" onclick="closeModal()">بستن</button>`;
  } else {
    footer.innerHTML += `<button class="btn btn-secondary" id="modal-cancel">انصراف</button>`;
    if (onSave) {
      footer.innerHTML += `<button class="btn btn-primary" id="modal-save">ذخیره</button>`;
      setTimeout(() => {
        document.getElementById('modal-save').addEventListener('click', onSave);
        document.getElementById('modal-cancel').addEventListener('click', closeModal);
      }, 0);
    }
  }
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  STATE.editingId = null;
  STATE.editingDraftId = null;
}

// ============================================
// Backup
// ============================================
function renderBackupView() {
  updateStorageInfo();
}

function exportJSON() {
  const data = {
    records: STATE.records,
    drafts: STATE.drafts,
    deleted: STATE.deleted,
    savedReports: STATE.savedReports,
    dashboardWidgets: STATE.dashboardWidgets,
    exportedAt: new Date().toISOString(),
    version: '1.0'
  };
  downloadFile(JSON.stringify(data, null, 2), `customs-backup-${Date.now()}.json`, 'application/json');
  toast('فایل JSON دانلود شد', 'success');
}

function exportCSV() {
  const records = STATE.records.filter(r => !r.isDeleted);
  const headers = FIELDS.map(f => f.label);
  const rows = records.map(r => FIELDS.map(f => `"${String(r[f.key] || '').replace(/"/g, '""')}"`).join(','));
  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  downloadFile(csv, `customs-${Date.now()}.csv`, 'text/csv;charset=utf-8');
  toast('فایل CSV دانلود شد', 'success');
}

function getFilteredRecords() {
  let records = STATE.records.filter(r => !r.isDeleted);
  const { search, status, goods, customs, currency, year } = STATE.filters;
  if (search) {
    const s = search.toLowerCase();
    records = records.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(s)));
  }
  if (status) records = records.filter(r => r.status === status);
  if (goods) records = records.filter(r => r.goodsType === goods);
  if (customs) records = records.filter(r => r.customs === customs);
  if (currency) records = records.filter(r => r.currency === currency);
  if (year) records = records.filter(r => extractYear(r.declarationDate) === year);
  return records;
}

function exportFilteredRecords(type) {
  const records = getFilteredRecords();
  if (!records.length) {
    toast('هیچ رکوردی برای خروجی یافت نشد', 'warning');
    return;
  }

  if (type === 'csv') {
    const headers = FIELDS.map(f => f.label);
    const rows = records.map(r => FIELDS.map(f => `"${String(r[f.key] || '').replace(/"/g, '""')}"`).join(','));
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    downloadFile(csv, `customs-filtered-${Date.now()}.csv`, 'text/csv;charset=utf-8');
    toast(`${records.length.toLocaleString('fa-IR')} رکورد به CSV خروج شد`, 'success');
  } else if (type === 'excel') {
    const headers = FIELDS.map(f => f.label);
    let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8">
<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>اظهارنامه‌ها</x:Name><x:WorksheetOptions><x:DisplayRightToLeft/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->
<style>
  body { font-family: Tahoma, Arial; direction: rtl; }
  table { border-collapse: collapse; width: 100%; }
  th { background: #4f46e5; color: white; padding: 8px; border: 1px solid #ddd; text-align: right; font-weight: bold; }
  td { padding: 6px; border: 1px solid #ddd; text-align: right; }
  tr:nth-child(even) { background: #f9fafb; }
  .number { direction: ltr; text-align: left; }
</style>
</head>
<body>
<h2 style="text-align: center; color: #4f46e5;">گزارش فیلتر شده اظهارنامه‌ها</h2>
<p style="text-align: center;">تاریخ: ${new Date().toLocaleDateString('fa-IR')} - تعداد: ${records.length}</p>
<table>
<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
<tbody>${records.map(r => `<tr>${FIELDS.map(f => {
  const v = String(r[f.key] || '');
  const isNum = !isNaN(parseFloat(v)) && isFinite(v) && v.trim() !== '';
  return `<td class="${isNum ? 'number' : ''}">${escapeHtml(v)}</td>`;
}).join('')}</tr>`).join('')}</tbody>
</table>
</body>
</html>`;
    downloadFile(html, `customs-filtered-${Date.now()}.xls`, 'application/vnd.ms-excel;charset=utf-8');
    toast(`${records.length.toLocaleString('fa-IR')} رکورد به Excel خروج شد`, 'success');
  } else if (type === 'pdf') {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    const headers = FIELDS.map(f => f.label);
    const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<title>گزارش فیلتر شده - PDF</title>
<style>
  @page { size: A4 landscape; margin: 1cm; }
  body { font-family: Tahoma, Arial; direction: rtl; padding: 20px; color: #000; font-size: 10px; }
  h1 { text-align: center; color: #4f46e5; border-bottom: 3px solid #4f46e5; padding-bottom: 10px; }
  .meta { text-align: center; margin-bottom: 15px; color: #666; }
  table { width: 100%; border-collapse: collapse; font-size: 9px; }
  th { background: #4f46e5; color: white; padding: 5px; border: 1px solid #333; text-align: right; }
  td { padding: 4px; border: 1px solid #999; text-align: right; }
  tr:nth-child(even) { background: #f5f5f5; }
  .footer { text-align: center; margin-top: 15px; font-size: 9px; color: #999; }
  @media print { .no-print { display: none; } body { padding: 0; } }
  .print-btn { position: fixed; top: 10px; left: 10px; padding: 10px 20px; background: #4f46e5; color: white; border: none; border-radius: 5px; cursor: pointer; font-family: inherit; }
  .print-btn:hover { background: #4338ca; }
</style>
</head>
<body>
<button class="print-btn no-print" onclick="window.print()">🖨️ چاپ / ذخیره PDF</button>
<h1>گزارش فیلتر شده اظهارنامه‌ها</h1>
<p class="meta">تاریخ: ${new Date().toLocaleDateString('fa-IR')} - تعداد: ${records.length}</p>
<table>
<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
<tbody>${records.map(r => `<tr>${FIELDS.map(f => `<td>${escapeHtml(String(r[f.key] || ''))}</td>`).join('')}</tr>`).join('')}</tbody>
</table>
<div class="footer">سامانه مدیریت اظهارنامه‌های گمرکی - ${new Date().toLocaleString('fa-IR')}</div>
</body>
</html>`;
    printWindow.document.write(html);
    printWindow.document.close();
    toast('پنجره PDF باز شد', 'info');
  }
}

function exportExcel() {
  // Create proper Excel file using HTML table format (xls)
  const records = STATE.records.filter(r => !r.isDeleted);
  const headers = FIELDS.map(f => f.label);

  let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8">
<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>اظهارنامه‌ها</x:Name><x:WorksheetOptions><x:DisplayRightToLeft/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->
<style>
  body { font-family: Tahoma, Arial; direction: rtl; }
  table { border-collapse: collapse; width: 100%; }
  th { background: #4f46e5; color: white; padding: 8px; border: 1px solid #ddd; text-align: right; font-weight: bold; }
  td { padding: 6px; border: 1px solid #ddd; text-align: right; }
  tr:nth-child(even) { background: #f9fafb; }
  .number { direction: ltr; text-align: left; }
</style>
</head>
<body>
<h2 style="text-align: center; color: #4f46e5;">گزارش اظهارنامه‌های گمرکی</h2>
<p style="text-align: center;">تاریخ گزارش: ${new Date().toLocaleDateString('fa-IR')} - تعداد رکورد: ${records.length}</p>
<table>
<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
<tbody>${records.map(r => `<tr>${FIELDS.map(f => {
  const v = String(r[f.key] || '');
  const isNum = !isNaN(parseFloat(v)) && isFinite(v) && v.trim() !== '';
  return `<td class="${isNum ? 'number' : ''}">${escapeHtml(v)}</td>`;
}).join('')}</tr>`).join('')}</tbody>
</table>
</body>
</html>`;

  downloadFile(html, `customs-${Date.now()}.xls`, 'application/vnd.ms-excel;charset=utf-8');
  toast('فایل Excel دانلود شد', 'success');
}

function exportPDF() {
  // Open report in a new window with print-friendly styling for saving as PDF
  const records = STATE.records.filter(r => !r.isDeleted);
  const printWindow = window.open('', '_blank', 'width=900,height=700');

  const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<title>گزارش اظهارنامه‌های گمرکی - PDF</title>
<style>
  @page { size: A4 landscape; margin: 1cm; }
  body { font-family: Tahoma, Arial; direction: rtl; padding: 20px; color: #000; }
  h1 { text-align: center; color: #4f46e5; border-bottom: 3px solid #4f46e5; padding-bottom: 10px; }
  .meta { text-align: center; margin-bottom: 20px; color: #666; }
  .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 20px; }
  .stat-box { padding: 10px; background: #f0f0f0; border-radius: 5px; text-align: center; }
  .stat-value { font-size: 18px; font-weight: bold; color: #4f46e5; }
  .stat-label { font-size: 11px; color: #666; }
  table { width: 100%; border-collapse: collapse; font-size: 10px; margin-top: 10px; }
  th { background: #4f46e5; color: white; padding: 6px; border: 1px solid #333; text-align: right; }
  td { padding: 5px; border: 1px solid #999; text-align: right; }
  tr:nth-child(even) { background: #f5f5f5; }
  .footer { text-align: center; margin-top: 20px; font-size: 10px; color: #999; }
  @media print {
    .no-print { display: none; }
    body { padding: 0; }
  }
  .print-btn { position: fixed; top: 10px; left: 10px; padding: 10px 20px; background: #4f46e5; color: white; border: none; border-radius: 5px; cursor: pointer; font-family: inherit; }
  .print-btn:hover { background: #4338ca; }
</style>
</head>
<body>
<button class="print-btn no-print" onclick="window.print()">🖨️ چاپ / ذخیره PDF</button>
<h1>گزارش اظهارنامه‌های گمرکی</h1>
<p class="meta">تاریخ گزارش: ${new Date().toLocaleDateString('fa-IR')} | تعداد رکورد: ${records.length}</p>

<div class="stats">
  <div class="stat-box"><div class="stat-value">${records.length}</div><div class="stat-label">کل اظهارنامه‌ها</div></div>
  <div class="stat-box"><div class="stat-value">${records.filter(r => r.status === 'پروانه کامل').length}</div><div class="stat-label">پروانه کامل</div></div>
  <div class="stat-box"><div class="stat-value">${records.filter(r => r.status === 'اظهار').length}</div><div class="stat-label">در حال اظهار</div></div>
  <div class="stat-box"><div class="stat-value">${records.filter(r => r.status === 'ابطال شده').length}</div><div class="stat-label">ابطال شده</div></div>
</div>

<table>
<thead><tr>
  <th>ردیف</th><th>سریال</th><th>تاریخ</th><th>گمرک</th><th>ارزش</th><th>ارز</th>
  <th>کالا</th><th>وضعیت</th><th>ثبت سفارش</th><th>پروفرم</th>
</tr></thead>
<tbody>${records.map(r => `<tr>
  <td>${r.rowNumber || '—'}</td>
  <td>${r.declarationSerial || '—'}</td>
  <td>${r.declarationDate || '—'}</td>
  <td>${r.customs || '—'}</td>
  <td>${r.totalValue ? formatNumber(r.totalValue) : '—'}</td>
  <td>${r.currency || '—'}</td>
  <td>${r.goodsType || '—'}</td>
  <td>${r.status || '—'}</td>
  <td>${r.orderNumber || '—'}</td>
  <td>${r.proformaNumber || '—'}</td>
</tr>`).join('')}</tbody>
</table>
<div class="footer">این گزارش توسط سامانه مدیریت اظهارنامه‌های گمرکی تولید شده است</div>
</body>
</html>`;

  printWindow.document.write(html);
  printWindow.document.close();
  toast('پنجره PDF باز شد. از دکمه چاپ استفاده کنید یا Ctrl+P بزنید', 'info');
}

function exportNotificationsAsExcel() {
  updateNotifications();
  const notifs = STATE.notifications;
  if (!notifs.length) {
    toast('اعلانی برای خروجی یافت نشد', 'warning');
    return;
  }

  const urgencyLabels = { expired: 'منقضی شده', critical: 'بحرانی', warning: 'هشدار', info: 'اطلاع‌رسانی', normal: 'عادی' };
  const typeLabels = { order: 'ثبت سفارش', guarantee: 'ضمانت‌نامه', obligation: 'رفع تعهد', allocation: 'تخصیص ارز' };

  let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8">
<style>
  body { font-family: Tahoma, Arial; direction: rtl; }
  h1, h2 { text-align: center; color: #4f46e5; }
  table { border-collapse: collapse; width: 100%; margin-top: 20px; }
  th { background: #4f46e5; color: white; padding: 8px; border: 1px solid #ddd; text-align: right; font-weight: bold; }
  td { padding: 6px; border: 1px solid #ddd; text-align: right; }
  tr:nth-child(even) { background: #f9fafb; }
  .expired { background: #fee2e2 !important; }
  .critical { background: #fef3c7 !important; }
  .warning { background: #fef9c3 !important; }
  .info { background: #dbeafe !important; }
</style>
</head>
<body>
<h1>سامانه مدیریت اظهارنامه‌های گمرکی</h1>
<h2>گزارش اعلانات و سررسیدها</h2>
<p style="text-align: center;">تاریخ: ${new Date().toLocaleDateString('fa-IR')} - تعداد: ${notifs.length}</p>
<table>
<thead><tr>
  <th>ردیف</th>
  <th>سریال</th>
  <th>پروفرم</th>
  <th>نوع اعلان</th>
  <th>توضیحات</th>
  <th>تاریخ سررسید</th>
  <th>روزهای باقی‌مانده</th>
  <th>سطح فوریت</th>
  <th>گمرک</th>
  <th>کالا</th>
</tr></thead>
<tbody>${notifs.map(n => `<tr class="${n.urgency}">
  <td>${n.record.rowNumber || '—'}</td>
  <td>${n.record.declarationSerial || '—'}</td>
  <td>${n.record.proformaNumber || '—'}</td>
  <td>${typeLabels[n.type] || n.type}</td>
  <td>${escapeHtml(n.description)}</td>
  <td>${n.dateStr || '—'}</td>
  <td>${getUrgencyLabel(n.daysLeft)}</td>
  <td>${urgencyLabels[n.urgency] || n.urgency}</td>
  <td>${n.record.customs || '—'}</td>
  <td>${n.record.goodsType || '—'}</td>
</tr>`).join('')}</tbody>
</table>
</body>
</html>`;

  downloadFile(html, `notifications-${Date.now()}.xls`, 'application/vnd.ms-excel;charset=utf-8');
  toast(`${notifs.length} اعلان به Excel خروج شد`, 'success');
}

function importJSON(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    try {
      const data = JSON.parse(evt.target.result);
      if (confirm('داده‌های فعلی با داده‌های فایل جایگزین شوند؟ (برای ادغام، انصراف بزنید)')) {
        STATE.records = data.records || [];
        STATE.drafts = data.drafts || [];
        STATE.deleted = data.deleted || [];
        STATE.savedReports = data.savedReports || [];
        STATE.dashboardWidgets = data.dashboardWidgets || getDefaultWidgets();
      } else {
        // Merge
        const existingIds = new Set(STATE.records.map(r => r.id));
        (data.records || []).forEach(r => { if (!existingIds.has(r.id)) STATE.records.push(r); });
      }
      saveData();
      toast('داده‌ها بارگذاری شدند', 'success');
      renderCurrentView();
    } catch (err) {
      toast('خطا در خواندن فایل: ' + err.message, 'error');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

function importCSV(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    try {
      const text = evt.target.result;
      const lines = text.split(/\r?\n/).filter(l => l.trim());
      if (lines.length < 2) { toast('فایل خالی است', 'error'); return; }
      const headers = parseCSVLine(lines[0]);
      const records = [];
      for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i]);
        const obj = { id: Date.now() + '_' + i + Math.random(), isDraft: false, isDeleted: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
        headers.forEach((h, idx) => {
          const field = FIELDS.find(f => f.label === h || f.label.includes(h) || h.includes(f.label));
          if (field) obj[field.key] = values[idx];
          else obj[h] = values[idx];
        });
        records.push(obj);
      }
      const replace = confirm(`${records.length} رکورد خوانده شد. جایگزین شوند؟ (برای ادغام انصراف بزنید)`);
      if (replace) {
        STATE.records = records;
      } else {
        STATE.records.push(...records);
      }
      saveData();
      toast(`${records.length} رکورد وارد شد`, 'success');
      renderCurrentView();
    } catch (err) {
      toast('خطا در پردازش فایل: ' + err.message, 'error');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

function parseCSVLine(line) {
  const result = [];
  let cur = '';
  let inQuote = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQuote && line[i+1] === '"') { cur += '"'; i++; }
      else inQuote = !inQuote;
    } else if (c === ',' && !inQuote) {
      result.push(cur);
      cur = '';
    } else cur += c;
  }
  result.push(cur);
  return result;
}

function pasteData() {
  openModal('چسباندن داده از کلیپ‌بورد', `
    <p style="margin-bottom: 12px; color: var(--text-muted)">داده‌های کپی شده از Excel را در کادر زیر بچسبانید. ستون اول باید شامل ردیف باشد.</p>
    <textarea id="paste-area" rows="15" style="width: 100%; font-family: monospace; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg-secondary); resize: vertical;" placeholder="ردیف\tسریال\tتاریخ\t..."></textarea>
    <div style="margin-top: 12px;">
      <label><input type="checkbox" id="paste-replace"> جایگزینی داده‌های فعلی</label>
    </div>
  `, () => {
    const text = document.getElementById('paste-area').value;
    const replace = document.getElementById('paste-replace').checked;
    const records = parsePastedData(text);
    if (!records.length) { toast('داده‌ای یافت نشد', 'error'); return; }
    if (replace) STATE.records = records;
    else STATE.records.push(...records);
    saveData();
    closeModal();
    toast(`${records.length} رکورد وارد شد`, 'success');
    renderCurrentView();
  });
}

function parsePastedData(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim());
  if (lines.length < 2) return [];
  const headers = lines[0].split('\t').map(h => h.trim().replace(/^="|="$|^"|"$/g, ''));
  const records = [];
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split('\t').map(v => v.trim().replace(/^="|="$|^"|"$/g, ''));
    const obj = { id: Date.now() + '_' + i + Math.random(), isDraft: false, isDeleted: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    headers.forEach((h, idx) => {
      const field = FIELDS.find(f => f.label === h || (f.label.includes(h) && h.length > 3) || (h.includes(f.label) && f.label.length > 3));
      if (field) obj[field.key] = values[idx] || '';
    });
    if (Object.values(obj).some(v => v && v !== obj.id && v !== obj.createdAt && v !== obj.updatedAt && v !== '')) {
      records.push(obj);
    }
  }
  return records;
}

function clearAllData() {
  if (!confirm('⚠️ توجه: تمام داده‌ها پاک خواهند شد. آیا مطمئن هستید؟')) return;
  if (!confirm('این عملیات قابل بازگشت نیست! تایید نهایی؟')) return;
  STATE.records = [];
  STATE.drafts = [];
  STATE.deleted = [];
  STATE.savedReports = [];
  STATE.dashboardWidgets = getDefaultWidgets();
  saveData();
  renderCurrentView();
  toast('همه داده‌ها پاک شدند', 'warning');
}

// ============================================
// Utilities
// ============================================
function formatNumber(n) {
  if (n === null || n === undefined || n === '') return '—';
  const num = parseFloat(n);
  if (isNaN(num)) return '—';
  return num.toLocaleString('fa-IR', { maximumFractionDigits: 2 });
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function extractYear(dateStr) {
  if (!dateStr) return '';
  const match = String(dateStr).match(/(1[34]\d{2})/);
  return match ? match[1] : '';
}

function extractYearMonth(dateStr) {
  if (!dateStr) return '';
  const match = String(dateStr).match(/(1[34]\d{2})\/(\d{2})/);
  return match ? `${match[1]}/${match[2]}` : '';
}

function parsePersianDate(dateStr) {
  if (!dateStr) return null;
  const match = String(dateStr).match(/(1[34]\d{2})\/(\d{1,2})\/(\d{1,2})/);
  if (!match) return null;
  const [_, year, month, day] = match;
  // Convert Persian to Gregorian (approximate)
  const gy = parseInt(year) + 621;
  const gm = parseInt(month);
  const gd = parseInt(day);
  return new Date(gy, gm - 1, gd);
}

// ============================================
// Date & Deadline Analysis
// ============================================
function parseExpiryDate(dateStr) {
  if (!dateStr) return null;
  const str = String(dateStr).trim();

  // Try Persian date format first: 1404/12/29
  const persianMatch = str.match(/(1[34]\d{2})\/(\d{1,2})\/(\d{1,2})/);
  if (persianMatch) {
    const [_, year, month, day] = persianMatch;
    const gy = parseInt(year) + 621;
    return new Date(gy, parseInt(month) - 1, parseInt(day));
  }

  // Try Gregorian date format: Thursday, December 31, 2026 or December 31, 2026
  const gregorianMatch = str.match(/([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  if (gregorianMatch) {
    const months = {
      'January': 0, 'February': 1, 'March': 2, 'April': 3, 'May': 4, 'June': 5,
      'July': 6, 'August': 7, 'September': 8, 'October': 9, 'November': 10, 'December': 11
    };
    const [_, monthName, day, year] = gregorianMatch;
    const monthIdx = months[monthName];
    if (monthIdx !== undefined) {
      return new Date(parseInt(year), monthIdx, parseInt(day));
    }
  }

  // Try ISO date format: 2026-12-31
  const isoMatch = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    const [_, year, month, day] = isoMatch;
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  }

  return null;
}

// Extract Persian date from a string that contains both text and date
function extractPersianDate(text) {
  if (!text) return null;
  const match = String(text).match(/(1[34]\d{2})\/(\d{1,2})\/(\d{1,2})/);
  if (!match) return null;
  const [_, year, month, day] = match;
  const gy = parseInt(year) + 621;
  return new Date(gy, parseInt(month) - 1, parseInt(day));
}

// Calculate days until a date
function daysUntil(date) {
  if (!date) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  const diff = target - today;
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

// Determine urgency level based on days remaining
function getUrgency(daysLeft) {
  if (daysLeft === null) return 'normal';
  if (daysLeft < 0) return 'expired';
  if (daysLeft <= 7) return 'critical';
  if (daysLeft <= 30) return 'warning';
  if (daysLeft <= 90) return 'info';
  return 'normal';
}

// Get urgency badge text
function getUrgencyLabel(daysLeft) {
  if (daysLeft === null) return '—';
  if (daysLeft < 0) return `منقضی ${Math.abs(daysLeft)} روز پیش`;
  if (daysLeft === 0) return 'امروز';
  if (daysLeft === 1) return 'فردا';
  if (daysLeft <= 7) return `${daysLeft} روز دیگر`;
  if (daysLeft <= 30) return `${daysLeft} روز دیگر`;
  if (daysLeft <= 90) return `${daysLeft} روز دیگر`;
  return `${daysLeft} روز دیگر`;
}

// Analyze all records for deadlines and notifications
function analyzeDeadlines() {
  const records = STATE.records.filter(r => !r.isDeleted);
  const notifications = [];

  records.forEach(r => {
    // 1. Order Registration Validity (تاریخ اعتبار ثبت سفارش)
    if (r.validityDate) {
      const expiryDate = parseExpiryDate(r.validityDate);
      if (expiryDate) {
        const daysLeft = daysUntil(expiryDate);
        const urgency = getUrgency(daysLeft);
        // Only include if within 180 days or expired
        if (daysLeft !== null && (daysLeft <= 365 || urgency === 'expired')) {
          notifications.push({
            id: `order-${r.id}`,
            type: 'order',
            typeLabel: '📋 ثبت سفارش',
            title: `ردیف ${r.rowNumber || '—'} - ${r.proformaNumber || r.orderNumber || '—'}`,
            description: `تاریخ اعتبار ثبت سفارش: ${r.validityDate}`,
            date: expiryDate,
            dateStr: r.validityDate,
            daysLeft,
            urgency,
            record: r
          });
        }
      }
    }

    // 2. Bank Guarantee Extension (تمدید ضمانت نامه)
    if (r.bankGuaranteeExtension && r.bankGuaranteeExtension.match(/\d/)) {
      const expiryDate = extractPersianDate(r.bankGuaranteeExtension);
      if (expiryDate) {
        const daysLeft = daysUntil(expiryDate);
        const urgency = getUrgency(daysLeft);
        if (daysLeft !== null && (daysLeft <= 365 || urgency === 'expired')) {
          notifications.push({
            id: `guarantee-${r.id}`,
            type: 'guarantee',
            typeLabel: '🛡️ ضمانت‌نامه بانکی',
            title: `ردیف ${r.rowNumber || '—'} - ${r.bankGuaranteeStatus || '—'}`,
            description: r.bankGuaranteeExtension,
            date: expiryDate,
            dateStr: r.bankGuaranteeExtension.match(/(1[34]\d{2}\/\d{1,2}\/\d{1,2})/)?.[0],
            daysLeft,
            urgency,
            record: r
          });
        }
      }
    }

    // 3. 10% Guarantee Status (ضمانت‌نامه ۱۰٪)
    if (r.tenPercentGuaranteeStatus && r.tenPercentGuaranteeStatus.match(/\d/) && r.tenPercentGuaranteeStatus.includes('تمدید')) {
      const expiryDate = extractPersianDate(r.tenPercentGuaranteeStatus);
      if (expiryDate) {
        const daysLeft = daysUntil(expiryDate);
        const urgency = getUrgency(daysLeft);
        if (daysLeft !== null && (daysLeft <= 365 || urgency === 'expired')) {
          notifications.push({
            id: `tenPercent-${r.id}`,
            type: 'guarantee',
            typeLabel: '🛡️ ضمانت‌نامه ۱۰٪',
            title: `ردیف ${r.rowNumber || '—'} - نیاز به تمدید`,
            description: r.tenPercentGuaranteeStatus,
            date: expiryDate,
            dateStr: r.tenPercentGuaranteeStatus.match(/(1[34]\d{2}\/\d{1,2}\/\d{1,2})/)?.[0],
            daysLeft,
            urgency,
            record: r
          });
        }
      }
    }

    // 4. Obligation Fulfillment Status (وضعیت رفع تعهد)
    if (r.obligationStatus === 'رفع تعهد نشده' || r.obligationStatus === 'فعلا ندارد') {
      // No specific date, but flag if it's "not fulfilled"
      const urgency = r.obligationStatus === 'رفع تعهد نشده' ? 'warning' : 'info';
      notifications.push({
        id: `obligation-${r.id}`,
        type: 'obligation',
        typeLabel: '✅ رفع تعهد',
        title: `ردیف ${r.rowNumber || '—'} - رفع تعهد ${r.obligationStatus}`,
        description: `رکورد ${r.declarationSerial || r.proformaNumber || '—'} نیاز به پیگیری رفع تعهد دارد`,
        date: null,
        dateStr: null,
        daysLeft: null,
        urgency,
        record: r
      });
    }

    // 5. Pending Allocations (تخصیص‌های در انتظار)
    if (r.allocationDate && r.allocationDate.match(/^\d/) && !r.allocationDate.includes('تخصیص یافته')) {
      const allocationDate = extractPersianDate(r.allocationDate);
      if (allocationDate) {
        const daysLeft = daysUntil(allocationDate);
        // If allocation date has passed or is within future
        if (daysLeft !== null && daysLeft <= 60) {
          notifications.push({
            id: `allocation-${r.id}`,
            type: 'allocation',
            typeLabel: '⏳ تخصیص ارز',
            title: `ردیف ${r.rowNumber || '—'} - در انتظار تخصیص`,
            description: `تاریخ ورود به صف: ${r.allocationDate} | ارزش: ${formatNumber(r.totalValue)} ${r.currency || ''}`,
            date: allocationDate,
            dateStr: r.allocationDate,
            daysLeft,
            urgency: daysLeft < 0 ? 'warning' : 'info',
            record: r
          });
        }
      }
    }
  });

  // Sort by urgency (expired first, then critical, warning, etc.)
  const urgencyOrder = { expired: 0, critical: 1, warning: 2, info: 3, normal: 4 };
  notifications.sort((a, b) => {
    const ua = urgencyOrder[a.urgency];
    const ub = urgencyOrder[b.urgency];
    if (ua !== ub) return ua - ub;
    if (a.daysLeft !== null && b.daysLeft !== null) {
      return a.daysLeft - b.daysLeft;
    }
    return 0;
  });

  return notifications;
}

function updateNotifications() {
  STATE.notifications = analyzeDeadlines();

  // Update nav badge
  const urgentCount = STATE.notifications.filter(n => n.urgency === 'expired' || n.urgency === 'critical').length;
  const navBadge = document.getElementById('nav-notif-count');
  const notifDot = document.getElementById('notif-dot');
  if (navBadge) {
    if (urgentCount > 0) {
      navBadge.textContent = urgentCount > 99 ? '99+' : urgentCount;
      navBadge.style.display = 'block';
    } else {
      navBadge.style.display = 'none';
    }
  }
  if (notifDot) {
    notifDot.style.display = urgentCount > 0 ? 'block' : 'none';
  }
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function updateStorageInfo() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) || '';
    const size = (new Blob([stored]).size / 1024).toFixed(1);
    const count = STATE.records.length + STATE.drafts.length + STATE.deleted.length;
    document.getElementById('storage-info').textContent = `${count} رکورد (${size} KB)`;
  } catch (e) {
    document.getElementById('storage-info').textContent = 'خطا';
  }
}

function toast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-message">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================
// Start
// ============================================
document.addEventListener('DOMContentLoaded', init);
