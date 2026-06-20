# سامانه مدیریت اظهارنامه‌های گمرکی

یک برنامه‌ی تک‌صفحه‌ای (Single Page App) کاملاً ایستا (Static) برای مدیریت اظهارنامه‌های گمرکی، ثبت سفارش‌ها، تخصیص ارز، سررسیدها و گزارش‌ها. این برنامه با **HTML / CSS / JavaScript خالص** نوشته شده و هیچ وابستگی، فریم‌ورک یا مرحله‌ی build ندارد. داده‌ها در `localStorage` مرورگر ذخیره می‌شوند.

> A fully static single-page app for managing customs declarations. Pure HTML/CSS/JS — no dependencies, no build step. Ready to host on GitHub Pages.

---

## 📂 ساختار پروژه

```
.
├── index.html              # صفحه‌ی اصلی (شِل برنامه و همه‌ی المان‌های DOM)
├── css/
│   └── styles.css          # استایل کامل (RTL، تم‌های روشن/تیره/آبی/سبز)
├── js/
│   ├── data.js             # تعریف فیلدها (FIELDS) و داده‌های اولیه (INITIAL_DATA)
│   └── app.js              # کل منطق برنامه (نمایش، فرم، گزارش، خروجی، تقویم)
├── .nojekyll               # جلوگیری از پردازش Jekyll در GitHub Pages
├── .github/workflows/
│   └── deploy.yml          # انتشار خودکار روی GitHub Pages
└── README.md
```

> ⚠️ نکته مهم: ترتیب بارگذاری اسکریپت‌ها در `index.html` باید حفظ شود — ابتدا `js/data.js` و سپس `js/app.js`.

---

## 🚀 اجرا روی GitHub Pages

### روش ۱ — انتشار خودکار با GitHub Actions (پیشنهادی)

1. یک مخزن (repository) جدید در گیت‌هاب بسازید.
2. همه‌ی فایل‌های این پوشه را در ریشه‌ی مخزن قرار دهید و push کنید روی شاخه‌ی `main`:
   ```bash
   git init
   git add .
   git commit -m "اضافه کردن سامانه مدیریت اظهارنامه"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
3. در گیت‌هاب وارد **Settings → Pages** شوید و در بخش **Build and deployment** گزینه‌ی **Source** را روی **GitHub Actions** بگذارید.
4. هر push روی `main` به‌صورت خودکار سایت را منتشر می‌کند. آدرس سایت:
   ```
   https://<USERNAME>.github.io/<REPO>/
   ```

### روش ۲ — انتشار ساده از شاخه (بدون Actions)

1. فایل‌ها را در ریشه‌ی مخزن push کنید.
2. **Settings → Pages → Source: Deploy from a branch** را انتخاب کنید.
3. شاخه را `main` و پوشه را `/ (root)` بگذارید و **Save** کنید.

فایل `.nojekyll` تضمین می‌کند که پوشه‌ها و فایل‌ها بدون دخالت Jekyll سرو شوند.

---

## 💻 اجرای محلی (Local)

چون برنامه از فایل‌های جداگانه‌ی JS استفاده می‌کند، بهتر است با یک وب‌سرور محلی اجرا شود (باز کردن مستقیم `index.html` با `file://` هم معمولاً کار می‌کند):

```bash
# با پایتون
python3 -m http.server 8000

# یا با Node
npx serve .
```

سپس در مرورگر باز کنید: `http://localhost:8000`

---

## ✨ امکانات

- **پیشخوان (Dashboard)** با ویجت‌های قابل شخصی‌سازی
- **لیست اظهارنامه‌ها** با فیلتر، جستجو، مرتب‌سازی و مدیریت ستون‌ها (Drag & Drop)
- **اعلانات و سررسیدها** (هشدار تمدید ضمانت‌نامه، رفع تعهد، تخصیص ارز و ...)
- **گزارش‌های تفصیلی** با انتخاب ستون، پیش‌تنظیم‌ها و جستجوی پرونده
- **فرم افزودن/ویرایش** با تقویم شمسی و میلادی
- **خروجی** Excel / PDF / CSV / JSON و **ورود** داده (Import / Paste از Excel)
- **پشتیبان‌گیری** و بازیابی کامل داده‌ها
- **تم‌های متعدد** (روشن، تیره، آبی، سبز) و طراحی واکنش‌گرا (Responsive) و RTL

---

## 🗄️ داده‌ها

- داده‌ها در `localStorage` مرورگر (کلید `customs_app_data_v1`) ذخیره می‌شوند.
- در اولین اجرا، داده‌های اولیه از `js/data.js` بارگذاری می‌شود.
- برای انتقال داده بین دستگاه‌ها از خروجی **JSON** در بخش پشتیبان‌گیری استفاده کنید.
