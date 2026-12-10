# Portfolio — إبراهيم رمضان

موقع شخصي (بورتفوليو) بالعربي والإنجليزي، HTML/CSS/JS عادي بدون أي build step.

A personal portfolio site in Arabic and English. Plain HTML, CSS and JavaScript — no framework, no build step.

---

## العربية

### إيه ده؟

صفحة واحدة بنسختين:

- `index.html` — النسخة العربية (`dir="rtl"`)
- `en.html` — النسخة الإنجليزية (`dir="ltr"`)

الصفحتين بيشاركوا نفس ملف الستايل ونفس ملف الجافاسكريبت، فالتعديل بيحصل مرة واحدة.

### الملفات

```
index.html        الصفحة العربية
en.html           الصفحة الإنجليزية
css/style.css     كل الستايل (مشترك بين النسختين)
js/main.js        سويتش اللغة، عارض الديمو، اختيار رقم الواتساب، وبوابة رقم الموبايل
assets/img/       صور الشغل وصورة البروفايل
assets/video/     فيديو الريل
```

### تشغيله على جهازك

الموقع ملفات ثابتة، فمحتاج سيرفر بسيط (مش هيفتح صح لو دبل كليك على الملف):

```bash
python3 -m http.server 8080
```

وبعدها افتح `http://localhost:8080`.

### نشره

الموقع منشور حاليًا على Surge على `https://ibrahimramadan.surge.sh`. لو عايز تنشره من الريبو ده:

```bash
npx surge . ibrahimramadan.surge.sh
```

أو من GitHub Pages: من إعدادات الريبو فعّل Pages على البرانش `main` والروت، والموقع هيشتغل زي ما هو (مفيش أي حاجة محتاجة build).

لو ربطت دومين خاص، ضيف ملف `CNAME` فيه الدومين.

### الديمو التفاعلي

الزرار "عايز ده" بيفتح عارض فيه ٣ أنظمة تجريبية. الأنظمة دي مستضافة على الموقع الحالي تحت `demos/`، ومسارها في `js/main.js`:

```js
var DEMO_BASE = 'https://ibrahimramadan.surge.sh/demos/';
```

لو حبيت تحط نسخة محلية منها جوه الريبو، اعمل مجلد `demos/` وغيّر القيمة لـ `'demos/'`.

### ملاحظات

- الصفحة بتحتاج نت لخط Cairo من Google Fonts. لو النت قطع، الخط بيرجع لخط النظام وشكل الصفحة بيفضل سليم.
- بوابة رقم الموبايل بتتحفظ في `localStorage` لمدة ١٢ ساعة على نفس الجهاز، مش بتبعت الرقم لأي مكان.

---

## English

### What is this?

Two pages sharing one stylesheet and one script:

- `index.html` — Arabic version (`dir="rtl"`)
- `en.html` — English version (`dir="ltr"`)

### Files

```
index.html        Arabic page
en.html           English page
css/style.css     all styles (shared by both pages)
js/main.js        language switch helpers, demo viewer, WhatsApp number chooser, phone gate
assets/img/       project screenshots and profile photo
assets/video/     the reel video
```

### Run it locally

It is a static site, so serve the folder (opening the file directly will not work):

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

### Deploy

The site is currently published on Surge at `https://ibrahimramadan.surge.sh`. To deploy from this repo:

```bash
npx surge . ibrahimramadan.surge.sh
```

Or use GitHub Pages: enable Pages on `main` at the repo root. There is nothing to build.

If you attach a custom domain, add a `CNAME` file containing the domain.

### The interactive demos

The "I want this" buttons open a viewer with three demo systems. They are hosted on the live site under `demos/`; the path lives in `js/main.js` as `DEMO_BASE`. Point it at a local `demos/` folder if you copy them into the repo.

### Notes

- The page loads the Cairo font from Google Fonts. Without a connection it falls back to a system font and the layout still holds.
- The phone gate stores its timestamp in `localStorage` for 12 hours on that device. The number is never sent anywhere.
