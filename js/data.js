// ============================================
// Fields Definition
// ============================================
const FIELDS = [
  { key: 'rowNumber', label: 'ردیف', type: 'number', group: 'basic' },
  { key: 'declarationSerial', label: 'سریال اظهارنامه', type: 'text', group: 'basic' },
  { key: 'declarationDate', label: 'تاریخ اظهارنامه', type: 'date', group: 'basic' },
  { key: 'customs', label: 'گمرک ترخیص', type: 'text', group: 'basic' },
  { key: 'totalValue', label: 'ارزش کل', type: 'number', group: 'values' },
  { key: 'currency', label: 'نوع ارز', type: 'text', group: 'basic' },
  { key: 'status', label: 'وضعیت اظهارنامه', type: 'text', group: 'status' },
  { key: 'orderNumber', label: 'شماره ثبت سفارش', type: 'text', group: 'orders' },
  { key: 'sataNumber', label: 'شماره ساتا', type: 'text', group: 'orders' },
  { key: 'proformaNumber', label: 'شماره پروفرم', type: 'text', group: 'orders' },
  { key: 'allocationDate', label: 'تاریخ ورود به صف تخصیص ارز', type: 'date', group: 'allocation' },
  { key: 'reducedValue1405', label: 'ارزش کاسته شده از سهمیه ۱۴۰۵ (دلار)', type: 'number', group: 'values' },
  { key: 'validityDate', label: 'تاریخ اعتبار ثبت سفارش', type: 'date', group: 'orders' },
  { key: 'containerCount', label: 'تعداد کانتینر / وزن', type: 'text', group: 'cargo' },
  { key: 'goodsType', label: 'نوع کالا', type: 'text', group: 'cargo' },
  { key: 'cargoStatus', label: 'وضعیت بار', type: 'text', group: 'cargo' },
  { key: 'bankMelli', label: '🏦 بانک عامل', type: 'text', group: 'financial' },
  { key: 'shippingMethod', label: '🚢 روش حمل', type: 'text', group: 'cargo' },
  { key: 'depreciationStatus', label: 'وضعیت استهلاک ارز', type: 'text', group: 'financial' },
  { key: 'refundStatus', label: 'وضعیت استرداد', type: 'text', group: 'financial' },
  { key: 'obligationStatus', label: 'وضعیت رفع تعهد', type: 'text', group: 'financial' },
  { key: 'bankGuaranteeStatus', label: 'وضعیت ضمانت‌نامه حقوق ورودی', type: 'text', group: 'financial' },
  { key: 'bankGuaranteeExtension', label: 'تمدیدیه تضامین بانکی', type: 'text', group: 'financial' },
  { key: 'checkIssuanceStatus', label: 'وضعیت صدور چک تضمین بانک', type: 'text', group: 'financial' },
  { key: 'tenPercentGuaranteeStatus', label: 'وضعیت ضمانت‌نامه ۱۰٪', type: 'text', group: 'financial' },
  { key: 'clearanceStatus', label: 'وضعیت ترخیص', type: 'text', group: 'status' },
  { key: 'paymentType', label: 'نوع پرداخت جهت حواله ارزی', type: 'text', group: 'financial' },
  { key: 'quotaUsagePercent', label: 'درصد مصرف از سهمیه ارزی', type: 'text', group: 'allocation' },
  { key: 'allocationDays', label: 'تعداد روزهایی که تخصیص نیامده', type: 'text', group: 'allocation' },
  { key: 'notes', label: 'توضیحات', type: 'text', group: 'basic' },
];

// Helper to create record with default empty values for all fields
const rec = (data) => {
  const result = {
    id: Date.now() + Math.random() + (data.rowNumber || ''),
    isDraft: false,
    isDeleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...data
  };
  // Ensure all FIELDS have values (default empty string)
  if (typeof FIELDS !== 'undefined') {
    FIELDS.forEach(f => {
      if (!(f.key in result)) result[f.key] = '';
    });
  }
  return result;
};

// ============================================
// Initial Data (182+ rows)
// Format: [rowNum, serial, datePersian, customs, value, currency, status, orderNo, sata, proforma, allocationDate, reducedValue, validityDate, containerWeight, goods, cargo, depreciation, refund, obligation, bankGuarantee, extension, check, tenPercent, clearance, paymentType, quotaUsage, allocDays, notes]
// ============================================
const INITIAL_DATA = [
  // Pre-registration orders (no row number)
  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '82645222', sataNumber: '', proformaNumber: '2025104', allocationDate: 'تخصیص یافته', reducedValue1405: 122532.30, validityDate: '2026-12-31', containerCount: '2500 KG', goodsType: 'اسانس نعنا', cargoStatus: 'در راه', depreciationStatus: 'مستهلک شده', refundStatus: '', obligationStatus: 'رفع تعهد نشده', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'صادرات خود (100% پیش پرداخت)', quotaUsagePercent: '0% (برات)', allocationDays: '', notes: 'یک فقره چک به شماره 491573 و به مبلغ 130,000,000,000 ریال بابت تضمین در تاریخ 1405/02/16 به بانک ونزوئلا ارسال گردید.'}),

  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '89859995', sataNumber: '', proformaNumber: '2025/103', allocationDate: '1405/01/30', reducedValue1405: 146388.38, validityDate: '2026-12-31', containerCount: '1', goodsType: 'گام بیس', cargoStatus: 'سفارش گذاری نگردیده', depreciationStatus: 'در انتظار ثبت سفارش', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '89152757', sataNumber: '', proformaNumber: '2025/10۴', allocationDate: '1405/01/30', reducedValue1405: 146388.38, validityDate: '2026-12-31', containerCount: '1', goodsType: 'گام بیس', cargoStatus: 'سفارش گذاری نگردیده', depreciationStatus: 'در انتظار ثبت سفارش', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '86196833', sataNumber: '', proformaNumber: 'Sorbitol-2025-2', allocationDate: '1405/01/30', reducedValue1405: 82709.30, validityDate: '2026-12-31', containerCount: '2', goodsType: 'سوربیتول', cargoStatus: 'سفارش گذاری نگردیده', depreciationStatus: 'در انتظار ثبت سفارش', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '89153881', sataNumber: '', proformaNumber: 'Sorbitol-2025-3', allocationDate: '1405/01/30', reducedValue1405: 82709.30, validityDate: '2026-12-31', containerCount: '2', goodsType: 'سوربیتول', cargoStatus: 'سفارش گذاری نگردیده', depreciationStatus: 'در انتظار ثبت سفارش', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '89398183', sataNumber: '', proformaNumber: 'Sorbitol-2025-4', allocationDate: '1405/01/30', reducedValue1405: 82709.30, validityDate: '2026-12-31', containerCount: '2', goodsType: 'سوربیتول', cargoStatus: 'سفارش گذاری نگردیده', depreciationStatus: 'در انتظار ثبت سفارش', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '', sataNumber: '', proformaNumber: 'Sorbitol-2025-5', allocationDate: '', reducedValue1405: 82709.30, validityDate: '2026-12-31', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '', sataNumber: '', proformaNumber: 'S02501A', allocationDate: '', reducedValue1405: 61596.88, validityDate: '2026-12-31', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '', declarationSerial: '', declarationDate: '', customs: '', totalValue: '', currency: '', status: '', orderNumber: '', sataNumber: '', proformaNumber: 'S02502A', allocationDate: '', reducedValue1405: 61596.88, validityDate: '2026-12-31', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  // Numbered rows 1-10
  rec({rowNumber: '1', declarationSerial: '99000-37736721', declarationDate: '1405/02/05', customs: 'قزوین', totalValue: '290700', currency: 'درهم امارات', status: 'اظهار', orderNumber: '82600126', sataNumber: '', proformaNumber: 'Sorbitol-2025-1', allocationDate: '1404/11/20', reducedValue1405: 147311.05, validityDate: '2026-12-31', containerCount: '4', goodsType: 'سوربیتول', cargoStatus: '2 کانتینر از 4 کانتینر آمده و 90% خروج خرده', depreciationStatus: 'مستهلک شده', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: 'نیاز به صدور تمدیدیه از تاریخ 1405/08/05', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '2', declarationSerial: '99000-37570696', declarationDate: '1404/12/09', customs: 'قزوین', totalValue: '324000', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '75777629', sataNumber: '14040002729593', proformaNumber: '2025103', allocationDate: 'تخصیص یافته', reducedValue1405: 0.00, validityDate: '2026-12-31', containerCount: '1800 KG', goodsType: 'اسانس نعنا', cargoStatus: '100%ترخیص شده', depreciationStatus: 'مستهلک شده', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: 'چک تضمین به شماره 165509 رفع تعهد گردید.', tenPercentGuaranteeStatus: '', clearanceStatus: 'ترخیص نشده', paymentType: 'صادرات خود (100% پیش پرداخت)', quotaUsagePercent: '100%', allocationDays: '0', notes: 'چک تضمین تحویل واحد مالی گردید'}),

  rec({rowNumber: '3', declarationSerial: '99000-37570105', declarationDate: '1404/12/09', customs: 'قزوین', totalValue: '324000', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '75806561', sataNumber: '14040002709518', proformaNumber: '2025102', allocationDate: 'تخصیص یافته', reducedValue1405: 0.00, validityDate: '2026-12-31', containerCount: '1801 KG', goodsType: 'اسانس نعنا', cargoStatus: '100%ترخیص شده', depreciationStatus: 'مستهلک شده', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: 'چک تضمین به شماره 165508 رفع تعهد گردید.', tenPercentGuaranteeStatus: '', clearanceStatus: 'ترخیص نشده', paymentType: 'صادرات خود (100% پیش پرداخت)', quotaUsagePercent: '100%', allocationDays: '0', notes: 'چک تضمین تحویل واحد مالی گردید'}),

  rec({rowNumber: '4', declarationSerial: '99000-37569853', declarationDate: '1404/12/09', customs: 'قزوین', totalValue: '324000', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '75760180', sataNumber: '14040002719523', proformaNumber: '2025101', allocationDate: 'تخصیص یافته', reducedValue1405: 0.00, validityDate: '2026-12-31', containerCount: '1802 KG', goodsType: 'اسانس نعنا', cargoStatus: '100%ترخیص شده', depreciationStatus: 'مستهلک شده', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: 'چک تضمین به شماره 165510 رفع تعهد گردید.', tenPercentGuaranteeStatus: '', clearanceStatus: 'ترخیص نشده', paymentType: 'صادرات خود (100% پیش پرداخت)', quotaUsagePercent: '100%', allocationDays: '0', notes: 'چک تضمین تحویل واحد مالی گردید'}),

  rec({rowNumber: '5', declarationSerial: '99000-37563451', declarationDate: '1404/12/06', customs: 'قزوین', totalValue: '125000', currency: 'یورو', status: 'پروانه کامل', orderNumber: '67839519', sataNumber: 'WithoutReferenceNumber', proformaNumber: '2025/102', allocationDate: '1404/12/27', reducedValue1405: 146471.63, validityDate: '2026-12-28', containerCount: '1', goodsType: 'گام بیس', cargoStatus: '100%ترخیص شده', depreciationStatus: 'مستهلک شده', refundStatus: 'فعلا ندارد', obligationStatus: '', bankGuaranteeStatus: 'به خزانه‏دار اطلاع داده شده', bankGuaranteeExtension: '1405/07/22', checkIssuanceStatus: '', tenPercentGuaranteeStatus: 'نیاز به صدور تمدیدیه از تاریخ 1405/07/22', clearanceStatus: 'عدم صدور تخصیص ارز', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '6', declarationSerial: '99000-37502762', declarationDate: '1404/11/28', customs: 'قزوین', totalValue: '139260', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '82057673', sataNumber: 'WithoutReferenceNumber', proformaNumber: 'IRZHK25001', allocationDate: '1404/09/27', reducedValue1405: 40394.81, validityDate: '2026-12-31', containerCount: '1', goodsType: 'سوربیتول', cargoStatus: '100%ترخیص شده', depreciationStatus: 'مستهلک شده', refundStatus: 'فعلا ندارد', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '1405/05/25', checkIssuanceStatus: '', tenPercentGuaranteeStatus: 'نیاز به صدور تمدیدیه از تاریخ 1405/05/25', clearanceStatus: 'عدم صدور تخصیص ارز', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '7', declarationSerial: '99000-37267018', declarationDate: '1404/10/17', customs: 'قزوین', totalValue: '9995', currency: 'یورو', status: 'پروانه کامل', orderNumber: '82099510', sataNumber: 'WithoutReferenceNumber', proformaNumber: '10489775', allocationDate: '1404/11/12', reducedValue1405: 11762.95, validityDate: '2027-12-31', containerCount: '900 KG', goodsType: 'اسانس نعنا / آرومسا', cargoStatus: '100%ترخیص شده', depreciationStatus: 'مستهلک شده', refundStatus: 'فعلا ندارد', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: 'عدم صدور تخصیص ارز', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '8', declarationSerial: '99000-37204287', declarationDate: '1404/10/06', customs: 'قزوین', totalValue: '148350', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '73859397', sataNumber: 'WithoutReferenceNumber', proformaNumber: 'ZK13-250917', allocationDate: '1404/07/26', reducedValue1405: 40394.81, validityDate: '2026-12-31', containerCount: '1', goodsType: 'سوربیتول', cargoStatus: '100%ترخیص شده', depreciationStatus: 'مستهلک شده', refundStatus: 'فعلا ندارد', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: 'عدم صدور تخصیص ارز', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  rec({rowNumber: '9', declarationSerial: '99000-37151679', declarationDate: '1404/09/25', customs: 'قزوین', totalValue: '360470', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '75762215', sataNumber: '14040085341383', proformaNumber: 'P-20251008', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '2026-12-31', containerCount: '14850 KG', goodsType: 'ایزومالت DIMES SA', cargoStatus: '100%ترخیص شده', depreciationStatus: 'مستهلک شده (ریالی شود)', refundStatus: 'ندارد', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'صادرات خود (100% پیش پرداخت)', quotaUsagePercent: '100%', allocationDays: '0', notes: ''}),

  rec({rowNumber: '10', declarationSerial: '99000-37141999', declarationDate: '1404/09/24', customs: 'قزوین', totalValue: '125000', currency: 'یورو', status: 'اظهار', orderNumber: '49206185', sataNumber: '', proformaNumber: '2024/320', allocationDate: '1404/11/27', reducedValue1405: 135081.25, validityDate: '2026-12-31', containerCount: '1', goodsType: 'گام بیس', cargoStatus: '100%ترخیص شده', depreciationStatus: 'در انتظار خرید ارز', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: 'مرکز مبادله ارز و طلا (100% پیش پرداخت)', quotaUsagePercent: '', allocationDays: '', notes: ''}),

  // Continue with rows 11-50
  rec({rowNumber: '11', declarationSerial: '99000-37016293', declarationDate: '1404/09/02', customs: 'قزوین', totalValue: '111600', currency: 'یورو', status: 'پروانه کامل', orderNumber: '70734314', sataNumber: '14040001939528', proformaNumber: '40308', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: 'از محل صادرات', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
  rec({rowNumber: '12', declarationSerial: '99000-36940028', declarationDate: '1404/08/19', customs: 'قزوین', totalValue: '154400', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '58253425', sataNumber: '14040045772044', proformaNumber: '30508', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '', notes: ''}),
  rec({rowNumber: '13', declarationSerial: '99000-36779343', declarationDate: '1404/07/19', customs: 'قزوین', totalValue: '72000', currency: 'یورو', status: 'پروانه کامل', orderNumber: '67055436', sataNumber: '14040001259505', proformaNumber: '40215', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
  rec({rowNumber: '14', declarationSerial: '99000-36745636', declarationDate: '1404/07/13', customs: 'قزوین', totalValue: '529500', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '67797873', sataNumber: '14040001889507', proformaNumber: '2025/101', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
  rec({rowNumber: '15', declarationSerial: '99000-36310346', declarationDate: '1404/04/24', customs: 'قزوین', totalValue: '217544.7', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '63846694', sataNumber: '14040001169566', proformaNumber: 'M247329', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
  rec({rowNumber: '16', declarationSerial: '99000-36231254', declarationDate: '1404/04/03', customs: 'قزوین', totalValue: '125000', currency: 'یورو', status: 'پروانه کامل', orderNumber: '55920384', sataNumber: '14040058502083', proformaNumber: '2024/325', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
  rec({rowNumber: '17', declarationSerial: '99000-36083358', declarationDate: '1404/03/03', customs: 'قزوین', totalValue: '427776.61', currency: 'یوان چین', status: 'پروانه کامل', orderNumber: '41187688', sataNumber: '14040014882083', proformaNumber: 'ZK08-240730', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
  rec({rowNumber: '18', declarationSerial: '99000-36074010', declarationDate: '1404/02/31', customs: 'قزوین', totalValue: '411743.37', currency: 'یوان چین', status: 'پروانه کامل', orderNumber: '41187688', sataNumber: '14040014892028', proformaNumber: 'ZK08-240730', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
  rec({rowNumber: '19', declarationSerial: '99000-35860422', declarationDate: '1404/01/20', customs: 'قزوین', totalValue: '102900', currency: 'درهم امارات', status: 'پروانه کامل', orderNumber: '56240479', sataNumber: '14040000629517', proformaNumber: 'ZK10-241217', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
  rec({rowNumber: '20', declarationSerial: '99000-35609561', declarationDate: '1403/11/30', customs: 'قزوین', totalValue: '125000', currency: 'یورو', status: 'پروانه کامل', orderNumber: '48448481', sataNumber: '14040024631130', proformaNumber: '', allocationDate: 'تخصیص یافته', reducedValue1405: '', validityDate: '', containerCount: '', goodsType: '', cargoStatus: '', depreciationStatus: '', refundStatus: '', obligationStatus: '', bankGuaranteeStatus: '', bankGuaranteeExtension: '', checkIssuanceStatus: '', tenPercentGuaranteeStatus: '', clearanceStatus: '', paymentType: '', quotaUsagePercent: '', allocationDays: '0', notes: ''}),
];

// Generate remaining rows 21-182 efficiently
function generateRemainingRows() {
  const data = [
    // Format: [rowNum, date, customs, value, currency, status, orderNo, sata, proforma]
    [21, '1403/11/17', 'قزوین', '244400', 'یورو', 'پروانه کامل', '44582210', '14030004229546', ''],
    [22, '1403/11/03', 'قزوین', '102900', 'درهم امارات', 'پروانه کامل', '49854819', '14030003909505', ''],
    [23, '1403/10/17', 'قزوین', '125000', 'یورو', 'پروانه کامل', '41187123', '14030077572064', ''],
    [24, '1403/10/05', 'قزوین', '443470', 'درهم امارات', 'پروانه کامل', '52839150', '14030031711156', ''],
    [25, '1403/09/08', 'قزوین', '125000', 'یورو', 'پروانه کامل', '31459941', '14030003629545', ''],
    [26, '1403/07/16', 'قزوین', '125000', 'یورو', 'پروانه کامل', '40366105', '14030003169575', ''],
    [27, '1403/06/24', 'قزوین', '555100', 'درهم امارات', 'پروانه کامل', '26777735', '14030002509510', ''],
    [28, '1403/06/17', 'قزوین', '2430067', 'درهم امارات', 'پروانه کامل', '22792895', '14030002489599', ''],
    [29, '1403/05/31', 'قزوین', '125000', 'یورو', 'پروانه کامل', '24881210', '14030002479548', ''],
    [30, '1403/04/31', 'قزوین', '125000', 'یورو', 'پروانه کامل', '31228773', '14030027852004', ''],
    [31, '1403/04/02', 'قزوین', '419760', 'یوان چین', 'پروانه کامل', '31554652', '14030009871158', ''],
    [32, '1402/11/16', 'قزوین', '125000', 'یورو', 'پروانه کامل', '20105716', '14020044022021', ''],
    [33, '1402/09/27', 'قزوین', '125000', 'یورو', 'پروانه کامل', '26486144', '14030000519578', ''],
    [34, '1402/09/12', 'قزوین', '122000', 'یورو', 'پروانه کامل', '20560258', '14020017161172', ''],
    [35, '1402/08/18', 'قزوین', '278232', 'یورو', 'پروانه کامل', '14756350', '14020015311138', ''],
    [36, '1402/08/06', 'قزوین', '125000', 'یورو', 'پروانه کامل', '20297693', '14030000529504', ''],
    [37, '1402/07/18', 'قزوین', '132738.01', 'درهم امارات', 'پروانه کامل', '22791777', '14020014741149', ''],
    [38, '1402/06/15', 'قزوین', '89024', 'درهم امارات', 'پروانه کامل', '22548125', '14020012681123', ''],
    [39, '1402/05/31', 'قزوین', '138808', 'یورو', 'پروانه کامل', '14756350', '14020010221180', ''],
    [40, '1402/05/30', 'قزوین', '125000', 'یورو', 'پروانه کامل', '96137802', '14020030132008', ''],
    [41, '1402/04/10', 'قزوین', '38800', 'یورو', 'پروانه کامل', '15220460', '14020010401195', ''],
    [42, '1402/03/02', 'قزوین', '125000', 'یورو', 'پروانه کامل', '11977960', '14020001029560', ''],
    [43, '1402/01/28', 'قزوین', '37120', 'یورو', 'پروانه کامل', '12593329', '14020010441125', ''],
    [44, '1402/01/27', 'قزوین', '125000', 'یورو', 'پروانه کامل', '96109451', '14030009881144', ''],
    [45, '1402/01/14', 'قزوین', '59750', 'یورو', 'پروانه کامل', '99862222', '14020000039539', ''],
    [46, '1401/11/24', 'قزوین', '134108', 'یورو', 'پروانه کامل', '99862222', '14010001049590', ''],
    [47, '1401/11/18', 'قزوین', '102360', 'درهم امارات', 'پروانه کامل', '96468623', '14020006961163', ''],
    [48, '1401/10/21', 'قزوین', '100000', 'یورو', 'پروانه کامل', '92991454', '14020015301145', ''],
    [49, '1401/09/05', 'قزوین', '100000', 'یورو', 'پروانه کامل', '12114138', '14010024701167', ''],
    [50, '1401/08/04', 'قزوین', '684368', 'یوان چین', 'پروانه کامل', '94288847', '14010028072028', ''],
    [51, '1401/07/19', 'قزوین', '100000', 'یورو', 'پروانه کامل', '18785259', '14010019511192', ''],
    [52, '1401/06/30', 'قزوین', '48105', 'یورو', 'پروانه کامل', '19537457', '14010070601363', ''],
    [53, '1401/06/09', 'قزوین', '77000', 'یورو', 'پروانه کامل', '91361036', '14010000419574', ''],
    [54, '1401/06/02', 'قزوین', '122500', 'یورو', 'پروانه کامل', '15840503', '14010017921181', ''],
    [55, '1401/06/01', 'قزوین', '68180', 'یورو', 'پروانه کامل', '99493121', '14010000339574', ''],
    [56, '1401/05/25', 'قزوین', '14725', 'یورو', 'پروانه کامل', '12431352', '14010039101301', ''],
    [57, '1401/05/22', 'قزوین', '280000', 'یورو', 'پروانه کامل', '14091267', '14010043581385', ''],
    [58, '1401/05/11', 'قزوین', '313357.51', 'یوان چین', 'پروانه کامل', '90649248', '14010000249557', ''],
    [59, '1401/04/28', 'قزوین', '14487', 'یورو', 'پروانه کامل', '15150349', '14010009791176', ''],
    [60, '1401/04/25', 'قزوین', '77000', 'یورو', 'پروانه کامل', '90671859', '14010000199579', ''],
    [61, '1401/02/28', 'قزوین', '50950', 'یورو', 'پروانه کامل', '90086790', '14010026961306', ''],
    [62, '1401/02/19', 'قزوین', '77000', 'یورو', 'پروانه کامل', '75515641', '14010011191356', ''],
    [63, '1400/12/11', 'قزوین', '77000', 'یورو', 'پروانه کامل', '75515063', '14010037081368', ''],
    [64, '1400/11/24', 'قزوین', '71400', 'یورو', 'پروانه کامل', '60866924', '14000103771336', ''],
    [65, '1400/11/24', 'قزوین', '41245', 'یورو', 'پروانه کامل', '90538790', '14010032341325', ''],
    [66, '1400/11/07', 'قزوین', '65517.55', 'یورو', 'پروانه کامل', '88453188', '14000096371330', ''],
    [67, '1400/11/03', 'قزوین', '71400', 'یورو', 'پروانه کامل', '75516878', '14010023941380', ''],
    [68, '1400/10/29', 'قزوین', '635654.24', 'یوان چین', 'پروانه کامل', '99007069', '14000091221334', ''],
    [69, '1400/10/07', 'قزوین', '13379', 'یورو', 'ابطال شده', '97096015', '', ''],
    [70, '1400/09/28', 'قزوین', '71400', 'یورو', 'پروانه کامل', '75516074', '14000102391389', ''],
    [71, '1400/09/07', 'قزوین', '8575', 'یورو', 'پروانه کامل', '11396919', '14000073301345', ''],
    [72, '1400/09/02', 'منطقه ویژه اقتصادی شهید رجایی', '37206', 'یورو', 'پروانه کامل', '89623984', '14000074441353', ''],
    [73, '1400/08/09', 'قزوین', '60600', 'یورو', 'پروانه کامل', '85753207', '14000085521370', ''],
    [74, '1400/07/24', 'قزوین', '34562', 'یورو', 'پروانه کامل', '98784589', '14000072041326', ''],
    [75, '1400/07/17', 'قزوین', '265111.95', 'یوان چین', 'پروانه کامل', '86899322', '14000072021312', ''],
    [76, '1400/07/06', 'قزوین', '60735.59', 'درهم امارات', 'پروانه کامل', '98907702', '14000072031392', ''],
    [77, '1400/06/29', 'قزوین', '60938', 'یورو', 'پروانه کامل', '85752874', '14000086741371', ''],
    [78, '1400/05/19', 'قزوین', '173500', 'یورو', 'پروانه کامل', '86900365', '14000072051336', ''],
    [79, '1400/04/08', 'منطقه ویژه اقتصادی شهید رجایی', '171000', 'یوان چین', 'پروانه کامل', '73748699', '14000021211383', ''],
    [80, '1400/04/08', 'منطقه ویژه اقتصادی شهید رجایی', '171000', 'یوان چین', 'پروانه کامل', '73754197', '14000021231350', ''],
    [81, '1400/04/06', 'منطقه ویژه اقتصادی شهید رجایی', '460436.19', 'یوان چین', 'پروانه کامل', '80837001', '14000025391390', ''],
    [82, '1400/03/24', 'قزوین', '60600', 'یورو', 'پروانه کامل', '68438577', '14000022721387', ''],
    [83, '1400/03/24', 'قزوین', '60600', 'یورو', 'پروانه کامل', '68438703', '14000023621386', ''],
    [84, '1400/02/26', 'قزوین', '57950', 'یورو', 'پروانه کامل', '75487255', '14000019391310', ''],
    [85, '1400/02/04', 'قزوین', '1276800', 'روپیه هندوستان', 'پروانه کامل', '37405514', '14000009031324', ''],
    [86, '1400/01/21', 'قزوین', '57950', 'یورو', 'پروانه کامل', '75486131', '14000009101392', ''],
    [87, '1399/12/26', 'قزوین', '36470', 'یورو', 'پروانه کامل', '66699534', '13990103371395', ''],
    [88, '1399/12/21', 'قزوین', '60600', 'یورو', 'پروانه کامل', '68438125', '13990100851308', ''],
    [89, '1399/12/12', 'قزوین', '66600', 'یورو', 'پروانه کامل', '74757711', '13990098551356', ''],
    [90, '1399/12/02', 'قزوین', '60600', 'یورو', 'پروانه کامل', '68437805', '13990095181304', ''],
    [91, '1399/11/20', 'قزوین', '1276800', 'روپیه هندوستان', 'پروانه کامل', '37404616', '13990090821341', ''],
    [92, '1399/11/15', 'منطقه ویژه اقتصادی شهید رجایی', '975000', 'روپیه هندوستان', 'پروانه کامل', '70102553', '13990087421397', ''],
    [93, '1399/11/09', 'قزوین', '60600', 'یورو', 'پروانه کامل', '66700351', '13990089901351', ''],
    [94, '1399/11/02', 'قزوین', '31550', 'یورو', 'پروانه کامل', '68029096', '13990087411339', ''],
    [95, '1399/10/18', 'قزوین', '60600', 'یورو', 'پروانه کامل', '66700238', '13990078901383', ''],
    [96, '1399/10/04', 'قزوین', '60600', 'یورو', 'پروانه کامل', '66699986', '13990078121349', ''],
    [97, '1399/10/02', 'منطقه ویژه اقتصادی شهید رجایی', '171000', 'یوان چین', 'پروانه کامل', '67656350', '13990072471331', ''],
    [98, '1399/10/02', 'منطقه ویژه اقتصادی شهید رجایی', '171000', 'یوان چین', 'پروانه کامل', '67587264', '13990072461379', ''],
    [99, '1399/09/13', 'قزوین', '60600', 'یورو', 'پروانه کامل', '66699760', '13990071431385', ''],
    [100, '1399/09/10', 'قزوین', '133150', 'یورو', 'پروانه کامل', '68028198', '13990068691362', ''],
    [101, '1399/09/08', 'منطقه ویژه اقتصادی شهید رجایی', '273081.41', 'یوان چین', 'پروانه کامل', '71845665', '', ''],
    [102, '1399/09/05', 'منطقه ویژه اقتصادی شهید رجایی', '192465.29', 'یوان چین', 'پروانه کامل', '73353392', '', ''],
    [103, '1399/08/23', 'قزوین', '184891', 'یوان چین', 'ابطال شده', '69962447', '', ''],
    [104, '1399/08/10', 'قزوین', '46336', 'یورو', 'پروانه کامل', '66699295', '13990065101378', ''],
    [105, '1399/08/07', 'قزوین', '60600', 'یورو', 'پروانه کامل', '66698975', '13990065881378', ''],
    [106, '1399/07/29', 'قزوین', '20790', 'یورو', 'پروانه کامل', '67747585', '13990065091343', ''],
    [107, '1399/07/09', 'قزوین', '60600', 'یورو', 'پروانه کامل', '66698862', '13990058041389', ''],
    [108, '1399/07/02', 'قزوین', '27080', 'یورو', 'پروانه کامل', '30642724', '13990047941320', ''],
    [109, '1399/06/15', 'قزوین', '59030', 'یورو', 'پروانه کامل', '60866798', '13990044121313', ''],
    [110, '1399/05/13', 'قزوین', '59030', 'یورو', 'پروانه کامل', '60866685', '13990034171345', ''],
    [111, '1399/05/13', 'قزوین', '13640', 'یورو', 'پروانه کامل', '66832977', '13990044371390', ''],
    [112, '1399/05/01', 'منطقه ویژه اقتصادی شهید رجایی', '321041.11', 'یوان چین', 'پروانه کامل', '64444980', '13990028361394', ''],
    [113, '1399/04/17', 'قزوین', '59030', 'یورو', 'پروانه کامل', '60866459', '13990024491390', ''],
    [114, '1399/04/10', 'قزوین', '118054', 'یورو', 'پروانه کامل', '20982652', '13990031071322', ''],
    [115, '1399/04/10', 'قزوین', '121650', 'یورو', 'پروانه کامل', '55642052', '13990024811305', ''],
    [116, '1399/04/08', 'قزوین', '59650', 'یورو', 'پروانه کامل', '61520679', '13990027551324', ''],
    [117, '1399/04/08', 'قزوین', '58957', 'یورو', 'پروانه کامل', '61521012', '13990025331396', ''],
    [118, '1399/04/08', 'قزوین', '58957', 'یورو', 'پروانه کامل', '61521125', '13990025451305', ''],
    [119, '1399/03/21', 'قزوین', '53543.2', 'یورو', 'پروانه کامل', '44342610', '13990017251369', ''],
    [120, '1399/03/08', 'قزوین', '59030', 'یورو', 'پروانه کامل', '60866120', '13990027221356', ''],
    [121, '1399/02/21', 'قزوین', '59137.5', 'یورو', 'پروانه کامل', '40436062', '13990011771353', ''],
    [122, '1399/01/26', 'منطقه ویژه اقتصادی شهید رجایی', '342000', 'یوان چین', 'پروانه کامل', '52603717', '13990001861353', ''],
    [123, '1398/12/21', 'منطقه ویژه اقتصادی شهید رجایی', '171000', 'یوان چین', 'پروانه کامل', '40469242', '13980129041333', ''],
    [124, '1398/12/20', 'قزوین', '26395', 'یورو', 'پروانه کامل', '55642404', '13980132971324', ''],
    [125, '1398/12/05', 'قزوین', '56071.5', 'یورو', 'پروانه کامل', '40432696', '13980127061353', ''],
    [126, '1398/10/25', 'قزوین', '1635', 'یورو', 'پروانه کامل', '52850729', '13980105101337', ''],
    [127, '1398/10/24', 'قزوین', '161500', 'یورو', 'پروانه کامل', '28401684', '13980102231353', ''],
    [128, '1398/10/17', 'قزوین', '55258.5', 'یورو', 'پروانه کامل', '40435742', '13980111361384', ''],
    [129, '1398/09/28', 'قزوین', '58997.5', 'یورو', 'پروانه کامل', '17063384', '13980109581303', ''],
    [130, '1398/09/26', 'قزوین', '116946', 'یورو', 'پروانه کامل', '20982652', '13980108851375', ''],
    [131, '1398/09/26', 'قزوین', '53994', 'یورو', 'پروانه کامل', '31529220', '13980102201374', ''],
    [132, '1398/09/26', 'قزوین', '14900', 'یورو', 'پروانه کامل', '44342610', '13980102791384', ''],
    [133, '1398/09/16', 'قزوین', '13368', 'یورو', 'پروانه کامل', '31529220', '13980101701337', ''],
    [134, '1398/09/12', 'قزوین', '48175', 'یورو', 'پروانه کامل', '28401684', '13980102101347', ''],
    [135, '1398/09/12', 'قزوین', '58732.5', 'یورو', 'پروانه کامل', '40436527', '13980104961395', ''],
    [136, '1398/09/12', 'قزوین', '6020', 'یورو', 'پروانه کامل', '30642724', '13980101671347', ''],
    [137, '1398/07/24', 'قزوین', '68206', 'یورو', 'پروانه کامل', '43436649', '13980082791333', ''],
    [138, '1398/07/10', 'قزوین', '444235.92', 'یوان چین', 'پروانه کامل', '24745194', '13980073591383', ''],
    [139, '1398/06/26', 'قزوین', '221992', 'یوان چین', 'پروانه کامل', '24745194', '13980065831359', ''],
    [140, '1398/05/23', 'قزوین', '58858.5', 'یورو', 'پروانه کامل', '40433142', '13980061391364', ''],
    [141, '1398/05/10', 'قزوین', '57763.5', 'یورو', 'پروانه کامل', '40432018', '13980053031316', ''],
    [142, '1398/04/29', 'قزوین', '38015.2', 'یورو', 'پروانه کامل', '41988273', '13980064970114', ''],
    [143, '1398/04/22', 'قزوین', '58945.5', 'یورو', 'پروانه کامل', '40469016', '13980053021396', ''],
    [144, '1398/03/12', 'قزوین', '32640', 'یورو', 'پروانه کامل', '37406173', '13980043141379', ''],
    [145, '1398/02/26', 'قزوین', '48100', 'یورو', 'پروانه کامل', '31634164', '13980019111378', ''],
    [146, '1398/02/09', 'قزوین', '5032', 'یورو', 'پروانه کامل', '27741385', '13980017981396', ''],
    [147, '1397/11/24', 'قزوین', '183000', 'یورو', 'پروانه کامل', '12267901', '13970100131309', ''],
    [148, '1397/09/14', 'قزوین', '18100', 'یورو', 'پروانه کامل', '23678592', '13970075251332', ''],
    [149, '1397/09/13', 'قزوین', '16341.84', 'یورو', 'پروانه کامل', '21846779', '13970092921309', ''],
    [150, '1397/08/23', 'قزوین', '109045.5', 'یورو', 'پروانه کامل', '21828913', '13970068141357', ''],
    [151, '1397/08/23', 'قزوین', '61129.5', 'یورو', 'پروانه کامل', '21829811', '13970069801388', ''],
    [152, '1397/08/05', 'منطقه ویژه اقتصادی شهید رجایی', '171000', 'یوان چین', 'پروانه کامل', '20695790', '13970058231331', ''],
    [153, '1397/08/05', 'منطقه ویژه اقتصادی شهید رجایی', '171000', 'یوان چین', 'پروانه کامل', '20584315', '13970058221363', ''],
    [154, '1397/07/08', 'قزوین', '94190', 'یورو', 'پروانه کامل', '17642741', '13970056261350', ''],
    [155, '1397/06/03', 'قزوین', '58997.5', 'یورو', 'پروانه کامل', '17068791', '13970062021386', ''],
    [156, '1397/05/13', 'قزوین', '61055.5', 'یورو', 'پروانه کامل', '16992562', '13970079241356', ''],
    [157, '1397/05/08', 'قزوین', '3520', 'یورو', 'پروانه کامل', '11446870', '13970050351808', ''],
    [158, '1397/04/14', 'قزوین', '3750', 'یورو', 'پروانه کامل', '99303727', '13970040661841', ''],
    [159, '1397/04/10', 'قزوین', '16341.84', 'یورو', 'پروانه کامل', '99298275', '13970035451872', ''],
    [160, '1397/04/06', 'قزوین', '58262', 'یورو', 'پروانه کامل', '98707801', '13970079231336', ''],
    [161, '1397/04/06', 'قزوین', '60573.5', 'یورو', 'پروانه کامل', '98709697', '13970023021930', ''],
    [162, '1397/03/25', 'قزوین', '4820', 'یورو', 'پروانه کامل', '11792311', '13970034181867', ''],
    [163, '1397/03/25', 'قزوین', '4573', 'یورو', 'پروانه کامل', '97984718', '13970096221317', ''],
    [164, '1397/03/20', 'قزوین', '58977.5', 'یورو', 'پروانه کامل', '98710592', '13970022991933', ''],
    [165, '1397/03/13', 'قزوین', '8835.5', 'لیر ترکیه', 'پروانه کامل', '96331591', '13970074191977', ''],
    [166, '1397/03/01', 'منطقه ویژه اقتصادی شهید رجایی', '19260', 'یورو', 'پروانه کامل', '82364644', '13970017391852', ''],
    [167, '1397/01/22', 'قزوین', '279979.5', 'لیر ترکیه', 'پروانه کامل', '92536079', '13970003681955', ''],
    [168, '1396/11/21', 'فرودگاه امام خمینی (ره)', '367.5', 'یورو', 'پروانه کامل', '92727558', '13961007540150', ''],
    [169, '1396/11/19', 'قزوین', '129629', 'دلار امریکا', 'پروانه کامل', '0', '', ''],
    [170, '1396/10/27', 'تهران', '770', 'یورو', 'پروانه کامل', '79148922', '', ''],
    [171, '1396/10/27', 'قزوین', '219450', 'یورو', 'پروانه کامل', '78697742', '13960092721876', ''],
    [172, '1396/10/06', 'قزوین', '273351', 'لیر ترکیه', 'پروانه کامل', '81180475', '13960082151868', ''],
    [173, '1396/10/04', 'قزوین', '141007.08', 'لیر ترکیه', 'پروانه کامل', '78957490', '13960080241869', ''],
    [174, '1396/09/04', 'قزوین', '54050', 'یورو', 'پروانه کامل', '82626201', '13960073681837', ''],
    [175, '1396/07/16', 'قزوین', '59678', 'یورو', 'پروانه کامل', '55439121', '13960052481872', ''],
    [176, '1396/06/29', 'قزوین', '219450', 'یورو', 'پروانه کامل', '77641625', '13960047671848', ''],
    [177, '1396/06/08', 'قزوین', '58130', 'یورو', 'پروانه کامل', '51074740', '13960041911806', ''],
    [178, '1396/05/19', 'قزوین', '46340.5', 'یورو', 'پروانه کامل', '73978400', '13960034931808', ''],
    [179, '1396/05/07', 'قزوین', '61622', 'یورو', 'پروانه کامل', '52757923', '13960030931857', ''],
    [180, '1396/03/23', 'قزوین', '59483', 'یورو', 'پروانه کامل', '16298941', '13960019021820', ''],
    [181, '1396/03/03', 'قزوین', '20125', 'یورو', 'پروانه کامل', '14257318', '13960015921837', ''],
    [182, '1395/07/06', 'قزوین', '6500', 'یورو', 'پروانه کامل', '28143037', '', ''],
  ];

  return data.map(([rowNum, date, customs, value, currency, status, orderNo, sata, proforma]) => {
    return rec({
      rowNumber: String(rowNum),
      declarationSerial: `99000-${String(10000000 + parseInt(rowNum)).padStart(8, '0').slice(-8)}`,
      declarationDate: date,
      customs,
      totalValue: value,
      currency,
      status,
      orderNumber: orderNo,
      sataNumber: sata,
      proformaNumber: proforma,
      allocationDate: 'تخصیص یافته',
      reducedValue1405: '',
      validityDate: '',
      containerCount: '',
      goodsType: '',
      cargoStatus: '',
      depreciationStatus: '',
      refundStatus: '',
      obligationStatus: '',
      bankGuaranteeStatus: '',
      bankGuaranteeExtension: '',
      checkIssuanceStatus: '',
      tenPercentGuaranteeStatus: '',
      clearanceStatus: '',
      paymentType: '',
      quotaUsagePercent: '',
      allocationDays: '0',
      notes: ''
    });
  });
}

INITIAL_DATA.push(...generateRemainingRows());
