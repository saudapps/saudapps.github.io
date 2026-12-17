// Progressive enhancement for the portfolio and product routes.
window.mountGlass = function (styles, circleStyles, shell) {
  const params = new URLSearchParams(location.search);
  function read(key) {
    try {
      return localStorage.getItem("saudapps-" + key);
    } catch {
      return null;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem("saudapps-" + key, value);
    } catch {}
  }
  const lang =
    [params.get("lang"), read("lang")].find((v) => v === "en" || v === "ar") ||
    (/^ar/i.test(navigator.language) ? "ar" : "en");
  const ar = lang === "ar";
  const homeTitle = ar ? "تطبيقات سعود · Saud Apps" : "Saud Apps";
  const systemTheme = matchMedia("(prefers-color-scheme: dark)");
  const initialLight = read("theme") === "light" || (read("theme") !== "dark" && !systemTheme.matches);
  function updateTheme(light) {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    document.documentElement.classList.toggle("day", light);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? "#eef2f7" : "#040711";
  }
  const template = document.createElement("template");
  template.innerHTML = shell;
  const view = template.content.querySelector("#" + lang).content;
  document.querySelectorAll("style,link[rel=stylesheet]").forEach((node) => node.remove());
  for (const [id, sheet] of [
    ["glasscss", styles],
    ["diskcss", circleStyles],
  ]) {
    const style = document.createElement("style");
    style.id = id;
    style.textContent = sheet;
    document.head.append(style);
  }
  document.body.className = "";
  document.documentElement.className = "";
  document.documentElement.lang = lang;
  document.documentElement.dir = ar ? "rtl" : "ltr";
  document.body.replaceChildren(view);
  updateTheme(initialLight);
  const catalog = [
    {
      key: "sshift",
      name: "SShift",
      desc: "تقويم الورديات",
      color: "#509aff",
      img: "/assets/glass/icons/sshift.webp",
      first: "وردياتك واضحة",
      last: "من أول نظرة.",
      copy: "شوف أيام الدوام والراحة والإجازات في تقويم واحد، وخطّط لأسبوعك على حسب وردياتك.",
      views: [
        [
          "التقويم",
          "متى إجازتي الجاية؟",
          "ألوان الورديات تفرّق بين الدوام والراحة. افتح الشهر وتتبّع النمط من أول يوم إلى آخره.",
        ],
        [
          "لوحة المتابعة",
          "شوف الشهر بالأرقام",
          "راجع عدد الورديات وأيام الراحة في لوحة واحدة بدل ما تعدّها يوم بيوم.",
        ],
        ["المظهر", "ألوان تعرفها من بعيد", "خصّص ألوان التقويم عشان تميّز كل وردية بنظرة."],
      ],
      labels: ["التقويم", "لوحة المتابعة", "المظهر"],
      store: "https://apps.apple.com/us/app/sshift/id6751362215",
      campaignUrl: "https://apps.apple.com/app/apple-store/id6751362215?pt=128075273&ct=saudim-sshift&mt=8",
      screens: [
        "/sshift/assets/screenshots/5-2/01-calendar-dark-preview.jpg",
        "/sshift/assets/screenshots/5-2/02-dashboard-light-preview.jpg",
        "/sshift/assets/screenshots/5-1/04-ar-dark-appearance.jpg",
      ],
      privacy: "/sshift/privacy/",
      terms: "",
      version: "iOS · v5.4.0",
      en: {
        name: "SShift",
        desc: "Shift calendar",
        first: "Your shifts",
        last: "at a glance.",
        copy: "See workdays, days off and leave on one calendar. Plan the rest of your week around your shifts.",
        views: [
          [
            "Calendar",
            "When is my next day off?",
            "Follow the colors across the month to tell workdays from rest days.",
          ],
          [
            "Dashboard",
            "See the month in numbers",
            "Check your shift and rest day totals without counting them by hand.",
          ],
          ["Colors", "Make each shift stand out", "Choose a color for each shift so you can spot it quickly."],
        ],
        labels: ["Calendar", "Dashboard", "Colors"],
      },
    },
    {
      key: "phonespace",
      name: "PhoneSpace",
      desc: "إدارة مساحة التخزين",
      color: "#ffbc62",
      img: "/assets/glass/icons/phonespace.webp",
      first: "مساحة أكبر",
      last: "للي يهمّك.",
      copy: "اعرف شو يشغل مساحة آيفونك، وراجع صورك وفيديوهاتك قبل ما تقرّر شو تحتفظ فيه.",
      views: [
        [
          "المكتبة",
          "وين راحت المساحة؟",
          "ابدأ بنظرة على مكتبتك، وشوف أي أنواع الملفات تأخذ أكبر حصة من مساحة التخزين.",
        ],
        ["حجم الصور", "نفس الصورة بحجم أصغر", "حدّد الصور وراجع فرق الحجم قبل ما تحفظ النسخ الجديدة."],
        ["تحويل الصور", "صيغة تناسبك", "اختر الصور اللي تحتاجها وحدّد صيغة التحويل قبل المشاركة."],
      ],
      labels: ["المكتبة", "حجم الصور", "تحويل الصور"],
      store: "https://apps.apple.com/us/app/phonespace-storage-cleaner/id6765632161",
      campaignUrl: "https://apps.apple.com/app/apple-store/id6765632161?pt=128075273&ct=saudim-phonespace&mt=8",
      screens: [
        "/phonespace/assets/screenshots/home-dark.jpg",
        "/phonespace/assets/screenshots/resize.jpg",
        "/phonespace/assets/screenshots/convert-photos.jpg",
      ],
      privacy: "/phonespace/privacy.html",
      terms: "/phonespace/terms.html",
      version: "iOS · v1.2.2",
      en: {
        name: "PhoneSpace",
        desc: "Storage management",
        first: "Make room",
        last: "for what matters.",
        copy: "Find out what takes up space on your iPhone. Review photos and videos before you decide what to keep.",
        views: [
          ["Library", "Where did the space go?", "See which parts of your library take up the most storage."],
          [
            "Resize",
            "Save smaller copies",
            "Select photos and check how much space you could save before resizing.",
          ],
          ["Convert", "Pick the right format", "Choose your photos and the format you need before sharing."],
        ],
        labels: ["Library", "Resize", "Convert"],
      },
    },
    {
      key: "filed",
      name: "Filed",
      desc: "تنظيم ملفات PDF",
      color: "#63a7ff",
      img: "/assets/glass/icons/filed.webp",
      first: "كل مستند",
      last: "له مكانه.",
      copy: "امسح أوراقك ورتّب ملفات PDF على آيفونك. وقّع نسخة بخط يدك واحتفظ بالأصل في المجلد نفسه.",
      views: [
        ["المكتبة", "مجلّد لكل معاملة", "اجمع عقودك وفواتيرك في مجلّدات ملوّنة على آيفونك، وافتح أي ملف من دون حساب."],
        ["الوسوم", "اعرف ما يحتاج مراجعة", "اختر وسم «مراجعة» لعرض العقود اللي تنتظر توقيعك، أو ابحث باسم الملف."],
        ["التوقيع", "وقّع نسخة واحتفظ بالأصل", "ارسم توقيعك وضعه على الصفحة. شارك النسخة الموقّعة من دون تغيير الملف الأصلي."],
      ],
      labels: ["المكتبة", "الوسوم", "التوقيع"],
      posters: [
        ["library", "كل مستند له مكانه", "A place for every PDF"],
        ["sign", "وقّع نسخة واحتفظ بالأصل", "Sign a copy. Keep the original."],
        ["scan", "من الورق إلى PDF", "From paper to PDF"],
        ["tags", "رتّب ملفاتك بالألوان", "Organize by color"],
        ["reader", "اقرأ كل التفاصيل", "Read every detail"],
        ["privacy", "ملفاتك تبقى على جهازك", "Your files stay on your device"],
      ],
      store: "https://apps.apple.com/ae/app/filed-pdf-organizer/id6781196551",
      campaignUrl: "https://apps.apple.com/app/apple-store/id6781196551?pt=128075273&ct=saudim-filed&mt=8",
      screens: [
        "/filed/assets/showcase/ar/folders.webp",
        "/filed/assets/showcase/ar/filters.webp",
        "/filed/assets/showcase/ar/signature.webp",
      ],
      privacy: "/filed/privacy/",
      terms: "/filed/terms/",
      version: "iOS · v1.0.2",
      en: {
        name: "Filed",
        desc: "PDF library",
        first: "A place for",
        last: "every PDF.",
        copy: "Scan and organize documents on your iPhone. Sign a copy by hand and keep the original in the same folder.",
        views: [
          ["Library", "A folder for every project", "Keep contracts and invoices in color-coded folders on your iPhone. No account required."],
          ["Tags", "See what needs attention", "Filter by Review to find contracts that need a signature, or search for a file by name."],
          ["Sign", "Sign a copy. Keep the original.", "Draw your signature and place it on the page. Share the signed copy without changing the original."],
        ],
        labels: ["Library", "Tags", "Sign"],
      },
    },
    {
      key: "dufaat",
      name: "Dufaat",
      desc: "متابعة الأقساط",
      color: "#45e3c0",
      img: "/assets/glass/icons/dufaat.webp",
      first: "كل قسط",
      last: "في وقته.",
      copy: "تابع خطط التقسيط والمدفوعات القريبة، وشوف كم سدّدت وشو باقي عليك.",
      views: [
        ["الخطط", "من أول قسط لآخر قسط", "لكل خطة شريط تقدّم يبيّن لك كم قطعت من مشوار السداد."],
        ["قريبًا", "شو يستحق قريب؟", "راجع الدفعات القريبة وتواريخها عشان تعرف شو يحتاج انتباهك أول."],
        ["نظرة مالية", "شوف التزاماتك مع بعض", "اجمع مبالغ الخطط في نظرة وحدة وراجع اللي بعده مستحق."],
      ],
      labels: ["الخطط", "قريبًا", "نظرة مالية"],
      store: "https://apps.apple.com/ae/app/dufaat/id6780440703",
      campaignUrl: "https://apps.apple.com/app/apple-store/id6780440703?pt=128075273&ct=saudim-dufaat&mt=8",
      screens: [
        "/dufaat/assets/screenshots/plans-2-2.jpg",
        "/dufaat/assets/screenshots/pay-soon-2-2.jpg",
        "/dufaat/assets/screenshots/financial-outlook-2-2.jpg",
      ],
      privacy: "/dufaat/privacy/",
      terms: "/dufaat/terms/",
      version: "iOS · v2.4.0",
      en: {
        name: "Dufaat",
        desc: "Installment tracker",
        first: "See every",
        last: "installment.",
        copy: "Keep your payment plans and upcoming due dates together on your iPhone.",
        views: [
          ["Plans", "Track each plan", "A progress bar shows how much of each plan you have paid."],
          [
            "Due soon",
            "What’s due next?",
            "Review upcoming payments by date to see what needs your attention first.",
          ],
          ["Outlook", "See the full amount", "Review your plans together and check what you still owe."],
        ],
        labels: ["Plans", "Due soon", "Outlook"],
      },
    },
    {
      key: "dabta",
      name: "ضبطة",
      desc: "الميزانية الشهرية",
      color: "#ff7a6e",
      img: "/assets/glass/icons/dabta.webp",
      first: "كم باقي لك",
      last: "لين الراتب؟",
      copy: "رتّب دخلك والتزاماتك على موعد نزول الراتب. شوف المتاح لك اليوم ورحّل الباقي للشهر الياي.",
      views: [
        [
          "ميزانيتي",
          "شهرك يبدأ يوم الراتب",
          "حدّد دورة راتبك وخلّ الميزانية تمشي على تواريخك، حتى لو بدأ الشهر في يوم ٢٨.",
        ],
        [
          "الفواتير",
          "وش باقي من الفواتير؟",
          "راجع الالتزامات الثابتة وأكّد المبلغ المتغيّر عشان تتضح لك الحسبة.",
        ],
        [
          "الترحيل",
          "كل شهر يكمّل اللي قبله",
          "شوف الباقي من الشهر الماضي مع المتاح لك الحين، واعرف كم تقدر تصرف في اليوم.",
        ],
      ],
      labels: ["ميزانيتي", "الفواتير", "الترحيل"],
      store: "https://apps.apple.com/app/id6824462416",
      campaignUrl: "https://apps.apple.com/app/apple-store/id6824462416?pt=128075273&ct=saudim-dabta&mt=8",
      screens: [],
      privacy: "/dabta/privacy/",
      terms: "/dabta/terms/",
      version: "iOS · v1.1.0",
      en: {
        name: "Dabta",
        desc: "Monthly budget",
        first: "What’s left",
        last: "after bills?",
        copy: "Start on payday, account for bills and see what you have available for the rest of the month.",
        views: [
          [
            "Budget",
            "Start on payday",
            "Set the dates that match your pay cycle, even if your month starts on the 28th.",
          ],
          [
            "Bills",
            "Check your bills",
            "Review recurring bills and confirm amounts that change from month to month.",
          ],
          [
            "Rollover",
            "Carry the balance forward",
            "See what rolled over and check how much you can spend each day.",
          ],
        ],
        labels: ["Budget", "Bills", "Rollover"],
      },
    },
    {
      key: "latansa",
      name: "لا تنسى",
      desc: "تذكير بالأدوية والمواعيد",
      color: "#ff9245",
      img: "/assets/glass/icons/latansa.webp",
      first: "دواؤك في وقته،",
      last: "وموعدك في يومه.",
      copy: "رتّب تذكيرات الأدوية ومواعيد الطبيب لك ولأهلك، وميّز كل دواء بصورته.",
      views: [
        ["اليوم", "يومك قدّامك", "شوف مواعيد الأدوية وزيارات الطبيب مرتّبة حسب الوقت في شاشة اليوم."],
        ["صورة الدواء", "تعرفه من صورته", "افتح التذكير وشوف الاسم والصورة، وسجّل الجرعة في التطبيق."],
        ["المواعيد", "موعد الطبيب في مكانه", "احتفظ بتفاصيل الزيارة مع الموعد عشان ترجع لها وقت ما تحتاج."],
      ],
      labels: ["اليوم", "صورة الدواء", "المواعيد"],
      store: "https://apps.apple.com/app/id6842928574",
      campaignUrl: "https://apps.apple.com/app/apple-store/id6842928574?pt=128075273&ct=saudim-latansa&mt=8",
      screens: [
        "/latansa/assets/screenshots/ar/today.jpg",
        "/latansa/assets/screenshots/ar/dose.jpg",
        "/latansa/assets/screenshots/ar/appointment.jpg",
      ],
      privacy: "/latansa/privacy/",
      terms: "/latansa/terms/",
      version: "iOS · v1.0",
      en: {
        name: "La Tansa",
        desc: "Medication reminders",
        first: "Doses and",
        last: "appointments.",
        copy: "Keep track of your medication schedule and upcoming visits on your iPhone.",
        views: [
          ["Today", "See today’s schedule", "Review the doses and appointments on your list for today."],
          [
            "Doses",
            "Check the name and photo",
            "Open a reminder, check the medication and record the dose in the app.",
          ],
          [
            "Visits",
            "Save appointment details",
            "Keep notes about your visit with the appointment for easy reference.",
          ],
        ],
        labels: ["Today", "Doses", "Visits"],
      },
    },
  ];
  if (!ar)
    for (const app of catalog) {
      Object.assign(app, app.en);
      app.screens = app.screens.map((s) =>
        s.replace("/ar/", "/en/").replace("-ar-dark-", "-en-light-").replace("library-ar", "library-dark"),
      );
    }
  const updates = document.getElementById("updates");
  for (const { key, version } of catalog) {
    const section = document.createElement("div");
    section.dataset.product = key;
    section.hidden = true;
    const badge = (field, value = "") =>
      '<span data-app="' +
      key +
      '" data-field="' +
      field +
      '"' +
      (value ? "" : ' style="display:none"') +
      ">" +
      value +
      "</span>";
    section.innerHTML =
      '<div class="badges">' +
      badge("status", ar ? "على آب ستور" : "On the App Store") +
      badge("version", version) +
      badge("rating") +
      badge("updated") +
      "</div><details><summary>" +
      (ar ? "آخر التحديثات" : "Release notes") +
      '</summary><div data-releases="' +
      key +
      '"></div></details>';
    updates.append(section);
  }
  // Native share sheets can inspect the current document after an in-page
  // transition. Crawlers receive the matching tags from the route's HTML.
  // Social title, social description, image alt and optional distinct HTML description.
  const shareCopy = {
    home: [
      "Saud Apps — thoughtful software for iPhone",
      "A small software studio building private, on-device iOS apps. No accounts, no tracking — sharpened with thoughtful AI.",
      "Saud Apps · Six iPhone apps",
      "Saud Apps — six focused, private iPhone apps made by one independent developer.",
    ],
    sshift: [
      "SShift — Shift Calendar for iPhone",
      "Plan shifts, rest, and leave. Native iOS, bilingual in English and Arabic, with optional iCloud synchronization and private schedule sharing.",
      "SShift",
      "Plan shifts, rest & leave. A bilingual iOS shift calendar with optional iCloud synchronization and private schedule sharing.",
    ],
    phonespace: [
      "PhoneSpace — Storage Cleaner for iPhone",
      "Review photos, videos, contacts, and files on your iPhone. Processing stays on-device and nothing is uploaded.",
      "PhoneSpace",
      "PhoneSpace is a private, on-device storage cleaner for reviewing photos, videos, contacts, and files on iPhone.",
    ],
    filed: [
      "Filed — Your private PDF library",
      "Receive, organize, read, sign, and share PDFs on your iPhone. Filed is local-first, with no accounts and no tracking.",
      "Filed",
      "Filed is a private, local-first PDF library for receiving, organizing, reading, signing, and sharing documents on iPhone.",
    ],
    dufaat: [
      "Dufaat — A calm path from due to settled",
      "Plan installments, see what is due, record payments, and keep proof on device. Optional Dufaat Plus is a one-time In-App Purchase.",
      "Dufaat",
      "Dufaat is a private installment and Pay Soon tracker for iPhone and iPad, with an optional one-time Dufaat Plus In-App Purchase.",
    ],
    dabta: [
      "Dabta — Salary, bills and what’s left",
      "Set up your income and obligations once. Each month carries over, closes in about two minutes and shows what’s left. Private, on your phone, in Arabic and English.",
      "Dabta · ضبطة",
    ],
    latansa: [
      "La Tansa — Medication and appointment reminders",
      "Reminders for medication times and doctor’s appointments, for you and for those you care for. Everything stays on your phone.",
      "La Tansa · لا تنسى",
      "Reminders for medication times and doctor’s appointments, for you and for those you care for. Enter them once; the phone reminds you at the right time, with a photo of the medicine itself. Everything stays on your phone.",
    ],
  };
  function syncRoute() {
    const path = location.pathname.replace(/index\.html$/, "");
    const canonical = document.querySelector("link[rel=canonical]");
    if (canonical) canonical.href = "https://saud.im" + path;
    const key = catalog.find((app) => path === "/" + app.key + "/")?.key || "home";
    const [title, description, alt, pageDescription = description] = shareCopy[key];
    const summary = document.querySelector('meta[name="description"]');
    if (summary) summary.content = pageDescription;
    const fields = {
      title,
      description,
      image: "https://saud.im/assets/glass/share/" + key + ".jpg",
      "image:alt": alt,
    };
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = "https://saud.im" + path;
    for (const [field, value] of Object.entries(fields)) {
      for (const tag of document.querySelectorAll(
        'meta[property="og:' + field + '"],meta[name="twitter:' + field + '"]',
      )) {
        tag.content = value;
      }
    }
    const schema = document.querySelector("#page-schema");
    if (schema) {
      const site = { "@type": "WebSite", name: "Saud Apps", url: "https://saud.im/" };
      const parts = [...catalog.map((a) => [a.key, a.en.name]), ["updates", "App updates"]];
      const app = catalog.find((a) => a.key === key);
      const page = { name: app?.en.name, url: "https://saud.im" + path };
      const data = app ? {
        "@type": "WebPage", ...page,
        isPartOf: site,
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [site, page].map(({ name, url }, i) => ({
            "@type": "ListItem", position: i + 1, name, item: url,
          })),
        },
        about: {
          "@type": "MobileApplication", ...page, operatingSystem: "iOS",
          image: fields.image, downloadUrl: app.store,
        },
      } : {
        ...site,
        hasPart: parts.map(([slug, name]) => ({ "@type": "WebPage", name, url: site.url + slug + "/" })),
      };
      schema.textContent = JSON.stringify({ "@context": "https://schema.org", ...data, description: pageDescription });
    }
    document.getElementById("skip").href = path + "?details";
    for (const section of updates.children) section.hidden = path !== "/" + section.dataset.product + "/";
  }
  function navigate(key) {
    const path = key === "home" ? "/" : "/" + key + "/";
    if (path === location.pathname) {
      scrollTo(0, 0);
      return;
    }
    history.pushState(null, "", path + (params.has("lang") ? "?lang=" + lang : ""));
    route();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (
      !a ||
      a.target ||
      e.defaultPrevented ||
      e.button ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.shiftKey ||
      a.origin !== location.origin ||
      a.search ||
      a.hash
    )
      return;
    const key = a.pathname === "/" ? "home" : catalog.find((v) => a.pathname === "/" + v.key + "/")?.key;
    if (key) {
      e.preventDefault();
      navigate(key);
    }
  });
  document.getElementById("skipMain").onclick = () => {
    if (current >= 0) document.getElementById("title").focus();
    else document.querySelector(".node")?.focus();
  };
  document.getElementById("language").onclick = () => {
    const next = ar ? "en" : "ar";
    save("lang", next);
    const url = new URL(location.href);
    if (read("lang") !== next) url.searchParams.set("lang", next);
    else url.searchParams.delete("lang");
    location.replace(url.href);
  };
  const emblems = ["/assets/glass/mark-flat.svg", "/assets/glass/mark-glass.svg"];
  const stills = [
      "/assets/glass/figure-sshift.webp",
      "/assets/glass/figure-phonespace.webp",
      "/assets/glass/figure-filed.webp",
      "/assets/glass/figure-dufaat.webp",
      "/assets/glass/figure-dabta.webp",
      "/assets/glass/figure-latansa.webp",
    ],
    apps = catalog,
    arrow =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg>';
  const $ = (s) => document.querySelector(s),
    root = document.documentElement,
    home = $("#home"),
    net = $("#network"),
    detail = $("#detail");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
    small = matchMedia("(max-width:760px)");
  let day = initialLight,
    still = reduced.matches || read("motion") === "paused",
    current = -1,
    slide = 0;
  $(".sig").onclick = () => {
    $(".sig").classList.toggle("flip");
    $(".sig").setAttribute("aria-pressed", $(".sig").classList.contains("flip"));
  };
  const rad = Math.PI / 180,
    cos = (a) => Math.cos(a * rad),
    sin = (a) => Math.sin(a * rad),
    P = (r, a) => [r * cos(a), r * sin(a)],
    round = (n) => Math.round(n * 100) / 100;
  const pts = (ar) => ar.map((x) => x.map(round).join(",")).join(" "),
    loop = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const path = (p, c, w = 1, o = 1, ext = "") =>
    '<polyline points="' +
    pts(p) +
    '" stroke="' +
    c +
    '" opacity="' +
    o +
    '" vector-effect="non-scaling-stroke" stroke-width="' +
    w +
    '" fill="none" ' +
    ext +
    "/>";
  const poly = (p, c, o = 1) => '<polygon points="' + pts(p) + '" fill="' + c + '" opacity="' + o + '"/>';
  const hex = (r, off = 30) => Array.from({ length: 7 }, (_, i) => P(r, 60 * i + off));
  const ang = [-60, 0, 60, 120, 180, 240];
  const directDabta = /^\/dabta\/(?:index\.html)?$/.test(location.pathname);
  const nodes = apps.map((a, i) => {
    let n = document.createElement("a");
    n.href = "/" + a.key + "/";
    n.className = "node";
    n.style.setProperty("--tone", a.color);
    n.innerHTML =
      (directDabta ? '<img loading="lazy" alt="" src="' : '<img alt="" src="') +
      a.img +
      '"><strong><bdi>' +
      a.name +
      "</bdi>" +
      arrow +
      "</strong><small>" +
      a.desc +
      "</small>";
    n.onpointermove = (e) => {
      if (e.pointerType === "mouse" && hovered !== i) focusWing(i);
    };
    n.onfocus = () => focusWing(i);
    n.onpointerleave = n.onblur = () => focusWing(-1);
    home.append(n);
    return n;
  });
  function focusWing(i) {
    hovered = i;
    if (i >= 0) showcase(i, featured === i ? shot : 0);
    else if (typeof resetCycle === "function") resetCycle();
    nodes.forEach((n, j) => {
      n.classList.toggle("lit", i === j);
      $("#wing" + j)?.classList.toggle("lit", i === j);
    });
  }
  const gradient = (id, stops, att = 'x1="0%" y1="0%" x2="95%" y2="100%"') =>
    '<linearGradient id="' +
    id +
    '" ' +
    att +
    ">" +
    stops
      .map(
        ([off, col, op = 1]) =>
          '<stop offset="' + off + '%" stop-color="' + col + '" stop-opacity="' + op + '"/>',
      )
      .join("") +
    "</linearGradient>";
  function map() {
    darken();
    if (roundMode) renderDisk();
    else renderHex();
  }
  function renderDisk() {
    const mob = small.matches,
      L = day ? "#22569b" : "#a8dfff",
      M = day ? "#3369bf" : "#648dff",
      H = day ? "#ffffff" : "#ecffff",
      B = day ? "#e5eefb" : "#070d20";
    let s =
      "<defs>" +
      gradient(
        "metal",
        day
          ? [
              [0, "#ffffff"],
              [22, "#afc9f5"],
              [45, "#ebf4ff"],
              [80, "#fff"],
              [100, "#a0b5cb"],
            ]
          : [
              [0, "#496592"],
              [13, "#192953"],
              [45, "#091226"],
              [75, "#0a1020"],
              [98, "#344d72"],
            ],
      ) +
      gradient(
        "core",
        day
          ? [
              [0, "#fff"],
              [100, "#c5dafa"],
            ]
          : [
              [0, "#122955"],
              [58, "#060c1e"],
              [100, "#1c2945"],
            ],
      ) +
      gradient("ed", [
        [0, M, 0.2],
        [25, H, 0.82],
        [36, L, 0.25],
        [51, M, 0.42],
        [75, H, 0.88],
        [98, L, 0.26],
      ]) +
      "</defs>";

    const xy = (r, a) => pts([P(r, a)]),
      arc = (r, start, end) => "M" + xy(r, start) + " A" + r + " " + r + " 0 0 1 " + xy(r, end);
    const stroke = (d, c, w, o, extra = "") =>
      '<path d="' +
      d +
      '" fill="none" stroke="' +
      c +
      '" stroke-width="' +
      w +
      '" opacity="' +
      o +
      '" stroke-linecap="round" ' +
      extra +
      "/>";
    const sector = (r1, r2, k) =>
      arc(r2, -30 + k / r2, 30 - k / r2) +
      " L" +
      xy(r1, 30 - k / r1) +
      " A" +
      r1 +
      " " +
      r1 +
      " 0 0 0 " +
      xy(r1, -30 + k / r1) +
      " Z";
    const ring = (r, c, w, o) =>
      '<circle r="' + r + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" opacity="' + o + '"/>';
    s +=
      '<g pointer-events="none">' +
      ring(594, L, 0.9, 0.25) +
      ring(285, L, 1.2, 0.4) +
      ring(268, L, 0.8, 0.22) +
      loop(72, (i) =>
        path(
          [P(579, i * 5), P(i % 6 === 0 ? 598 : 585, i * 5)],
          L,
          i % 6 === 0 ? 1.1 : 0.62,
          i % 6 === 0 ? 0.58 : 0.23,
        ),
      ) +
      '</g><g class="wings">';
    for (let i = 0; i < 6; i++) {
      let a = ang[i],
        c = apps[i].color,
        R = mob ? 432 : 424;
      nodes[i].style.setProperty("--x", 50 + (R * cos(a)) / 12 + "%");
      nodes[i].style.setProperty("--y", 50 + (R * sin(a)) / 12 + "%");
      const shape = sector(298, 570, 235);
      s +=
        '<g class="rib" id="wing' +
        i +
        '"><g transform="rotate(' +
        a +
        ')"><defs><radialGradient id="glass' +
        i +
        '" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="570">' +
        [
          [0, B, 1],
          [52, L, 0.35],
          [55, B, 0.94],
          [69, B, 0.94],
          [82, B, 0.86],
          [93, c, 0.12],
          [98, c, 0.3],
          [100, H, 0.54],
        ]
          .map(
            ([t, tint, op]) =>
              '<stop offset="' + t + '%" stop-color="' + tint + '" stop-opacity="' + op + '"/>',
          )
          .join("") +
        "</radialGradient>" +
        gradient(
          "stripe" + i,
          [
            [0, c, 0.12],
            [42, c, 0.94],
            [52, H, 0.96],
            [62, c, 0.96],
            [100, c, 0.13],
          ],
          'x1="0%" y1="0%" x2="0%" y2="100%"',
        ) +
        "</defs>";
      s +=
        '<path d="' +
        shape +
        '" fill="url(#metal)"/><path d="' +
        shape +
        '" fill="url(#glass' +
        i +
        ')" stroke="url(#ed)" stroke-width="1.8"/>';
      s +=
        stroke(arc(553, -28.5, 28.5), "url(#stripe" + i + ")", 2.6, 0.83) +
        stroke(arc(308, -27.5, 27.5), L, 1.2, 0.34);
      s += stroke(
        arc(564, -29, 29),
        H,
        2,
        0.5,
        'class="pulse" stroke-dasharray="76 680" style="animation-delay:-' + i * 0.6 + 's"',
      );
      s +=
        '<g class="litline" pointer-events="none">' +
        stroke(arc(570, -29, 29), c, 4, 0.92) +
        stroke(arc(570, -23, 23), c, 13, 0.17) +
        stroke(arc(298, -26, 26), c, 3, 0.89) +
        '<circle cx="570" r="15" fill="' +
        c +
        '" opacity=".27"/><circle cx="570" r="5" fill="' +
        H +
        '"/></g></g></g>';
    }
    s += "</g>";
    net.innerHTML = s;
    $("#wing" + featured)?.classList.add("shown");
    backgroundArt();
    nodes.forEach((n, j) => {
      const r = $("#wing" + j);
      r.onpointermove = (e) => {
        if (e.pointerType === "mouse" && hovered !== j) focusWing(j);
      };
      r.onpointerleave = () => focusWing(-1);
      r.onclick = () => n.click();
    });
  }
  function renderHex() {
    const mob = small.matches,
      L = day ? "#22569b" : "#a8dfff",
      M = day ? "#3369bf" : "#648dff",
      H = day ? "#ffffff" : "#ecffff",
      B = day ? "#e5eefb" : "#070d20";
    let s =
      "<defs>" +
      gradient(
        "metal",
        day
          ? [
              [0, "#ffffff"],
              [22, "#afc9f5"],
              [45, "#ebf4ff"],
              [80, "#fff"],
              [100, "#a0b5cb"],
            ]
          : [
              [0, "#496592"],
              [13, "#192953"],
              [45, "#091226"],
              [75, "#0a1020"],
              [98, "#344d72"],
            ],
      ) +
      gradient(
        "core",
        day
          ? [
              [0, "#fff"],
              [100, "#c5dafa"],
            ]
          : [
              [0, "#122955"],
              [58, "#060c1e"],
              [100, "#1c2945"],
            ],
      ) +
      gradient("ed", [
        [0, M, 0.2],
        [25, H, 0.82],
        [36, L, 0.25],
        [51, M, 0.42],
        [75, H, 0.88],
        [98, L, 0.26],
      ]) +
      "</defs>";
    s +=
      '<g pointer-events="none">' +
      loop(12, (i) => path([P(80, i * 30), P(1900, i * 30)], L, 0.7, 0.19, 'stroke-dasharray="3 5"')) +
      loop(2, (i) => path(hex(586 + i * 36, 0), L, 0.7, 0.11 - i * 0.04)) +
      loop(72, (i) => path([P(561, i * 5), P(i % 3 === 0 ? 578 : 568, i * 5)], L, 0.9, 0.26)) +
      '</g><g class="wings">';
    for (let i = 0; i < 6; i++) {
      let a = ang[i],
        c = apps[i].color,
        R = mob ? 388 : 374;
      nodes[i].style.setProperty(
        "--x",
        50 + ((sin(a) * sin(a) > 0.1 ? (mob ? 470 : 418) : R) * cos(a)) / 12 + "%",
      );
      nodes[i].style.setProperty("--y", 50 + ((mob ? 358 : 351) * sin(a)) / 12 + "%");
      const rib = (t) => [
        [164 + 42 * t, -94 - 31 * t],
        [465 - 45 * t, -263 + 70 * t],
        [598 - 62 * t, 0],
        [465 - 45 * t, 263 - 70 * t],
        [164 + 42 * t, 94 + 31 * t],
        [164 + 42 * t, -94 - 31 * t],
      ];
      s +=
        '<g class="rib" id="wing' +
        i +
        '"><g transform="rotate(' +
        a +
        ')"><defs>' +
        gradient(
          "g" + i,
          [
            [0, M, 0.8],
            [21, L, 0.11],
            [43, c, 0.02],
            [70, c, 0.04],
            [86, c, 0.34],
            [97, L, 0.9],
            [100, H, 0.9],
          ],
          'x1="3%" y1="7%" x2="94%" y2="93%"',
        ) +
        "</defs>";
      s += poly(rib(0), "url(#metal)") + poly(rib(0), "url(#g" + i + ")", 0.74);
      s +=
        poly([rib(0)[0], rib(0)[1], rib(1)[1], rib(1)[0]], L, 0.19) +
        poly([rib(0)[3], rib(0)[4], rib(1)[4], rib(1)[3]], B, 0.5);
      s += loop(5, (j) => {
        let t = (j + 1) / 6;
        return path(rib(t), j === 1 ? c : "url(#ed)", j === 1 ? 1 : 0.8, j === 1 ? 0.48 : 0.28);
      });
      s +=
        poly(rib(1), B, 0.78) +
        poly(rib(1), "url(#g" + i + ")", 0.22) +
        path(rib(1), H, 0.9, 0.54) +
        path(rib(0), "url(#ed)", 1.5, 0.96);
      s +=
        path(
          rib(0.08),
          H,
          1.7,
          0.6,
          'class="pulse" stroke-dasharray="112 1400" style="animation-delay:-' + i * 0.62 + 's"',
        ) +
        path(
          [
            [542, -64],
            [578, 0],
            [542, 64],
          ],
          c,
          2.5,
          0.84,
        );
      s +=
        '<g class="litline" pointer-events="none">' +
        path(rib(0.07), c, 2, 0.84) +
        path(
          [
            [270, -153],
            [465, -263],
            [562, -71],
          ],
          H,
          1.35,
          0.85,
          'class="pulse" stroke-dasharray="62 1450"',
        ) +
        '<circle cx="465" cy="-263" r="4" fill="' +
        H +
        '"/><circle cx="465" cy="-263" r="14" fill="' +
        c +
        '" opacity=".28"/></g></g></g>';
    }
    s +=
      "</g><g>" +
      poly(hex(184), "url(#core)") +
      loop(3, (i) => path(hex(184 - i * 10), "url(#ed)", i === 0 ? 1.35 : 0.7, 0.58 - i * 0.14)) +
      loop(
        6,
        (i) =>
          '<circle cx="' +
          P(182, i * 60 + 30)[0] +
          '" cy="' +
          P(182, i * 60 + 30)[1] +
          '" r="3.6" fill="' +
          H +
          '"/>',
      ) +
      "</g>";
    net.innerHTML = s;
    $("#wing" + featured)?.classList.add("shown");
    backgroundArt();
    nodes.forEach((n, j) => {
      const r = $("#wing" + j);
      r.onpointermove = (e) => {
        if (e.pointerType === "mouse" && hovered !== j) focusWing(j);
      };
      r.onpointerleave = () => focusWing(-1);
      r.onclick = () => n.click();
    });
  }

  // Parametric metal bands. Each mesh has its own cross section and winding.
  let engine,
    geoID = 0,
    phase = 0,
    tickTime = 0,
    pointerX = 0,
    pointerY = 0,
    seen = true;
  const metalCanvas = $("#metalArt"),
    pi = Math.PI,
    TAU = 2 * pi;

  // Limit intermediate surfaces on high-density phones. The DOM, type and
  // screenshots stay at native resolution, including in the zoom viewer.
  const touchDisplay = matchMedia("(pointer: coarse)");
  const handheld = matchMedia("(max-width: 760px), (pointer: coarse) and (max-height: 600px)");
  // Observe only frames we already render. No extra loop, persistence or
  // device classification. A burst of slow frames reduces ambient work;
  // sustained smooth playback restores it without changing the film clock.
  function frameBudget() {
    let previous = null, late = 0, smooth = 0, limited = false;
    function sample(now) {
      if (previous === now) return;
      const gap = previous === null ? 0 : now - previous;
      previous = now;
      if (gap <= 0 || gap > 350) {
        late = smooth = 0;
      } else if (gap > 42) {
        smooth = 0;
        late = Math.min(6, late + 2);
        if (late >= 5) limited = true;
      } else {
        late = Math.max(0, late - 1);
        if (++smooth >= 40) limited = false;
      }
    }
    return { sample, get limited() { return limited; } };
  }
  const budget = frameBudget();
  // WebGL geometry for the product chapters.
  function forge(metalCanvas = $("#metalArt")) {
    let gl = metalCanvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      preserveDrawingBuffer: false,
    });
    if (!gl) return;
    const debug = gl.getExtension("WEBGL_debug_renderer_info"),
      cpu = debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
    const prog = gl.createProgram();
    function compile(type, src) {
      let s = gl.createShader(type);
      gl.shaderSource(s, "#version 300 es\n" + src);
      gl.compileShader(s);
      // Submit both shaders before waiting for the link result.
      gl.attachShader(prog, s);
      gl.deleteShader(s);
    }
    compile(
      gl.VERTEX_SHADER,
      `precision highp float;
 layout(location=0) in vec3 p;layout(location=1) in vec3 norm;layout(location=2) in vec3 uv;
 uniform vec2 tilts;uniform float tm;out vec3 n,pos,w;
 mat2 spin(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
 void rot(inout vec3 q){q.xy=spin(.036*sin(tm*.39+uv.z*2.3))*q.xy;q.yz=spin(tilts.y+.07*sin(tm*.42+uv.z))*q.yz;q.xz=spin(tilts.x+.095*cos(tm*.48+uv.z))*q.xz;}
 uniform vec4 aperture;
 uniform vec4 fold;
 uniform vec4 stage;
 uniform vec4 framing;
 uniform mediump int id;
 const float PI23=3.14159265359;
 float box23(float z,float f){return sign(z)*pow(abs(z),f);}
 vec2 outline23(float a,float f){return vec2(box23(cos(a),f),box23(sin(a),f));}
 uniform vec4 story24;
 vec3 echo24(float a,float k,float b,float d){
  float t=story24.y,q=story24.z,tick=story24.w;
  float swing=sin(PI23*q),lift=swing*swing;
  float bob=sin(tick*.56+k*1.66);
  vec2 p=vec2(cos(a),sin(a));
  vec3 g=vec3(0.);
  if(id==0){
   float r=k<.5?.844:k<1.5?.723:.616;
   float angle=(k<.5?-1.:1.)*(t*2.2+.21*q+tick*.042);
   g=vec3(p*(r+b*(k<.5?.043:.021)+.023*lift),d*.035+.022*k);
   g.xy=spin(angle)*g.xy;
   if(k>1.5){g.yz=spin(.67+.34*swing+.12*bob)*g.yz;g.xy=spin(-.62+.72*q)*g.xy;}
  }else if(id==1){
   float delta=k-q,focus=exp(-delta*delta*2.);
   vec2 edge=outline23(a,.268);
   g=vec3(edge*vec2(.49+.04*b,.51+.04*b),d*.044+(focus-.5)*.19);
   g.xz=spin(.32*delta+lift*.35)*g.xz;
   g.xy=spin(.26*(k-1.)+.135*swing+.027*bob)*g.xy;
   g.xy+=vec2(.30*(k-1.)+.06*(1.-q),.143*(1.-k)+.033*bob);
  }else if(id==2){
   float side=k-1.5;
   vec2 sheet=outline23(a,.178);
   float pass=smoothstep(k*.31,k*.31+.94,q);
   g=vec3(sheet*vec2(.49+.03*b,.538+.025*b),.026*d+(k-1.5)*.083);
   g.xy+=vec2(0.,.43);
   g.xz=spin(-.28+.14*k+.17*swing)*g.xz;
   g.xy=spin(-.235*side+.103*(pass*2.-1.)+.019*bob)*g.xy;
   g.xy+=vec2( .076*side,-.45+.106*sin(pass*PI23)+.028*(1.-k));
  }else if(id==3){
   vec2 edge=outline23(a,.396);
   float pay=smoothstep(.04+.222*k,.205+.222*k,t),pulse=sin(pay*PI23);
   g=vec3(edge*vec2(.757+b*.027,.132+b*.024),d*.029+pulse*.156);
   g.yz=spin(.7*pulse+.16*bob)*g.yz;
   g.xy+=vec2(.065*(pay*2.-1.)+.017*bob,(1.5-k)*.373);
   g.xy=spin(-.09+.095*q)*g.xy;
  }else if(id==4){
   float a1=.51-.24*t,a2=.27+.18*t;
   float share=k<.5?a1:k<1.5?a2:1.-a1-a2;
   float offset=k<.5?0.:k<1.5?a1:a1+a2;
   float angle=.54*PI23+6.2831853*offset+.04+(6.2831853*share-.08)*a/6.2831853-.87*t;
   float radius=.757+b*.101+.024*lift+.011*bob;
   g=vec3(radius*cos(angle),radius*sin(angle),d*.058+.02*k);
   g.yz=spin(.21+.14*swing)*g.yz;
  }else{
   float side=k<.5?-1.:1.;
   vec2 arc=vec2(p.x*(.365+.042*b)+side*.436,p.y*(.365+.042*b));
   if(side*p.x<0.)arc.x=-side*.04*b;
   g=vec3(arc+vec2(side*(.042+.084*lift),0.),.044*d);
   g.xz=spin(.28*side*swing+.11*bob)*g.xz;
   g.xy=spin(.705-.70*q+.035*bob)*g.xy;
  }
  return g;
 }
 vec3 emblem23(float a,float k,float b,float d,float t){
  float arrive=smoothstep(.255,.457,t),exit=smoothstep(.541,.777,t);
  float sweep=smoothstep(.305,.613,t),u=sweep*2.-1.;
  vec2 p=vec2(cos(a),sin(a));
  vec3 g=vec3(0.);
  if(id==0){
   float radius=k<.5?.805:k<1.5?.682:.591;
   float bank=(1.-arrive)*(.85+k*.22)+exit*(1.43-.36*k);
   float arc=p.x*(radius+b*(k<.5?.043:.014));
   g=vec3(arc,p.y*(radius+b*(k<.5?.043:.014)),d*.033+.044*k);
   g.yz=spin(bank*cos(1.9*k))*g.yz;
   g.xz=spin(bank*sin(1.9*k))*g.xz;
   g.xy=spin((k-1.)*sweep*1.38)*g.xy;
  }else if(id==1){
   float stack=smoothstep(.407,.624,t-.018*k);
   float fan=(1.-stack)*.8+.2;
   float w=.445+b*.032;
   vec2 co=outline23(a,.252);
   vec2 face=co*vec2(w,.473+b*.033);
   float turn=(1.-arrive)*1.2*(1.-k)+exit*.76;
   g=vec3(face,(k-1.)*.093+.035*d);
   g.xz=spin(turn)*g.xz;
   g.xy=spin((1.-k)*(-.214*fan)+.11*exit)*g.xy;
   g.xy+=vec2((k-1.)*.345*fan,.104*(1.-k)*fan);
  }else if(id==2){
   vec2 c=outline23(a,.185);
   if(k<.5){
    float tab=(1.-smoothstep(-.36,-.13,c.x))*smoothstep(.25,.97,c.y);
    g=vec3(c*vec2(.702+.032*b,.472+.032*b)+vec2(0.,-.153+.148*tab),-.18+.032*d);
   }else if(k<2.5){
    float insert=smoothstep(.404,.65,t-.022*(k-1.));
    float side=(k-1.5)*2.;
    float h=.51+.024*b;
    vec2 sheet=c*vec2(.384+.026*b,h);
    float turn=side*(.197*(1.-insert)+.035);
    sheet=spin(turn)*sheet;
    g=vec3(sheet+vec2(.161*side*(1.-insert),.262-.401*insert),.035*d+(k-2.)*.094);
   }else{
    float shut=smoothstep(.52,.68,t);
    float hinge=.71*(1.-shut)+exit*.4;
    g=vec3(c.x*(.712+b*.04),(c.y+1.)*(.408+b*.031),.044*d);
    g.yz=spin(hinge)*g.yz;g.y-=.596;g.z+=.126;
   }
  }else if(id==3){
   float arriveRow=smoothstep(.218+.029*k,.392+.027*k,t);
   float paid=smoothstep(.328+.052*k,.404+.052*k,t);
   float pulse=sin(PI23*paid);
   vec2 c=outline23(a,.305);
   g=vec3(c*vec2(.651+.022*b,.119+.019*b),.026*d+.11*pulse);
   g.yz=spin((1.-arriveRow)*1.58+exit*(k-1.5)*.62)*g.yz;
   g.x+=((1.-arriveRow)*.57+exit*.17)*(.5-mod(k,2.))*2.;
   g.y+=(1.5-k)*(.342+.084*(1.-arriveRow));
  }else if(id==4){
   float release=smoothstep(.267,.426,t),spend=smoothstep(.381,.611,t);
   float share=k<.5?mix(.3333,.51,spend):k<1.5?mix(.3333,.305,spend):mix(.3334,.185,spend);
   float prev=k<.5?0.:k<1.5?mix(.3333,.51,spend):mix(.6666,.815,spend);
   float arc=PI23*.5-2.*PI23*prev-.036-(2.*PI23*share-.072)*(1.-a/(2.*PI23))+(1.-release)*1.6;
   arc+=exit*atan(sin(PI23-(PI23*.5-2.*PI23*prev-PI23*share)),cos(PI23-(PI23*.5-2.*PI23*prev-PI23*share)));
   float r=.62+.116*b+.044*sin(PI23*spend+k*.34);
   g=vec3(r*cos(arc),r*sin(arc),.057*d+.024*k);
   g.yz=spin(.57*(1.-release)+exit*.62)*g.yz;
  }else{
   float merge=smoothstep(.32,.492,t);
   float gap=(1.-merge)*.243+.012+exit*.13;
   float side=k<.5?-1.:1.;
   float R=.287+.046*b;
   vec2 halfpill=vec2(p.x*R+side*.41,p.y*R);
   if(side*p.x<0.)halfpill.x=-side*.033*b;
   g=vec3(halfpill+vec2(gap*side,0.),.044*d);
   g.xz=spin((1.-merge)*side*.82+exit*.78)*g.xz;
   g.xy=spin(.67+(1.-merge)*.29+exit*.28)*g.xy;
  }
  return g;
 }

 out float birth;
 float roundPower(float v){return sign(v)*pow(abs(v),.48);}
 void main(){
  w=uv;pos=p;n=norm;rot(pos);rot(n);birth=1.;
  float T=fold.x;
  if(T<1.){
   float k=uv.z,N=fold.y;
   float s=uv.x/3.14159265-1.;
   float across=roundPower(cos(uv.y));
   float thick=roundPower(sin(uv.y));
   float layer=(k+.5)/N;
   float q=clamp(layer+across*.499/N,0.,1.);
   float lift=smoothstep(.025,.32,T),peel=smoothstep(.135,.46,T);
   float open=smoothstep(.176+.031*k,.76+.033*k,T);
   float settle=smoothstep(.474+.018*k,.96,T);
   float gap=sin(3.14159265*open);
   float r=mix(298.,570.,q);
   float angle=s*(.52359877-4.1/r);
   vec2 initial=r*vec2(cos(angle),sin(angle));
   if(fold.w>.5)initial=mix(vec2(164.,94.*s),vec2(598.-133.*abs(s),263.*s),q);
   vec2 first=spin(-fold.z)*initial-vec2(0.);
   float turn=-fold.z+atan(sin(PI23+fold.z),cos(PI23+fold.z))*smoothstep(.106,.382,T);
   float spread=smoothstep(.107+.012*k,.348+.011*k,T);
   float theta=s*mix(.522,PI23,spread);
   float offset=(fold.w>.5?379.:434.)/600.;
   vec3 start=vec3(first/600.-spin(-fold.z)*vec2(offset,0.),0.);
   start.xy=mat2(framing.xy,framing.zw)*start.xy;
   start.z=thick*.037*lift;
   vec3 v=emblem23(PI23+theta,k,across,thick,T);
   v.xy=spin(turn-PI23)*v.xy;
   float f=smoothstep(.086+.006*k,.338+.014*k,T);
   float flux=sin(PI23*f);
   v.z+=flux*(.23*sin(theta*1.28+k)+.12*(k-1.));
   v.xy*=stage.z;
   pos=mix(start,v,f);
   float land=smoothstep(.576+.016*k,.907+.016*k,T);
   vec3 goal=p;rot(goal);goal.xy*=stage.z;
   pos=mix(pos,goal,land);
   float arc=sin(PI23*land);
   pos.xy=spin(arc*(.21+.068*k)*((id==1||id==4)?-1.:1.))*pos.xy;
   pos.z+=arc*.185*sin(uv.x*2.+k);
   birth=smoothstep(.797,.969,T);
  }else if(fold.y>0.){pos.xy*=stage.z;}
  if(story24.x>0.){
  vec3 echo=echo24(uv.x,uv.z,roundPower(cos(uv.y)),roundPower(sin(uv.y)));
  pos=mix(pos,echo,story24.x);
  birth=1.-.95*story24.x;
 }
 float d=1.-pos.z*.126;
  gl_Position=vec4(pos.xy*aperture.xy+aperture.zw*d,-pos.z*.48,d);
 }
 `,
    );
    compile(
      gl.FRAGMENT_SHADER,
      `precision highp float;in vec3 n,pos,w;
 in float birth;uniform vec4 fold;uniform vec3 base,tint;uniform float tm,day;uniform int id;
 out vec4 outc;
 float shine(float v,float center,float sharp){return exp(-abs(v-center)*sharp);}
 uniform vec4 story24;
 void main(){
 vec3 face=normalize(cross(dFdx(pos),dFdy(pos))+vec3(1e-16));
 vec3 smoothN=normalize(n);
 if(dot(face,smoothN)<0.)face=-face;
 vec3 N=normalize(mix(face,smoothN,birth)),v=normalize(vec3(0.,0.,6.)-pos);if(dot(N,v)<0.)N=-N;
 vec3 r=reflect(-v,N);
 float fr=pow(1.-max(0.,dot(N,v)),3.);
 float b=r.y*.74+r.x*.43+r.z*.21+.09*sin(tm*.58+w.z*.6)+.18*sin(w.x*3.+w.z);
 float a=sin(w.x*4.-tm*.42+w.z);
 vec3 hue=mix(base,tint,.5+.44*sin(w.x*2.+w.z*1.9));
 vec3 dark=mix(vec3(.01,.019,.05),hue,.115+day*.19);
 vec3 c=mix(dark,hue,.18+.37*smoothstep(-.22,.77,b)+.09*a);
 c+=hue*(.38*shine(b,-.31,8.)+.45*shine(b,.38,11.)+.26*shine(b,.96,11.));
 c=mix(c,hue*.23+.75,.52*shine(b,.69,7.)+.54*shine(b,-.28,42.));
 c+=vec3(.93,.99,1.)*(shine(b,.52,95.)+.84*shine(b,-.38,85.)+.77*shine(b,-.7,42.));
 c+=fr*(hue*.46+.39);
 c+=.06*day;
 float stripe=abs(sin(w.y));c+=.32*shine(stripe,.69,54.)*hue;
 c*=.84+.16*smoothstep(-.45,.9,pos.z);
 if(fold.x>.52&&id==0&&w.z<.5&&stripe>.74&&abs(cos(w.y))>.26){float u=fract(w.x*15.2789);if(u<.12)c+=vec3(.69,.81,.96);}
 float reveal=smoothstep(.02,.26,fold.x);
 vec3 surface=mix(mix(vec3(.024,.043,.095),vec3(.86,.905,.97),day),hue,.115+.27*abs(cos(w.y)));
 c=mix(surface,c,reveal);
 float beat=smoothstep(.26,.38,fold.x)*(1.-smoothstep(.59,.72,fold.x));
 if(id==4){
  float part=w.z<.5?1.:w.z<1.5?.55:.19;
  c=mix(c,mix(c*vec3(.69,.72,.84),c+vec3(.13,.025,0.),part),beat);
  if(w.z>1.5)c=mix(c,c.bgr*.31+vec3(.84,.58,.32),beat*.62);
 }
 if(id==3)c+=beat*smoothstep(.328+.052*w.z,.404+.052*w.z,fold.x)*vec3(.044,.235,.179);
 if(id==5&&w.z>0.5)c=mix(c,vec3(.81,.85,.89)*(.49+dot(c,vec3(.47)))+vec3(.25,.12,.04),.85*beat);
 if(id==1||id==2)c+=beat*.11*w.z*tint;
 float scan=abs(fract(w.x/6.2831853-1.29*fold.x+.092*w.z+.5)-.5);
 c+=beat*exp(-scan*63.)*(.33+tint);
 float tracer=shine(w.x/6.2831853,1.42*fold.x-.19*w.z-.09,34.);
 c+=tracer*(.57+hue)*sin(fold.x*3.14159265);
 if(story24.x>.0){
  float q=story24.z,t=story24.y;
  float u=w.x/6.2831853;
  float hi=.25+.65*exp(-2.1*pow(abs(w.z-q),2.));
  vec3 ink=c;
  if(id==0){
   float degree=abs(fract(u*60.+.5)-.5);
   if(w.z<.5&&degree<.075&&cos(w.y)<.55)ink+=vec3(.56,.72,.85);
  }else if(id==1||id==2){
   ink*=.47+.58*hi;
   ink+=tint*.14*hi;
   if(id==2&&u>.108&&u<.222)ink+=tint*.29;
  }else if(id==3){
   float pay=smoothstep(.04+.222*w.z,.205+.222*w.z,t);
   ink=mix(ink*.48,ink+vec3(.05,.27,.22),pay);
  }else if(id==4){
   if(w.z>1.5)ink=mix(ink,vec3(.94,.61,.32)*(.31+ink.r),.84);
   else if(w.z>.5)ink=ink*vec3(.78,.55,.76);
  }else if(id==5&&w.z>.5)ink=vec3(.98,.89,.79)*(.34+dot(ink,vec3(.49)));
  float run=abs(fract(u+story24.w*.046+.21*w.z-.64*t+.5)-.5);
  ink+=(.35+tint)*.84*exp(-run*80.);
  c=mix(c,ink,story24.x);
 }
 outc=vec4(c,1.);
 }`,
    );
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const uniforms = new Map();
    const loc = (name) => {
      if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(prog, name));
      return uniforms.get(name);
    };
    const buf = gl.createBuffer(),
      eb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb);
    for (let i = 0; i < 3; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, 12 * i);
    }
    gl.enable(gl.DEPTH_TEST);
    let size = 0,
      caps = 0,
      count = 0,
      lastMesh = -1;
    const signed = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p);
    const meshes = [];
    function useMesh(id) {
      const m = meshes[id];
      size = m.size;
      caps = m.caps;
      count = m.count;
      gl.bufferData(gl.ARRAY_BUFFER, m.data, gl.STATIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.indices, gl.STATIC_DRAW);
      lastMesh = id;
    }
    function geometry(id) {
      if (id === lastMesh) return;
      if (meshes[id]) {
        useMesh(id);
        return;
      }
      let data = [],
        index = [],
        ends = [];
      count = 0;
      function band(k, rx, ry, h, d, angle, bend, expo, swirl, petal = 0, shift = 0) {
        const start = data.length / 9,
          U = cpu ? 132 : 224,
          V = cpu ? 16 : 28;
        count++;
        for (const first of [start, start + U * (V + 1)])
          for (let t = 1; t < V - 1; t++) ends.push(first, first + t, first + t + 1);
        const f = (u, v) => {
          let c = Math.cos(u),
            s = Math.sin(u),
            cx = signed(c, expo),
            cy = signed(s, expo),
            r = 1 + petal * Math.cos(6 * u + k * 0.6),
            xx = h * signed(Math.cos(v), 0.48),
            zz = d * signed(Math.sin(v), 0.48),
            turn = swirl * Math.sin(3 * u + k * 0.8) + 0.13 * Math.sin(u + k),
            t = xx * Math.cos(turn) - zz * Math.sin(turn),
            z = xx * Math.sin(turn) + zz * Math.cos(turn) + bend * Math.sin(2 * u + 0.7 * k) + 0.04 * k;
          let x = (rx * r + t) * cx + shift,
            y = (ry * r + t) * cy;
          return [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle), z];
        };
        for (let j = 0; j <= U; j++)
          for (let m = 0; m <= V; m++) {
            let u = (j * TAU) / U,
              v = (m * TAU) / V,
              p = f(u, v),
              a = f(u + 0.0001, v),
              b = f(u - 0.0001, v),
              q = f(u, v + 0.0001),
              l = f(u, v - 0.0001),
              [x, y, z] = a.map((n, i) => n - b[i]),
              [X, Y, Z] = q.map((n, i) => n - l[i]),
              N = [y * Z - z * Y, z * X - x * Z, x * Y - y * X],
              len = Math.hypot(...N) || 1;
            data.push(...p, ...N.map((v) => v / len), u, v, k);
            if (j < U && m < V) {
              let g = start + j * (V + 1) + m;
              index.push(g, g + V + 1, g + 1, g + 1, g + V + 1, g + V + 2);
            }
          }
      }
      if (id === 0) {
        band(0, 0.824, 0.824, 0.083, 0.04, -0.2, 0.13, 1, 0.18);
        band(1, 0.647, 0.647, 0.041, 0.045, 0.32, 0.17, 1, 0.42);
        band(2, 0.737, 0.438, 0.032, 0.027, -0.77, 0.27, 1, 0.12);
      }
      if (id === 1) {
        for (let i = 0; i < 3; i++)
          band(
            i,
            0.64 - i * 0.052,
            0.56 + i * 0.038,
            0.076,
            0.055,
            0.34 + i * 0.42,
            0.2,
            0.43,
            0.45,
            0,
            (i - 1) * 0.18,
          );
      }
      if (id === 2) {
        for (let i = 0; i < 4; i++)
          band(i, 0.5, 0.63, 0.061, 0.036, (i - 1.5) * 0.28 - 0.18, 0.1, 0.235, 0.19, 0, (i - 1.5) * 0.095);
      }
      if (id === 3) {
        for (let i = 0; i < 4; i++) band(i, 0.795 - 0.052 * i, 0.368, 0.046, 0.066, 0.2, 0.115, 1, 0.19, 0, 0);
      }
      if (id === 4) {
        band(0, 0.73, 0.72, 0.1, 0.087, 0.69, 0.18, 0.61, 0.9);
        band(1, 0.64, 0.58, 0.074, 0.063, -0.3, -0.22, 0.66, 0.83);
        band(2, 0.83, 0.455, 0.032, 0.037, 0.72, 0.32, 1, 0.42);
      }
      if (id === 5) {
        band(0, 0.712, 0.71, 0.086, 0.063, 0.18, 0.29, 1, 0.94, 0.18);
        band(1, 0.63, 0.642, 0.052, 0.061, -0.48, 0.24, 1, 1.17, 0.21);
      }
      if (id === 3) {
        for (let n = 0; n < data.length; n += 9) {
          let dy = (1.5 - data[n + 8]) * 0.247;
          data[n + 1] += dy;
          data[n] -= dy * 0.22;
        }
      }
      meshes[id] = {
        data: new Float32Array(data),
        indices: new Uint32Array(index.concat(ends)),
        size: index.length,
        caps: ends.length,
        count,
      };
      useMesh(id);
    }
    const rgb = (s) => s.match(/[a-f0-9]{2}/gi).map((x) => parseInt(x, 16) / 255);
    function draw(scene, values = null) {
      // The full-screen transition already has its viewport dimensions. Reading
      // clientWidth here would force layout after every camera update.
      const side = scene ? 0 : Math.round(
        Math.min(
          cpu ? 570 : handheld.matches ? 900 : 1320,
          Math.max(480, metalCanvas.clientWidth * (window.devicePixelRatio || 1) * 1.3),
        ),
      );
      const scale = scene
        ? Math.min(
            handheld.matches ? 1.4 : 1.65,
            (cpu ? 760 : 1620) / Math.max(scene.W, scene.H),
            devicePixelRatio * 1.16,
          )
        : 1;
      const width = scene ? Math.round(scene.W * scale) : side,
        height = scene ? Math.round(scene.H * scale) : side;
      if (metalCanvas.width !== width || metalCanvas.height !== height) {
        metalCanvas.width = width;
        metalCanvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      if (scene) {
        const { t, W, H, x, y, sw, sh, diam, disk, angle } = scene;
        gl.uniform4f(loc("fold"), t, count, angle, disk ? 0 : 1);
        gl.uniform4f(loc("stage"), sw / H, sh / H, diam / H, 0);
        const basis = scene.basis || [sw, 0, 0, sh];
        gl.uniform4f(loc("framing"), ...basis.map((v) => v / H));
        gl.uniform4f(loc("aperture"), H / W, 1, (2 * x) / W - 1, 1 - (2 * y) / H);
      } else {
        gl.uniform4f(loc("fold"), 1, 0, 0, 0);
        gl.uniform4f(loc("aperture"), 1, 1, 0, 0);
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform3fv(loc("base"), rgb(pal[geoID][0]));
      gl.uniform3fv(loc("tint"), rgb(pal[geoID][1]));
      gl.uniform4f(
        loc("story24"),
        ...(values ||
          (!scene && !opening && current >= 0 && !still
            ? [0.58 * trail.enter, trail.enter * 0.32, trail.enter * 0.64, phase]
            : [0, 0, 0, 0])),
      );
      gl.uniform1i(loc("id"), lastMesh);
      gl.uniform1f(loc("tm"), values ? values[3] : phase);
      gl.uniform1f(loc("day"), +day);
      gl.uniform2f(loc("tilts"), pointerX * 0.21, pointerY * 0.23);
      gl.drawElements(gl.TRIANGLES, size + (scene && scene.t < 0.89 ? caps : 0), gl.UNSIGNED_INT, 0);
    }
    return { geometry, draw };
  }
  const pal = [
    ["#2876fe", "#65dfff"],
    ["#e18b16", "#ffdf8c"],
    ["#4270fd", "#92c9ff"],
    ["#079582", "#83fadc"],
    ["#b02751", "#ffb16c"],
    ["#e76417", "#ffc471"],
  ];
  let pendingHero = 0;
  function art(i, inTransit = false) {
    cancelAnimationFrame(pendingHero);
    pendingHero = 0;
    try {
      geoID = i;
      engine = engine || forge();
      if (!engine) throw Error("static");
      engine.geometry(i);
      metalCanvas.hidden = false;
      if (!inTransit) engine.draw();
      wakeModel();
      $("#statuette").hidden = true;
    } catch {
      engine = null;
      metalCanvas.hidden = true;
      $("#statuette").src = stills[i] || apps[i].img;
      $("#statuette").hidden = false;
    }
  }
  // Only animate the model when the product hero is actually visible.
  // Intersection, transition, dialog and preference changes wake it again.
  let driftFrame = 0;
  function wakeModel() {
    if (directDabta && current === initialApp && seen && !engine && !pendingHero &&
        !metalCanvas.hidden && !opening && !document.hidden) scheduleHero(current);
    if (
      !driftFrame &&
      engine &&
      current >= 0 &&
      seen &&
      !still &&
      !opening &&
      !document.hidden &&
      !zoom.open &&
      !$("#lens19").open
    ) {
      driftFrame = requestAnimationFrame(drift);
    }
  }
  function drift(now) {
    driftFrame = 0;
    budget.sample(now);
    if (
      engine &&
      !opening &&
      current >= 0 &&
      !still &&
      !document.hidden &&
      seen &&
      !zoom.open &&
      now - tickTime > (budget.limited ? 50 : 35)
    ) {
      phase += Math.min(0.07, (now - tickTime) / 1000);
      tickTime = now;
      engine.draw();
    }
    wakeModel();
  }
  document.addEventListener("visibilitychange", wakeModel);
  new MutationObserver(wakeModel).observe(root, { attributes: true, attributeFilter: ["class"] });
  // Starting WebGL can stall the main thread even on an idle callback.
  // Wait for the automatic welcome to finish, then prepare the program
  // and the selected mesh in separate idle slots. Never draw a hidden hero.
  function warmHome() {
    if (current >= 0 || still || document.hidden) return;
    const idle = window.requestIdleCallback
      ? (job) => window.requestIdleCallback(job)
      : (job) => setTimeout(job, 120);
    const available = () => current < 0 && !still && !opening && !document.hidden &&
      !intro16.active && !zoom.open && !$("#lens19").open;
    idle(() => {
      if (!available() || engine) return;
      try {
        engine = forge();
      } catch {
        // A real entry can retry or use its static figure.
        return;
      }
      if (!engine) return;
      idle(() => {
        if (!available() || !engine) return;
        try {
          engine.geometry(featured);
        } catch {
          engine = null;
        }
      });
    });
  }
  // Let the direct Dabta heading and phone paint before creating WebGL.
  // Returning or replaying immediately must still have a complete model.
  function scheduleHero(i) {
    pendingHero = requestAnimationFrame(() => {
      pendingHero = requestAnimationFrame(() => {
        pendingHero = 0;
        if (current === i && !opening && seen && !document.hidden) art(i);
      });
    });
  }
  $("#hero").addEventListener("pointermove", (e) => {
    if (!opening && e.pointerType === "mouse") {
      pointerX = e.clientX / innerWidth - 0.5;
      pointerY = e.clientY / innerHeight - 0.5;
    }
  });
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    wakeModel();
  }).observe($("#hero"));
  const zoom = $("#zoom");
  for (const dialog of [zoom, $("#lens19")]) dialog.addEventListener("close", wakeModel);
  let showShot = 0,
    opening = false,
    ending,
    marketing = 0;

  // Public screenshots, or a labeled example for Dabta.
  function screenOf(a, j, priority = "auto") {
    if (a.screens[j])
      return '<img draggable="false" fetchpriority="' + priority + '" src="' + a.screens[j] + '" alt="' + a.name + " — " + a.labels[j] + '">';
    const info = [
      [
        ar ? "باقي لك" : "Remaining",
        "3,777",
        ar ? "٢٠٪ من دخلك" : "20% of income",
        ar ? "المرحل من الشهر الماضي" : "Carried over",
        ar ? "640 د.إ" : "640 AED",
        ar ? "المتاح الآن" : "Available",
        ar ? "4,417 د.إ" : "4,417 AED",
      ],
      [
        ar ? "الفواتير" : "Bills",
        "1,202",
        ar ? "٣ من ٤ مؤكدة" : "3 of 4 confirmed",
        ar ? "فواتير مؤكدة" : "Confirmed",
        ar ? "٣ فواتير" : "3 bills",
        ar ? "تحتاج إلى مبلغ" : "Amount due",
        ar ? "فاتورة واحدة" : "1 bill",
      ],
      [
        ar ? "المتاح الآن" : "Available",
        "4,417",
        ar ? "١٢ يومًا على الراتب" : "12 days to payday",
        ar ? "من الشهر الماضي" : "Last month",
        ar ? "640 د.إ" : "640 AED",
        ar ? "تقدر تصرف في اليوم" : "Per day",
        ar ? "368 د.إ" : "368 AED",
      ],
    ][j];
    return (
      (ar
        ? '<div class="budget"><div class="status">9:41</div><b>أبريل</b>٢٨ مارس – ٢٧ أبريل<section>'
        : '<div class="budget"><div class="status">9:41</div><b>April</b>Mar 28 – Apr 27<section>') +
      info[0] +
      "<b><bdi>" +
      info[1] +
      (ar ? "</bdi> د.إ</b><i></i>" : "</bdi> AED</b><i></i>") +
      info[2] +
      "</section><p>" +
      info[3] +
      "<b>" +
      info[4] +
      "</b></p><p>" +
      info[5] +
      "<b>" +
      info[6] +
      (ar
        ? "</b></p><small>رسم توضيحي · أرقام مثال</small></div>"
        : "</b></p><small>Illustration · Sample data</small></div>")
    );
  }
  const vessel = $("#voyage"),
    stage = $("#feature"),
    screen2 = $("#second");
  let trail = { enter: 0, position: 0, exit: 0 },
    scenes = [],
    slips = [],
    pendingStory = null,
    picks = [],
    bands = [...document.querySelectorAll("#orbit>div")],
    scrollFrame = 0;
  function atStage() {
    const rect = vessel.getBoundingClientRect(),
      h = stage.offsetHeight,
      d = Math.max(1, rect.height - h);
    return { top: rect.top + scrollY, h, d };
  }
  function jumpTo(y) {
    window.scrollTo({ top: Math.max(0, y), behavior: still ? "instant" : "smooth" });
  }
  function display(j) {
    if (current < 0 || opening) return;
    const { top, d } = atStage();
    jumpTo(top + [0, 0.5, 1][j] * d);
  }
  // The three live screens keep their original links. Store artwork has
  // its own sequence so the full posters never sit inside a second phone.
  function setPosters(app) {
    $("#posters")?.remove();
    detail.classList.toggle("filed", app.key === "filed");
    if (!app.posters) return;
    const section = document.createElement("section");
    section.id = "posters";
    section.setAttribute("aria-labelledby", "posterTitle");
    section.innerHTML = '<h2 id="posterTitle">' + (ar ? "جولة في Filed" : "A tour of Filed") + '</h2><div></div>';
    app.posters.forEach(([file, arabic, english], i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-label", (ar ? "تكبير · " + arabic : "Enlarge · " + english));
      button.innerHTML = '<img alt="" width="480" height="1043" loading="lazy" decoding="async" src="/filed/assets/showcase/' +
        lang + "/" + file + '-sm.webp">';
      button.onclick = () => magnify(i, true);
      section.lastElementChild.append(button);
    });
    vessel.after(section);
  }
  function setStory(a) {
    setPosters(a);
    slide = 0;
    trail = { enter: 0, position: 0, exit: 0 };
    $("#chapter").textContent = (ar ? "داخل " : "Inside ") + a.name;
    $("#copies").innerHTML = a.views
      .map(([label, head, body]) => "<article><h2>" + head + "</h2><p>" + body + "</p></article>")
      .join("");
    $("#chapters").innerHTML = a.views
      .map(
        ([label, head, body], j) =>
          '<button aria-label="' + label + '"><i>0' + (j + 1) + "</i><b>" + label + "</b></button>",
      )
      .join("");
    // Keep all three transforms in place, but wait for the approach to the
    // story before requesting offscreen shots or building Dabta's examples.
    pendingStory = a;
    $("#second .glass").innerHTML = a.views
      .map((v, j) => {
        const ready = j === marketing;
        return '<div class="pane">' + (ready ? screenOf(a, j) : "") + "</div>";
      })
      .join("");
    scenes = [...document.querySelectorAll("#copies article")];
    slips = [...document.querySelectorAll("#second .pane")];
    picks = [...document.querySelectorAll("#chapters button")];
    picks.forEach((el, k) => (el.onclick = () => display(k)));
    $("#endingLogo").src = a.img;
    $("#endingTitle").textContent = a.name;
    $("#getApp").href = a.campaignUrl;
    $("#getApp").innerHTML = $("#download").innerHTML;
    $("#contact").href = ["dabta", "latansa"].includes(a.key) ? "/" + a.key + "/?details#support" : "/support/";
    paintStory(0, 0, 0);
  }
  function paintStory(p, enter, end) {
    window.depth24?.refresh();
    const progress = soft(0.08, 0.42, p) + soft(0.58, 0.92, p),
      active = Math.round(progress);
    const x = still ? active : progress,
      en = still ? 1 : enter,
      ex = still ? 0 : end;
    trail = { enter: enter, position: p, exit: still ? 0 : end };
    const pulse = Math.sin(Math.PI * x) ** 2;
    const prevSlide = slide,
      swap = prevSlide !== active,
      forward = active > prevSlide;
    const sway = Math.sin(Math.PI * 2 * x);
    if (slide !== active || $("#count").dataset.index !== String(active)) {
      slide = active;
      $("#count").dataset.index = active;
      $("#count").textContent = "0" + (slide + 1) + " / 03";
      screen2.setAttribute("aria-label", (ar ? "تكبير صورة " : "Enlarge ") + apps[current].labels[active]);
      $("#scrollnote span").textContent =
        active === 2
          ? ar
            ? "تابع للخصوصية والدعم"
            : "Continue to privacy and support"
          : ar
            ? "مرّر لاستكشاف المزايا"
            : "Scroll to explore";
    }
    scenes.forEach((el, j) => {
      el.style.opacity = j === active ? 1 : 0;
      el.setAttribute("aria-hidden", j !== active);
      const slab = slips[j];
      slab.style.visibility = j === active ? "visible" : "hidden";
      slab.style.zIndex = j === active ? 2 : 0;
      slab.setAttribute("aria-hidden", j !== active);
      if (swap || still) {
        for (const a of [...slab.getAnimations(), ...el.getAnimations()]) a.cancel();
      }
      if (swap && !still) {
        const ease = { duration: 560, easing: "cubic-bezier(.23,.71,.22,1)" };
        if (j === prevSlide)
          slab.animate(
            [
              { visibility: "visible", transform: "scale(1)" },
              { visibility: "visible", transform: "scale(1.055) translateY(" + (forward ? -4 : 4) + "%)" },
            ],
            ease,
          );
        if (j === active) {
          el.animate(
            [
              { opacity: 0, transform: "translateY(" + (forward ? 18 : -18) + "px)" },
              { opacity: 1, transform: "none" },
            ],
            { ...ease, duration: 420 },
          );
          slab.animate(
            [
              {
                clipPath: forward
                  ? "polygon(0 104%,100% 121%,100% 123%,0 123%)"
                  : "polygon(0 -22%,100% -22%,100% -19%,0 -2%)",
                transform: "translateY(" + (forward ? 5 : -5) + "%) scale(1.09)",
              },
              {
                clipPath: forward
                  ? "polygon(0 -22%,100% -1%,100% 123%,0 123%)"
                  : "polygon(0 -22%,100% -22%,100% 104%,0 129%)",
                transform: "translateY(0) scale(1)",
              },
            ],
            ease,
          );
        }
      }
      const pill = picks[j];
      pill.setAttribute("aria-current", active === j ? "true" : "false");
      pill.style.setProperty("--lit", still ? (j <= active ? 1 : 0) : clamp(3.1 * p + 0.2 - j));
    });
    const tilt = still ? 0 : -8 + 8 * x + sway * 13 + 17 * (1 - en) - ex * 9;
    screen2.style.transform =
      "translate3d(" +
      (still ? 0 : sway * 2.5) +
      "%," +
      (still ? 0 : (1 - en) * 9 + ex * 7 - pulse * 1.7) +
      "%,0) rotateY(" +
      tilt +
      "deg) rotateZ(" +
      (still ? 0 : 2.3 * (x - 1) + sway * 1.4) +
      "deg) scale(" +
      (1 - 0.06 * pulse - 0.085 * (1 - en) - 0.08 * ex) +
      ")";
    if (swap || still)
      $("#sheen")
        .getAnimations()
        .forEach((a) => a.cancel());
    if (swap && !still)
      $("#sheen").animate(
        [
          { backgroundPosition: forward ? "95% center" : "5% center", opacity: 0 },
          { opacity: 0.8, offset: 0.43 },
          { backgroundPosition: forward ? "5% center" : "95% center", opacity: 0 },
        ],
        { duration: 660, easing: "ease-out" },
      );
    bands.forEach((b, j) => {
      b.style.transform =
        "perspective(950px) rotateZ(" +
        ([-31, 25, -46][j] + (still ? 0 : (p - 0.5) * (j === 1 ? -61 : 63) + (1 - en) * 49)) +
        "deg) rotateX(" +
        (46 + j * 11 + 7 * pulse) +
        "deg) rotateZ(" +
        (j * 119 + p * (still ? 0 : 175)) +
        "deg)";
    });
    $("#story").style.opacity = 0.26 + 0.74 * en;
    $("#story").style.transform = "translateY(" + (1 - en) * 30 + "px)";
    chamber.refresh();
  }
  function followStory() {
    scrollFrame = 0;
    if (current < 0 || opening || detail.hidden) return;
    const { top, h, d } = atStage(),
      y = scrollY - top;
    if (pendingStory && y > -h && (scrollY > 0 || y > -0.84 * h)) {
      const app = pendingStory;
      pendingStory = null;
      const visible = Math.round(clamp(y / d) * 2);
      slips.forEach((pane, j) => {
        if (!pane.firstElementChild) pane.innerHTML = screenOf(app, j, j === visible ? "high" : "auto");
      });
    }
    paintStory(clamp(y / d), soft(-0.84, 0, y / h), soft(0, 0.74, (y - d) / h));
  }
  function queueStory() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(followStory);
  }
  addEventListener("scroll", queueStory, { passive: true });
  addEventListener("resize", queueStory, { passive: true });
  $("#skipInfo").onclick = () => jumpTo($("#learn").getBoundingClientRect().top + scrollY);
  $("#toTop").onclick = () => jumpTo(0);
  const depth24 = (() => {
    const slot = $("#orbit"),
      glass = document.createElement("canvas"),
      shine = document.createElement("canvas");
    const ctx = shine.getContext("2d");
    for (const el of [glass, shine]) {
      el.setAttribute("aria-hidden", "true");
      slot.append(el);
    }
    let motor = null,
      failed = false,
      clock = 0,
      last = 0,
      live = false,
      frame = 0,
      dirty = true,
      id = -1;
    function accents(i, p, q, time) {
      const size = glass.width;
      if (!size || !ctx) return;
      if (shine.width !== size) shine.width = shine.height = size;
      const a = ctx,
        light = day ? pal[i][0] : pal[i][1],
        white = day ? "#152849" : "#ecfbff";
      a.setTransform(size / 2000, 0, 0, size / 2000, size / 2, size / 2);
      a.clearRect(-1000, -1000, 2000, 2000);
      a.lineCap = "round";
      a.lineJoin = "round";
      function line(pts, w, c, alpha = 1) {
        a.beginPath();
        pts.forEach(([x, y], k) => (k ? a.lineTo(x, y) : a.moveTo(x, y)));
        a.lineWidth = w;
        a.strokeStyle = c;
        a.globalAlpha = alpha;
        a.stroke();
      }
      function spot(x, y, r, c, amp) {
        const grad = a.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, white);
        grad.addColorStop(0.07, c);
        grad.addColorStop(0.53, c + "3d");
        grad.addColorStop(1, c + "00");
        a.globalAlpha = amp;
        a.fillStyle = grad;
        a.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
      if (i === 0) {
        let phase = p * 1.38 + time * 0.032;
        for (let j = 0; j < 60; j++) {
          const t = (j * pi) / 30 + phase,
            s = Math.sin(t),
            c = Math.cos(t),
            r = j % 5 === 0 ? 604 : 642;
          line(
            [
              [s * r, c * r],
              [s * 669, c * 669],
            ],
            j % 5 === 0 ? 10 : 4,
            j % 5 === 0 ? white : light,
            0.74,
          );
        }
        for (const [angle, r] of [
          [-0.92 + p * 5.4 + time * 0.061, 777],
          [1.11 + p * 1.89, 588],
        ]) {
          const x = Math.sin(angle),
            y = -Math.cos(angle);
          line(
            [
              [0, 0],
              [x * r, y * r],
            ],
            10,
            light,
            0.82,
          );
          spot(x * r, y * r, 90, light, 1);
        }
      } else if (i === 1) {
        const h = 430 * Math.sin((p - 0.5) * pi + time * 0.19);
        for (const s of [-1, 1]) {
          const d = s * 0.26 + 0.135 * Math.sin(pi * q) + 0.027 * Math.sin(time * 0.56 + (s + 1) * 1.66);
          a.save();
          a.translate((0.3 * s + 0.06 * (1 - q)) * 1000, 143 * s - 33 * Math.sin(time * 0.56 + (s + 1) * 1.66));
          a.rotate(-d);
          line(
            [
              [s * 105, h],
              [s * 415, h],
            ],
            5,
            light,
            0.75,
          );
          spot(s * 360, h, 90, light, 0.91);
          a.restore();
        }
      } else if (i === 2) {
        for (const s of [-1, 1]) {
          const k = s > 0 ? 3 : 0,
            pass = soft(k * 0.31, k * 0.31 + 0.94, q),
            rotation = -0.235 * (k - 1.5) + 0.103 * (pass * 2 - 1) + 0.019 * Math.sin(time * 0.56 + k * 1.66);
          a.save();
          a.translate(76 * (k - 1.5), 450 - 106 * Math.sin(pass * pi) - 28 * (1 - k));
          a.rotate(-rotation);
          a.translate(0, -430);
          for (let j = 0; j < 4; j++)
            line(
              [
                [s * 138, -373 + j * 74],
                [s * (j === 0 ? 292 : 360), -373 + j * 74],
              ],
              j === 0 ? 13 : 7,
              j === 0 ? white : light,
              0.7,
            );
          a.restore();
        }
      } else if (i === 3) {
        a.save();
        a.rotate(0.09 - 0.095 * q);
        for (let j = 0; j < 4; j++) {
          const paid = soft(0.04 + 0.222 * j, 0.205 + 0.222 * j, p),
            flow = Math.sin(paid * pi);
          const x = 65 * (paid * 2 - 1) + 17 * Math.sin(time * 0.56 + j * 1.66),
            y = (j - 1.5) * 373;
          a.beginPath();
          a.arc(x - 604, y, 54, 0, TAU);
          a.strokeStyle = light;
          a.lineWidth = 7;
          a.globalAlpha = 0.43 + paid * 0.52;
          a.stroke();
          if (paid)
            line(
              [
                [x - 631, y],
                [x - 612, y + 18],
                [x - 578, y - 19],
              ],
              12,
              white,
              paid,
            );
          line(
            [
              [x + 396, y],
              [x + 639, y],
            ],
            11,
            light,
            0.21,
          );
          if (paid)
            line(
              [
                [x + 396, y],
                [x + 396 + 243 * paid, y],
              ],
              11,
              light,
              paid,
            );
          spot(x + 396 + 243 * paid, y, 99, light, flow + 0.22);
        }
        a.restore();
      } else if (i === 4) {
        const turn = 0.54 * pi - 0.87 * p;
        for (let j = 0; j < 48; j++) {
          const t = turn + (j * pi) / 24,
            c = Math.cos(t),
            s = -Math.sin(t),
            r = j % 4 ? 566 : 544;
          line(
            [
              [c * r, s * r],
              [c * 586, s * 586],
            ],
            6,
            light,
            j % 4 ? 0.43 : 0.96,
          );
        }
        for (const offset of [0, 0.51 - 0.24 * p, 0.78 - 0.06 * p]) {
          let t = turn + TAU * offset;
          spot(593 * Math.cos(t), -593 * Math.sin(t), 90, light, 0.95);
        }
      } else {
        const r = (time * 0.34 + p * 1.8) % 1;
        a.save();
        a.rotate(-0.705 + 0.7 * q);
        for (const s of [-1, 1]) {
          const x = 580 * s;
          line(
            [
              [348 * s, 0],
              [480 * s, 0],
              [540 * s, -63],
              [580 * s, 80],
              [633 * s, 0],
              [703 * s, 0],
            ],
            9,
            white,
            0.8,
          );
          spot(x, 0, 132, light, 0.2 + 0.75 * Math.sin(pi * r) ** 8);
        }
        a.restore();
        a.beginPath();
        a.arc(0, 0, 575 + r * 408, 0, TAU);
        a.strokeStyle = light;
        a.globalAlpha = 0.43 * Math.sin(pi * r);
        a.lineWidth = 4;
        a.stroke();
      }
      a.globalAlpha = 1;
    }
    function render(time = clock) {
      if (current < 0 || failed || !live || opening || detail.hidden || document.hidden) return;
      if (!motor) {
        try {
          motor = forge(glass);
        } catch {}
        if (!motor) {
          failed = true;
          return;
        }
      }
      if (id !== current) {
        id = current;
        motor.geometry(id);
        slot.classList.add("metal24");
      }
      const { position, enter, exit } = trail;
      const p = still ? slide * 0.5 : position;
      const q = soft(0.08, 0.42, p) + soft(0.58, 0.92, p),
        mix = still ? 1 : soft(0.02, 0.95, enter);
      const value = still ? 0 : time;
      motor.draw(null, [mix, p, q, value]);
      accents(current, p, q, value);
      shine.style.opacity = mix;
      slot.style.opacity = 0.945 - 0.43 * exit;
      slot.style.transform = "scale(" + (1 - 0.11 * exit - 0.13 * (1 - mix)) + ")";
      dirty = false;
    }
    function tick(now) {
      frame = 0;
      if (!live || document.hidden || current < 0 || opening || zoom.open || detail.hidden) return;
      // The observer margin may already include the next scene above the fold.
      // A scroll calls refresh() before the orbit starts to enter.
      if (!scrollY && !trail.enter) return;
      budget.sample(now);
      if (dirty || (!still && now - last >= (budget.limited ? 54 : 36))) {
        clock += Math.min(0.083, (now - last) * 0.001);
        last = now;
        render();
      }
      if (!still && !failed) frame = requestAnimationFrame(tick);
    }
    function refresh() {
      dirty = true;
      if (live && !frame) frame = requestAnimationFrame(tick);
    }
    new IntersectionObserver(
      (entries) => {
        live = entries[0].isIntersecting;
        if (live) refresh();
      },
      { rootMargin: "140px 0px" },
    ).observe(slot);
    new ResizeObserver(refresh).observe(slot);
    for (let dialog of [zoom]) dialog.addEventListener("close", refresh);
    new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("visibilitychange", refresh);
    return {
      refresh,
      render,
      get live() {
        return live;
      },
      get ok() {
        return !!motor && id === current;
      },
    };
  })();
  window.depth24 = depth24;
  function resetFeature() {
    trail = { enter: 0, position: 0, exit: 0 };
    chamber.refresh();
  }
  function shareProduct(kind, index) {
    const app = apps[current];
    const query = new URLSearchParams();
    if (kind) query.set(kind, index + 1);
    if (params.has("lang") || kind === "poster") query.set("lang", lang);
    const label = kind === "poster" ? app.posters[index][ar ? 1 : 2]
      : kind === "feature" ? app.views[index][0] : kind === "shot" ? app.labels[index] : "";
    const search = query.toString();
    window.saudShare({
      path: "/" + app.key + "/" + (search ? "?" + search : ""),
      title: app.name + (label ? " · " + label : ""),
      image: "/assets/glass/share/" + app.key + ".jpg",
    });
  }
  if (window.saudShare) {
    $("#shareApp").onclick = () => shareProduct();
    $("#shareFeature").onclick = () => shareProduct("feature", slide);
    $("#shareShot").onclick = () => shareProduct(zoom.classList.contains("poster") ? "poster" : "shot", showShot);
  } else {
    for (const button of document.querySelectorAll(".share-action")) button.hidden = true;
  }
  function updateShotURL(value) {
    const url = new URL(location.href);
    const kind = zoom.classList.contains("poster") ? "poster" : "shot";
    if (!url.searchParams.has(kind)) return;
    if (value) url.searchParams.set(kind, value);
    else url.searchParams.delete(kind);
    history.replaceState(history.state, "", url);
  }
  zoom.addEventListener("close", () => {
    if (!zoom.open) updateShotURL(null);
  });
  function magnify(j, poster = zoom.open && zoom.classList.contains("poster")) {
    const app = apps[current];
    const total = poster ? app.posters.length : app.labels.length;
    showShot = (j + total) % total;
    zoom.classList.toggle("poster", poster);
    let label = app.labels[showShot];
    if (poster) {
      const item = app.posters[showShot];
      label = item[ar ? 1 : 2];
      const image = new Image();
      image.alt = label;
      image.src = "/filed/assets/showcase/" + lang + "/" + item[0] + ".webp";
      $("#full").replaceChildren(image);
    } else {
      $("#full").innerHTML = screenOf(app, showShot);
    }
    const caption = $("#arrows span");
    caption.setAttribute("aria-live", "polite");
    const position = document.createElement("bdi");
    position.dir = "ltr";
    position.textContent = (showShot + 1) + " / " + total;
    caption.replaceChildren(label + " · ", position);
    if (!zoom.open) zoom.showModal();
    updateShotURL(showShot + 1);
  }
  $("#primary").onclick = () => magnify(marketing);
  $("#second").onclick = $("#max").onclick = () => magnify(slide);
  $("#prevZoom").onclick = () => magnify(showShot - 1);
  $("#nextZoom").onclick = () => magnify(showShot + 1);
  $("#shut").onclick = () => zoom.close();
  zoom.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      const nextKey = !ar && apps[current].posters ? "ArrowRight" : "ArrowLeft";
      magnify(showShot + (e.key === nextKey ? 1 : -1));
    }
  };
  function swipe(el, go) {
    let start,
      drag = false;
    el.addEventListener(
      "click",
      (e) => {
        if (drag && e.detail) e.stopImmediatePropagation();
        drag = false;
      },
      { capture: true },
    );
    el.addEventListener("pointerdown", (e) => {
      drag = false;
      start = e.clientX;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointerup", (e) => {
      if (start != null && Math.abs(start - e.clientX) > 27) {
        go(e.clientX > start ? 1 : -1);
        drag = true;
      }
      start = null;
    });
    el.onpointercancel = () => (start = null);
  }
  swipe($("#full"), (n) => magnify(showShot + (!ar && apps[current].posters ? -n : n)));
  swipe($("#second"), (n) => display((slide + n + 3) % 3));
  $("#discover").onclick = () => display(0);
  const mid = (el) => {
    let r = el.getBoundingClientRect();
    return [r.x + r.width / 2, r.y + r.height / 2, r.width];
  };
  let filmState = null,
    animID;
  const clamp = (x) => Math.min(1, Math.max(0, x)),
    blend = (a, b, x) => a + (b - a) * x,
    soft = (a, b, v) => {
      let t = clamp((v - a) / (b - a));
      return t * t * (3 - 2 * t);
    },
    curve = (a, b, v) => {
      let t = clamp((v - a) / (b - a));
      return t * t * t * (10 + t * (6 * t - 15));
    };

  // Restore shared layers when a transition completes or is interrupted.
  function stopFilm() {
    chamber.refresh();
    cancelAnimationFrame(animID);
    const f = filmState;
    if (f) {
      window.lens22?.reset();
      if (!f.backward) {
        root.classList.add("inside");
        detail.hidden = false;
        $("#shape").hidden = true;
        $("#hint").hidden = true;
        $("#next").hidden = false;
      }
      if (f.live) {
        metalCanvas.style.opacity = "";
        $("#exhibit").insertBefore(metalCanvas, $("#statuette"));
        if (!f.backward) engine.draw();
      }
      $("#pattern canvas").style.opacity = "";
      f.device.style.visibility = "";
      f.homeWing.parentElement.style.opacity = "";
      nodes[f.which].style.opacity = "";
      f.avatar.style.visibility = "";
      $("#logo").style.opacity = "";
      $("#cut20").style.opacity = "";
      $("#portal")?.remove();
      f.words.forEach((el) => {
        el.style.opacity = el.style.transform = "";
      });
      $("#intro").style.opacity = "";
      detail.style.opacity = "";
      $("#exhibit").style.opacity = "";
      home.style.opacity = "";
      filmState = null;
    }
    opening = false;
    home.classList.remove("leaving");
    home.removeAttribute("style");
    home.inert = false;
    home.hidden = current !== -1;
    root.classList.remove("entering");
    tickTime = performance.now();
    if (f?.backward) finishReturn(f.which);
    else if (f && document.activeElement === document.body) $("#title").focus({ preventScroll: true });
    window.activeGlass?.settle(current);
    if (current >= 0) window.motion21?.reset();
    else window.motion21?.wake();
  }
  function project(el, x, y, sz, rx, rz) {
    el.style.transform =
      "translate3d(" +
      x +
      "px," +
      y +
      "px,0) translate(-50%,-50%) perspective(1200px) rotateY(" +
      rx +
      "deg) rotateZ(" +
      rz +
      "deg) scale(" +
      sz +
      ")";
  }

  // Each product traces a different shape as its segment unfolds.
  function ink23(f, t, x, y, diam) {
    const k = f.which,
      show = soft(0.293, 0.398, t) * (1 - soft(0.558, 0.673, t));
    if (!show) {
      if (f.layer23) f.layer23.hidden = true;
      return;
    }
    if (!f.layer23) {
      const cv = document.createElement("canvas");
      cv.style.cssText =
        "position:absolute;left:0;top:0;z-index:3;pointer-events:none;transform:translate(-50%,-50%);";
      const res = Math.min(
        1240,
        Math.ceil(Math.min(innerWidth, innerHeight) * Math.min(2, devicePixelRatio) * 1.1),
      );
      cv.width = cv.height = res;
      f.portal.append(cv);
      f.layer23 = cv;
    }
    const cv = f.layer23,
      c = cv.getContext("2d"),
      D = cv.width;
    cv.hidden = false;
    cv.style.left = x + "px";
    cv.style.top = y + "px";
    cv.style.width = diam * 1.16 + "px";
    cv.style.height = diam * 1.16 + "px";
    cv.style.opacity = show;
    c.setTransform(D / 2320, 0, 0, D / 2320, D / 2, D / 2);
    c.clearRect(-1160, -1160, 2320, 2320);
    const col = pal[k][1],
      tone = pal[k][0],
      white = day ? "#162346" : "#eefaff",
      ice = day ? tone : col,
      deep = day ? "#f3faff" : "#091124",
      speed = soft(0.305, 0.613, t);
    c.lineCap = "round";
    c.lineJoin = "round";
    function style(hue, width, alpha = 1) {
      c.strokeStyle = hue;
      c.lineWidth = width;
      c.globalAlpha = alpha;
      c.stroke();
    }
    function line(points, hue, width, alpha = 1) {
      c.beginPath();
      points.forEach(([a, b], j) => (j ? c.lineTo(a, b) : c.moveTo(a, b)));
      style(hue, width, alpha);
    }
    function dot(a, b, r, fill, alpha = 1) {
      c.beginPath();
      c.arc(a, b, r, 0, TAU);
      c.fillStyle = fill;
      c.globalAlpha = alpha;
      c.fill();
    }
    function ring(a, b, r, hue, w, alpha = 1, angle = 0, arc = TAU) {
      c.beginPath();
      c.arc(a, b, r, angle, angle + arc);
      style(hue, w, alpha);
    }
    function flash(a, b, r, amp = 1) {
      const shade = c.createRadialGradient(a, b, 0, a, b, r);
      shade.addColorStop(0, "#ffffff");
      shade.addColorStop(0.09, col + "da");
      shade.addColorStop(0.37, col + "54");
      shade.addColorStop(1, tone + "00");
      c.fillStyle = shade;
      c.globalAlpha = amp;
      c.fillRect(a - r, b - r, 2 * r, 2 * r);
    }
    function slab(x, y, w, h, r, fill, alpha = 1) {
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.globalAlpha = alpha;
      c.fillStyle = fill;
      c.fill();
    }
    function hand(a, r, w, h) {
      line(
        [
          [-Math.sin(a) * 54, Math.cos(a) * 54],
          [Math.sin(a) * r, -Math.cos(a) * r],
        ],
        h,
        w,
      );
      flash(Math.sin(a) * r, -Math.cos(a) * r, 62);
    }
    if (k === 0) {
      for (let i = 0; i < 60; i++) {
        const a = (i * TAU) / 60,
          u = Math.sin(a),
          v = -Math.cos(a),
          big = i % 5 === 0,
          r = big ? 449 : 483;
        line(
          [
            [r * u, r * v],
            [517 * u, 517 * v],
          ],
          big ? white : ice,
          big ? 14 : 5,
          big ? 0.91 : 0.55,
        );
      }
      for (let i = 0; i < 3; i++) {
        const a = (i * TAU) / 3 - pi / 2;
        ring(0, 0, 730, i === 1 ? white : ice, 10, 0.92, a + 0.145, TAU / 3 - 0.29);
      }
      c.save();
      c.translate(0, -724);
      dot(0, 0, 19, white);
      for (let j = 0; j < 8; j++) {
        c.rotate(pi / 4);
        line(
          [
            [0, 35],
            [0, 48],
          ],
          white,
          7,
        );
      }
      c.restore();
      c.save();
      c.translate(632, 364);
      line(
        [
          [-44, 6],
          [44, 6],
        ],
        white,
        8,
      );
      ring(0, 4, 30, white, 8, 1, pi, pi);
      line(
        [
          [-22, 24],
          [22, 24],
        ],
        white,
        7,
      );
      c.restore();
      c.save();
      c.translate(-632, 364);
      c.beginPath();
      c.arc(0, 0, 40, -1.78, 0.25, true);
      c.quadraticCurveTo(-14, 21, -8, -39);
      c.fillStyle = white;
      c.fill();
      c.restore();
      hand(4.38 + 0.81 * speed, 260, 29, white);
      hand(-0.82 + 2.06 * speed, 384, 17, ice);
      dot(0, 0, 41, white);
      dot(0, 0, 21, tone);
      const a = -pi * 0.5 + TAU * speed;
      flash(730 * Math.cos(a), 730 * Math.sin(a), 103);
    } else if (k === 1) {
      const z = 0.2 + 0.8 * (1 - soft(0.443, 0.66, t));
      c.save();
      c.translate(345 * z * 1.014, 104 * z * 1.014);
      c.rotate(-0.214 * z);
      slab(-407, -434, 814, 868, 105, deep, 0.93);
      const sc = soft(0.355, 0.593, t),
        cut = blend(-363, 363, sc);
      for (let i = 0; i < 2; i++) {
        c.save();
        c.beginPath();
        c.rect(i ? cut : -379, -395, i ? 379 - cut : cut + 379, 790);
        c.clip();
        let shade = c.createLinearGradient(0, -320, 0, 330);
        shade.addColorStop(0, i ? deep : tone + "88");
        shade.addColorStop(1, i ? tone + "33" : tone + "17");
        slab(-360, -369, 720, 738, 78, shade);
        dot(166, -164, 68, ice, i ? 0.32 : 1);
        line(
          [
            [-323, 212],
            [-109, -74],
            [36, 119],
            [150, 7],
            [319, 215],
          ],
          white,
          19,
          i ? 0.4 : 1,
        );
        line(
          [
            [-300, 284],
            [300, 284],
          ],
          ice,
          10,
          0.74,
        );
        c.restore();
      }
      line(
        [
          [cut, -378],
          [cut, 378],
        ],
        ice,
        8,
        0.95,
      );
      flash(cut, -240, 96);
      flash(cut, 94, 128, 0.8);
      c.restore();
    } else if (k === 2) {
      const u = soft(0.426, 0.672, t);
      c.save();
      c.translate(161 * (1 - u), -262 + 401 * u);
      c.rotate(-(0.197 * (1 - u) + 0.035));
      slab(-357, -480, 714, 952, 47, deep, 0.92);
      for (let i = 0; i < 4; i++)
        line(
          [
            [-228, -344 + i * 86],
            [i === 0 ? 32 : 218, -344 + i * 86],
          ],
          i ? ice : white,
          i ? 12 : 20,
          i ? 0.65 : 0.92,
        );
      c.restore();
      const shut = soft(0.52, 0.68, t),
        top = 595 - 811 * Math.cos(0.71 * (1 - shut));
      slab(-687, top + 6, 1374, 591 - top, 52, deep, 0.98);
      slab(-678, top + 6, 1356, 588 - top, 47, tone, 0.29);
      line(
        [
          [-635, top],
          [635, top],
        ],
        ice,
        15,
        0.91,
      );
      line(
        [
          [-596, top - 2],
          [580, top - 2],
        ],
        white,
        6,
        0.85,
      );
      const cy = (top + 595) / 2;
      line(
        [
          [-127, cy],
          [127, cy],
        ],
        white,
        15,
        0.85,
      );
      flash(-127 + 254 * speed, cy, 93, 0.84);
    } else if (k === 3) {
      for (let i = 0; i < 4; i++) {
        const p = soft(0.328 + 0.052 * i, 0.404 + 0.052 * i, t),
          cy = (i - 1.5) * 342;
        c.save();
        c.translate((1 - soft(0.218 + 0.029 * i, 0.392 + 0.027 * i, t)) * 0.57 * 1000 * (i % 2 ? -1 : 1), cy);
        ring(-482, 0, 53, white, 7, 0.42);
        ring(-482, 0, 53, ice, 9, 1, -pi * 0.5, TAU * p);
        const q = soft(0.37, 0.94, p);
        if (q)
          line(
            [
              [-510, -1],
              [-489, 20],
              [-455, -20],
            ],
            white,
            12,
            q,
          );
        line(
          [
            [-322, 0],
            [488, 0],
          ],
          white,
          13,
          0.14,
        );
        if (p) {
          line(
            [
              [-322, 0],
              [-322 + 810 * p, 0],
            ],
            ice,
            14,
            0.92,
          );
          flash(-322 + 810 * p, 0, 79, 0.86);
        }
        c.restore();
      }
    } else if (k === 4) {
      const f0 = soft(0.381, 0.611, t),
        start = (1 - soft(0.267, 0.426, t)) * 1.6;
      const sections = [0.3333 + 0.1767 * f0, 0.3333 - 0.0283 * f0, 0.3334 - 0.1484 * f0];
      let at = -pi * 0.5 - start;
      for (let i = 0; i < 3; i++) {
        const a = at + TAU * sections[i];
        ring(0, 0, 417, i === 1 ? ice : white, 8, 0.78, at + 0.055, a - at - 0.11);
        flash(Math.cos(a) * 417, Math.sin(a) * 417, 58);
        at = a;
      }
      slab(-241, -152, 471, 306, 57, deep, 0.79);
      style(ice, 13);
      line(
        [
          [-209, -144],
          [92, -227],
          [127, -151],
        ],
        white,
        14,
      );
      slab(46, -58, 204, 116, 34, deep, 0.93);
      style(white, 12);
      dot(107, 0, 15, ice);
      for (let i = 0; i < 3; i++)
        line(
          [
            [-161, 48 - i * 50],
            [-91, 48 - i * 50],
          ],
          ice,
          12,
          0.24 + 0.74 * soft(0.36 + 0.061 * i, 0.421 + 0.061 * i, t),
        );
    } else {
      const p = soft(0.32, 0.492, t),
        q = soft(0.465, 0.631, t);
      c.save();
      c.rotate(-0.67);
      const gap = (1 - p) * 243 + 12;
      for (let s of [-1, 1]) {
        c.save();
        c.scale(s, 1);
        c.translate(gap, 0);
        c.beginPath();
        c.moveTo(10, -241);
        c.lineTo(405, -241);
        c.arc(405, 0, 241, -pi * 0.5, pi * 0.5);
        c.lineTo(10, 241);
        c.closePath();
        c.fillStyle = s > 0 ? "#ffe5c9" : tone;
        c.globalAlpha = s > 0 ? 0.86 : 0.42;
        c.fill();
        line(
          [
            [107, -162],
            [382, -162],
          ],
          "#fff",
          14,
          0.64,
        );
        c.restore();
      }
      c.restore();
      flash(0, 0, 237, Math.sin(pi * q));
      for (let i = 0; i < 2; i++) {
        const m = clamp(q * 1.34 - i * 0.28);
        ring(0, 0, 478 + m * 494, ice, 7, (1 - m) * m * 2.6);
      }
      if (q > 0) {
        const a = soft(0.46, 0.514, t);
        line(
          [
            [-220, 0],
            [-89, 0],
            [-28, -96],
            [41, 103],
            [103, 0],
            [220, 0],
          ],
          deep,
          35,
          a * 0.74,
        );
        line(
          [
            [-220, 0],
            [-89, 0],
            [-28, -96],
            [41, 103],
            [103, 0],
            [220, 0],
          ],
          "#fff",
          13,
          a,
        );
      }
    }
    c.globalAlpha = 1;
  }
  function advance(ms) {
    const f = filmState;
    if (!f) return;
    f.at = ms;
    const {
      sw,
      sh,
      W,
      H,
      tx,
      ty,
      tw,
      sx,
      sy,
      x0,
      y0,
      w0,
      disk,
      angle,
      fly,
      device,
      stand,
      veil,
      halo,
      homeWing,
      fx,
      fy,
      fw,
      cw,
      cx,
      cy,
      camera,
      live,
      baseTime,
    } = f;
    const t = clamp(ms / f.length),
      depart = curve(0.025, 0.365, t),
      arrive = curve(0.594, 0.965, t),
      part = soft(0.035, 0.233, t),
      bloom = Math.sin(pi * curve(0.07, 0.89, t));
    window.motion21?.apply(1 - soft(0.144, 0.37, t));
    window.lens22?.environment(1 - soft(0.145, 0.53, t));
    // During a slow transition keep the foreground at full cadence and
    // bound only the decorative background. Always paint both endpoints.
    if (!budget.limited || !t || t === 1 || f.lastBackdrop == null || Math.abs(ms - f.lastBackdrop) >= 64) {
      chamber.paint(t);
      f.lastBackdrop = ms;
    }
    const dock = t < 0.44;
    if (f.docked !== dock) {
      f.docked = dock;
      root.classList.toggle("inside", !dock);
      detail.hidden = dock;
      $("#shape").hidden = !dock;
      $("#hint").hidden = !dock;
      $("#next").hidden = dock;
    }
    window.activeGlass?.progress(f, t);
    const lift = Math.sin(pi * soft(0.0, 0.38, t)),
      distance = Math.min(sw, sh) * 0.032;
    const x = blend(blend(sx, W * 0.5, depart), tx, arrive) + distance * Math.cos(angle) * lift;
    const y = blend(blend(sy, H * 0.49, depart), ty, arrive) + distance * Math.sin(angle) * lift;
    $("#cut20").style.opacity = 1 - soft(0, 0.116, t);
    const radius = Math.min(W * 0.92, H * 0.89);
    const diam = blend(
      radius * (0.76 + 0.125 * soft(0.19, 0.414, t) + 0.061 * soft(0.579, 0.784, t)),
      tw,
      arrive,
    );
    const drive = soft(0, 0.265, t),
      approach = 1 + drive * 0.285;
    const z = soft(0.043, 0.138, t);
    if (live) {
      phase = baseTime + ms * 0.001;
      if (z > 0) engine.draw({ W, H, x, y, sw, sh, t, angle, disk, diam, basis: f.basis?.map((v) => v * approach) });
      metalCanvas.style.opacity = z;
    } else {
      const q = soft(0.55, 0.83, t);
      project(f.flat, x, y, (blend(0.25, 1, q) * diam) / tw, 35 * (1 - q), -55 * (1 - q));
      f.flat.style.opacity = soft(0.566, 0.79, t);
    }
    ink23(f, t, x, y, diam);
    homeWing.parentElement.style.opacity = 1 - soft(0.055, 0.146, t);
    nodes[f.which].style.opacity = 1 - soft(0.056, 0.141, t);
    const homeExit = soft(0.085, 0.36, t);
    home.style.visibility = homeExit === 1 ? "hidden" : "";
    home.style.opacity = 1 - homeExit;
    home.style.transform =
      "scale(" + (approach - 0.33 * soft(0.14, 0.39, t)) + ") rotate(" + -4 * soft(0.15, 0.38, t) + "deg)";
    $("#pattern canvas").style.opacity = 1 - 0.24 * soft(0.03, 0.17, t) * (1 - soft(0.27, 0.54, t));
    veil.style.opacity = Math.min(soft(0.04, 0.345, t), 1 - soft(0.56, 0.856, t));
    halo.style.transform =
      "translate3d(" + x + "px," + y + "px,0) translate(-50%,-50%) scale(" + diam / 720 + ")";
    halo.style.opacity = bloom * 0.51;
    root.style.setProperty("--shell-opacity", 1 - Number(veil.style.opacity));
    const leave = curve(0.111, 0.481, t),
      ss = blend(blend(w0 * approach, Math.min(H * 0.096, W * 0.145), part), fw, leave);
    let ix = blend(x + (x0 - sx) * (1 - part), fx, leave),
      iy = blend(y + (y0 - sy) * (1 - part), fy, leave);
    ix += Math.sin(pi * leave) * W * 0.048;
    iy -= Math.sin(pi * leave) * H * 0.132;
    project(fly, ix, iy, ss / fw, -30 * Math.sin(2 * pi * leave), -8 * Math.sin(pi * leave));
    const logoIn = soft(0.843, 0.925, t);
    fly.style.opacity = 1 - logoIn;
    $("#logo").style.opacity = logoIn;
    detail.style.opacity = soft(0.595, 0.793, t);
    $("#intro").style.opacity = soft(0.595, 0.735, t);
    f.words.forEach((el, j) => {
      let a = soft(0.62 + j * 0.045, 0.838 + j * 0.045, t);
      el.style.opacity = a;
      el.style.transform = "translateY(" + (1 - a) * 24 + "px)";
    });
    const launch = curve(0.59, 0.943, t);
    const startScale = cw / f.dw;
    const pull = soft(0.05, 0.28, t);
    const scale = blend(startScale * (1 - pull * 0.47), 1, launch);
    project(
      stand,
      blend(cx, tx, launch),
      blend(cy, ty, launch) + Math.sin(pi * launch) * H * 0.042,
      scale,
      -44 * pull * (1 - launch) + 12 * launch * (f.straight ? 0 : 1),
      -5 * launch * (f.straight ? 0 : 1) + 7 * pull * (1 - launch),
    );
    stand.style.opacity = soft(0.628, 0.78, t);
    stand.style.zIndex = 3;
  }
  function premiere(i, source, backward = false, straight = false) {
    if (still || current !== i) return;
    if (!source) {
      if (!still) detail.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 540 });
      return;
    }
    const app = apps[i],
      W = innerWidth,
      H = innerHeight,
      live = !!engine && !metalCanvas.hidden;
    const [fx, fy, fw] = mid($("#logo")),
      device = $("#primary"),
      dw = device.offsetWidth,
      [tx, ty, tw] = mid(live ? metalCanvas : $("#statuette"));
    const [x0, y0, w0] = source,
      [cx, cy, cw] = mid(phone);
    const r = net.getBoundingClientRect(),
      sw = r.width,
      sh = r.height,
      angle = ang[i] * rad,
      disk = roundMode,
      at = (disk ? 434 : 379) / 1200;
    const target22 = window.lens22?.sample(i);
    const sx = target22?.x ?? r.x + sw * (0.5 + at * Math.cos(angle)),
      sy = target22?.y ?? r.y + sh * (0.5 + at * Math.sin(angle));
    const origin22 = home.getBoundingClientRect();
    home.style.setProperty("--pivot22", sx - origin22.left + "px " + (sy - origin22.top) + "px");
    const portal = document.createElement("div");
    portal.id = "portal";
    portal.setAttribute("aria-hidden", "true");
    portal.innerHTML =
      '<div id="veil"></div><div id="lightwell"></div><img src="' + app.img + '" id="flyer" alt="">';
    document.body.append(portal);
    const stand = device.cloneNode(true);
    stand.id = "transit";
    stand.style.width = dw + "px";
    stand.tabIndex = -1;
    portal.append(stand);
    device.style.visibility = "hidden";
    let flat = null;
    if (live) portal.append(metalCanvas);
    else {
      flat = $("#statuette").cloneNode(true);
      flat.id = "flat";
      flat.style.width = tw + "px";
      portal.append(flat);
    }
    const fly = $("#flyer"),
      avatar = nodes[i].querySelector("img");
    avatar.style.visibility = "hidden";
    fly.style.width = fw + "px";
    const words = [$("#title"), $("#tag"), $("#introtext"), $(".actions")];
    opening = true;
    root.classList.add("entering");
    filmState = {
      basis: target22?.basis,
      which: i,
      backward,
      at: backward ? 3090 : 0,
      length: 3090,
      portal,
      live,
      sw,
      sh,
      W,
      H,
      tx,
      ty,
      tw,
      sx,
      sy,
      x0,
      y0,
      w0,
      disk,
      angle,
      fly,
      device,
      stand,
      fx,
      fy,
      fw,
      cx,
      cy,
      cw,
      dw,
      straight,
      avatar,
      flat,
      words,
      homeWing: $("#wing" + i),
      veil: $("#veil"),
      halo: $("#lightwell"),
      baseTime: phase - (backward ? 3.09 : 0),
    };
    const state = filmState;
    advance(state.at);
    // Recover lost time gradually on slow frames without skipping entire
    // scenes. Discard accumulated lag after a pause or a direction change.
    let begin = performance.now(),
      lag = 0,
      reversing = backward;
    function run(now) {
      if (filmState !== state) return;
      budget.sample(now);
      const elapsed = Math.max(0, now - begin);
      begin = Math.max(begin, now);
      const paused = elapsed > 1000 || document.hidden;
      if (paused || reversing !== state.backward) lag = 0;
      reversing = state.backward;
      lag = paused ? 0 : Math.min(400, lag + Math.min(elapsed, 240));
      const diff = Math.min(lag, 112, Math.max(20, elapsed * 1.5));
      lag -= diff;
      const ms = state.at + diff * (state.backward ? -3090 / 2410 : 1);
      if ((state.backward && ms <= 0) || (!state.backward && ms >= state.length)) {
        advance(state.backward ? 0 : state.length);
        stopFilm();
        return;
      }
      advance(ms);
      animID = requestAnimationFrame(run);
    }
    animID = requestAnimationFrame(run);
  }
  function replay() {
    if (current < 0 || filmState?.backward) return;
    stopFilm();
    window.scrollTo(0, 0);
    const i = current;
    current = -1;
    root.classList.remove("inside");
    home.hidden = false;
    detail.hidden = true;
    $("#hint").hidden = false;
    $("#next").hidden = true;
    $("#shape").hidden = false;
    showcase(i, marketing);
    route({ replayFilm: true });
  }
  addEventListener("resize", () => {
    if (opening) stopFilm();
  });
  addEventListener(
    "wheel",
    (e) => {
      if (opening && Math.abs(e.deltaY) > 12) stopFilm();
    },
    { passive: true },
  );
  addEventListener(
    "touchmove",
    () => {
      if (opening) stopFilm();
    },
    { passive: true },
  );

  let wave = null,
    lightFrame = 0;
  const shineBtn = $("#shineBtn");
  function darken() {
    if (window.light17) window.light17.clear();
    cancelAnimationFrame(lightFrame);
    wave?.layer.remove();
    wave = null;
  }
  function illuminate(i) {
    if (still || opening || current !== -1) return;
    darken();
    resetCycle();
    const layer = document.createElement("canvas"),
      size = net.getBoundingClientRect(),
      dpr = Math.min(2, devicePixelRatio, 1450 / Math.max(size.width, size.height));
    layer.id = "rimLight";
    layer.setAttribute("aria-hidden", "true");
    layer.width = Math.round(size.width * dpr * 1.16);
    layer.height = Math.round(size.height * dpr * 1.16);
    const ctx = layer.getContext("2d");
    if (!ctx) return;
    net.after(layer);
    const shape = roundMode ? $("#wing0 path") : $("#wing0 polygon");
    const mask = new Path2D();
    if (roundMode) mask.addPath(new Path2D(shape.getAttribute("d")));
    else {
      for (const p of shape.points) mask.lineTo(p.x, p.y);
      mask.closePath();
    }
    wave = { layer, ctx, mask, i, disk: roundMode, start: performance.now() };
    function run(now) {
      if (!wave) return;
      const ms = now - wave.start;
      if (ms >= 1690 || opening || still || current !== -1) {
        darken();
        return;
      }
      glint(ms);
      lightFrame = requestAnimationFrame(run);
    }
    lightFrame = requestAnimationFrame(run);
  }
  function glint(ms) {
    if (!wave) return;
    const { layer, ctx: g, mask, i, disk } = wave;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, layer.width, layer.height);
    g.setTransform(layer.width / 1392, 0, 0, layer.height / 1392, layer.width / 2, layer.height / 2);
    const shade = apps[i].color,
      white = day ? "#ffffff" : "#fffaf5",
      amp = day ? 0.77 : 1;
    const progress = clamp((ms - 40) / 1210),
      front = 180 * (0.69 * progress + 0.31 * soft(0, 1, progress));
    const ramp = soft(0, 140, ms),
      fade = 1 - soft(1160, 1690, ms);
    const glow = (x, y, r, tone, a) => {
      if (a < 0.002) return;
      const b = g.createRadialGradient(x, y, 0, x, y, r);
      b.addColorStop(0, tone);
      b.addColorStop(0.28, tone + "a0");
      b.addColorStop(0.59, tone + "3a");
      b.addColorStop(1, tone + "00");
      g.globalAlpha = a * amp;
      g.fillStyle = b;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    };
    g.rotate(ang[i] * rad);
    const edge = (d) => {
      if (disk) return P(565, d);
      const n = Math.round(d / 60),
        v = d - 60 * n,
        u = Math.abs(v) / 30;
      const x = 592 - 132 * u,
        y = (v / 30) * 260;
      return [x * cos(n * 60) - y * sin(n * 60), x * sin(n * 60) + y * cos(n * 60)];
    };
    const begin = soft(0, 125, ms) * (1 - soft(135, 495, ms));
    glow(disk ? 436 : 403, 0, 201, shade, 0.2 * begin);
    for (let j = 0; j < 6; j++) {
      const dist = Math.min(j, 6 - j) * 60;
      const a = soft(dist - 45, dist + 1, front) * (1 - soft(dist + 2, dist + 62, front)) * fade * ramp;
      if (a < 0.003) continue;
      g.save();
      g.rotate(j * 60 * rad);
      g.clip(mask);
      glow(545, 0, 314, shade, 0.18 * a);
      glow(482, 0, 252, apps[(i + j) % 6].color, 0.12 * a);
      g.strokeStyle = white;
      g.globalAlpha = 0.32 * a;
      g.lineWidth = 3.4;
      g.stroke(mask);
      g.restore();
    }
    const power = ramp * (1 - soft(1100, 1490, ms)) * (1 - 0.46 * soft(1140, 1250, ms));
    const tail = front + Math.max(0, ms - 1250) * 0.122;
    for (const sign of [-1, 1]) {
      g.save();
      g.scale(1, sign);
      const end = Math.min(180, tail),
        start = Math.max(0, tail - 63);
      const point = edge(end);
      glow(...point, 116, shade, 0.35 * power);
      glow(...point, 44, shade, 0.48 * power);
      const line = (width, color, alpha) => {
        const [x, y] = edge(start),
          [x1, y1] = edge(end);
        const grad = g.createLinearGradient(x, y, x1, y1);
        const opacity = (v) =>
          color +
          Math.round(255 * Math.pow(clamp(1 - (tail - blend(start, end, v)) / 63), 2.4))
            .toString(16)
            .padStart(2, "0");
        for (let n = 0; n <= 10; n++) grad.addColorStop(n / 10, opacity(n / 10));
        g.strokeStyle = grad;
        g.lineWidth = width;
        g.globalAlpha = alpha * ramp * fade * amp;
        g.lineJoin = "round";
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(x, y);
        for (let k = Math.floor(start) + 1; k < end; k++) g.lineTo(...edge(k));
        g.lineTo(x1, y1);
        g.stroke();
      };
      if (end > start) {
        line(29, shade, 0.09);
        line(14, shade, 0.27);
        line(6.5, shade, 0.88);
        line(2.8, white, 0.92);
      }
      glow(...point, 17, white, 0.84 * power);
      g.restore();
    }
    const linger = soft(1125, 1250, ms) * (1 - soft(1250, 1660, ms));
    glow(...edge(180), 84, shade, 0.25 * linger);
    glow(...edge(180), 13, white, 0.57 * linger);
  }
  shineBtn.onclick = () => illuminate(featured);
  function finishReturn(i) {
    window.activeGlass?.settle(-1);
    resetFeature();
    home.classList.add("settled");
    current = -1;
    detail.hidden = true;
    home.hidden = false;
    root.classList.remove("inside");
    $("#shape").hidden = false;
    $("#hint").hidden = false;
    $("#next").hidden = true;
    document.title = homeTitle;
    window.scrollTo(0, 0);
    focusWing(-1);
    showcase(i, marketing);
    nodes[i].focus({ preventScroll: true });
    focusWing(-1);
    if (!still) {
      illuminate(i);
      const c = apps[i].color;
      const target = nodes[i].querySelector("img");
      target.animate(
        [
          { filter: "brightness(1)" },
          { filter: "brightness(1.23) drop-shadow(0 0 10px " + c + ")", offset: 0.23 },
          { filter: "brightness(1)" },
        ],
        { duration: 540, easing: "ease-out" },
      );
      $("#wing" + i).animate([{ filter: "brightness(1.25)" }, { filter: "brightness(1)" }], {
        duration: 480,
        easing: "ease-out",
      });
    }
  }
  function onHome(i) {
    stopFilm();
    if (still) {
      finishReturn(i);
      return;
    }
    window.scrollTo(0, 0);

    if (!engine && !metalCanvas.hidden) art(i, true);
    const wasHover = $("#primary").matches(":hover");
    detail.hidden = true;
    home.hidden = false;
    root.classList.remove("inside");
    $("#shape").hidden = false;
    $("#hint").hidden = false;
    $("#next").hidden = true;
    showcase(i, marketing);
    for (const a of phone.getAnimations()) a.finish();
    for (const a of pane.getAnimations({ subtree: true })) a.finish();
    const r = home.getBoundingClientRect(),
      source = mid(nodes[i].querySelector("img"));
    home.inert = true;
    home.classList.add("leaving");
    home.style.cssText =
      "position:fixed;inset:auto;top:" +
      r.top +
      "px;left:" +
      r.left +
      "px;width:" +
      r.width +
      "px;height:" +
      r.height +
      "px;transform:none;transform-origin:" +
      (source[0] - r.left) +
      "px " +
      (source[1] - r.top) +
      "px;z-index:10;pointer-events:none";
    detail.hidden = false;
    root.classList.add("inside");
    $("#shape").hidden = true;
    $("#hint").hidden = true;
    $("#next").hidden = false;
    window.scrollTo(0, 0);
    premiere(i, source, true, wasHover);
  }
  let scrollTask = 0;
  function goBack(i) {
    if (directDabta) {
      for (const node of nodes) node.querySelector("img").loading = "eager";
    }
    if (trail.enter > 0.48) marketing = slide;
    if (zoom.open) zoom.close();
    if (filmState) {
      const f = filmState;
      f.backward = true;
      if (f.at <= 12) stopFilm();
      return;
    }
    if (scrollY > 20 && !still) {
      const top = scrollY,
        start = performance.now();
      function unwind(now) {
        const t = clamp((now - start) / 520);
        window.scrollTo(0, top * (1 - curve(0, 1, t)));
        if (t < 1) scrollTask = requestAnimationFrame(unwind);
        else onHome(i);
      }
      scrollTask = requestAnimationFrame(unwind);
    } else onHome(i);
  }
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  // Use real product URLs for navigation and browser history.
  function route({ replayFilm = false } = {}) {
    document.querySelector(".saud-share[open]")?.close();
    darken();
    cancelAnimationFrame(scrollTask);
    syncRoute();
    const prev = current,
      i = routeIndex();
    if (i < 0 && prev >= 0) {
      goBack(prev);
      return;
    }
    // A restored link must land at its content even during a return film.
    const query = new URLSearchParams(location.search);
    const poster = apps[i]?.posters && !query.has("shot") && !query.has("feature") && query.has("poster");
    const target = poster ? query.get("poster") : query.get("shot") ?? query.get("feature");
    const linked = !replayFilm && (poster ? /^[1-6]$/ : /^[123]$/).test(target);
    if (!linked && filmState?.backward && i === prev && !still) {
      filmState.backward = false;
      return;
    }
    stopFilm();
    if (zoom.open) zoom.close();
    window.scrollTo(0, 0);
    const source =
      !linked && window.lens22 && i >= 0 && prev < 0 && !still && !home.hidden
        ? mid(nodes[i].querySelector("img")) : null;
    if (source) {
      const r = home.getBoundingClientRect();
      home.inert = true;
      home.classList.add("leaving");
      home.style.cssText =
        "position:fixed;inset:auto;top:" +
        r.top +
        "px;left:" +
        r.left +
        "px;width:" +
        r.width +
        "px;height:" +
        r.height +
        "px;transform:none;transform-origin:" +
        (source[0] - r.left) +
        "px " +
        (source[1] - r.top) +
        "px;z-index:10;pointer-events:none;";
    }
    current = i;
    $("#shape").hidden = i >= 0;
    home.hidden = i >= 0 && !source;
    detail.hidden = i < 0;
    root.classList.toggle("inside", i >= 0);
    $("#hint").hidden = i >= 0;
    $("#next").hidden = i < 0;
    focusWing(-1);
    window.scrollTo(0, 0);
    if (i < 0) {
      if (prev >= 0) {
        showcase(prev, marketing);
        nodes[prev].focus({ preventScroll: true });
        focusWing(-1);
        if (!still) home.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360 });
      }
      document.title = homeTitle;
      return;
    }
    const a = apps[i],
      next = apps[(i + 1) % 6];
    marketing = featured === i ? shot : 0;
    root.style.setProperty("--hot", a.color);
    pointerX = pointerY = 0;
    root.style.setProperty(
      "--accent",
      "light-dark(" +
        ["#165ed4", "#93540c", "#284ac3", "#007260", "#a82049", "#a84810"][i] +
        "," +
        pal[i][1] +
        ")",
    );
    $("#title").textContent = a.name;
    document.title = a.name + " · Saud Apps";
    $("#logo").src = a.img;
    $("#tag").innerHTML = a.first + "<span>" + a.last + "</span>";
    $("#introtext").textContent = a.copy;
    $("#site").href = "/" + a.key + "/?details";
    $("#download").href = a.campaignUrl;
    $("#next").href = "/" + next.key + "/";
    $("#next").innerHTML = (ar ? "التالي · <bdi>" : "Next · <bdi>") + next.name + "</bdi> ←";
    $("#privacy").href = a.privacy;
    $("#terms").hidden = !a.terms;
    if (a.terms) $("#terms").href = a.terms;
    $("#primary .glass").innerHTML = screenOf(a, marketing, "high");
    setStory(a);
    if (directDabta && i === initialApp && !engine && !source && !metalCanvas.hidden) {
      if (!pendingHero) scheduleHero(i);
    } else art(i, !!source);
    if (!source) $("#title").focus({ preventScroll: true });
    premiere(i, source);
    if (!filmState) window.activeGlass?.settle(i);
    if (linked) {
      const j = Number(target) - 1;
      if (poster) magnify(j, true);
      else if (query.has("shot")) magnify(j);
      else {
        const { top, d } = atStage();
        window.scrollTo({ top: top + d * j / 2, behavior: "instant" });
        followStory();
        $("#chapters").children[j].focus({ preventScroll: true });
      }
    }
  }
  $("#replay").onclick = replay;
  function pause() {
    chamber.refresh();
    queueStory();
    if (still) {
      darken();
      window.lens22?.reset();
    }
    $("#replay").disabled = still;
    $(".sig").disabled = still;
    if (still && opening) stopFilm();
    resetCycle();
    root.classList.toggle("still", still);
    $("#pause").setAttribute(
      "aria-label",
      still ? (ar ? "تشغيل الحركة" : "Resume motion") : ar ? "إيقاف الحركة" : "Pause motion",
    );
  }
  $("#pause").onclick = () => {
    still = !still;
    save("motion", still ? "paused" : "play");
    pause();
  };
  $("#mode").onclick = () => {
    if (opening) stopFilm();
    day = !day;
    save("theme", day ? "light" : "dark");
    updateTheme(day);
    root.classList.toggle("day", day);
    map();
    if (current >= 0) art(current);
  };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !document.querySelector("dialog[open]") && !zoom.open && current >= 0)
      navigate("home");
  });
  addEventListener("popstate", () => route());
  small.addEventListener("change", map);
  reduced.addEventListener("change", (e) => {
    still = e.matches || read("motion") === "paused";
    pause();
  });
  function routeIndex() {
    const path = location.pathname.replace(/index\.html$/, "");
    return apps.findIndex((app) => path === "/" + app.key + "/");
  }
  // Only the home route picks a random app. Direct links reuse their hero.
  const initialApp = routeIndex();
  const earlyPick = Number(document.getElementById("glass-start")?.dataset.featured);
  const homePick = apps[earlyPick] ? earlyPick : Math.floor(Math.random() * apps.length);
  let featured = initialApp >= 0 ? initialApp : homePick,
    shot = 0,
    hovered = -1,
    cycle,
    gesture = null,
    skipTap = false;
  const pane = $("#inner"),
    phone = $("#preview"),
    center = $(".heart"),
    caption = $("#caption");
  const chamber = (() => {
    let rails;
    const layer = document.createElement("canvas"),
      ctx = layer.getContext("2d"),
      box = $("#pattern");
    layer.setAttribute("aria-hidden", "true");
    box.appendChild(layer);
    let width = 0,
      height = 0,
      px = 0,
      py = 0,
      mx = 0,
      my = 0,
      clock = 0,
      last = 0,
      prev = -1,
      lightAt,
      lightFrom,
      pigment,
      goal,
      changed = 0,
      from,
      dirty = true;
    const colors = [
      ["#246dff", "#69dcff"],
      ["#e58a2b", "#ffe0a1"],
      ["#4658ef", "#94bbff"],
      ["#00a28e", "#76f8d1"],
      ["#d13760", "#ff9a89"],
      ["#de5816", "#ffc278"],
    ].map((a) => a.map((hex) => hex.match(/\w\w/g).map((x) => parseInt(x, 16))));
    const mix = (v, w, t) => v.map((x, k) => x + (w[k] - x) * t);
    const rgba = (a, q) => "rgba(" + a.map(Math.round).join(",") + "," + Math.max(0, Math.min(1, q)) + ")";
    const seed = (k) => {
      const v = Math.sin(k * 33.71 + 0.84) * 9321;
      return v - Math.floor(v);
    };
    const coords = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const mouse = (e) => {
      if (e.pointerType === "mouse") {
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      }
    };
    addEventListener("pointermove", mouse, { passive: true });
    document.addEventListener("pointerleave", () => {
      mx = my = 0;
    });
    function resize() {
      const r = box.getBoundingClientRect();
      width = r.width;
      height = r.height;
      if (!width || !height) return;
      let ratio = Math.min(
        devicePixelRatio,
        handheld.matches ? 1.35 : 1.85,
        Math.sqrt((touchDisplay.matches ? 1350000 : 1910000) / (width * height)),
      );
      layer.width = Math.round(width * ratio);
      layer.height = Math.round(height * ratio);
      ctx.setTransform(layer.width / width, 0, 0, layer.height / height, 0, 0);
      dirty = true;
    }
    let pending = 0;
    let restTimer = 0;
    function wake() {
      clearTimeout(restTimer);
      restTimer = 0;
      dirty = true;
      if (!pending && !document.hidden) pending = requestAnimationFrame(chamberLoop);
    }
    new ResizeObserver(() => {
      resize();
      wake();
    }).observe(box);
    document.addEventListener("visibilitychange", wake);
    for (const dialog of [zoom, $("#lens19")]) dialog.addEventListener("close", wake);
    new MutationObserver(wake).observe(root, { attributes: true, attributeFilter: ["class"] });
    function paint(u = 0, stamp = clock, id = current < 0 ? featured : current, lock = false) {
      if (!width || !height) resize();
      if (!width || !height || !ctx) return;
      // During entry the film paints this layer directly while the ambient clock sleeps.
      const now = performance.now();
      if (prev !== id || lock) {
        lightFrom = lightAt || [cos(ang[id]), sin(ang[id])];
        prev = id;
        from = pigment || colors[id];
        goal = colors[id];
        changed = now;
      }
      const fade = still || lock || !from ? 1 : soft(0, 640, now - changed);
      pigment = goal.map((v, k) => mix(from[k], v, fade));
      const [tint, ice] = pigment,
        ink = day ? [201, 218, 239] : [3, 7, 18],
        metal = day ? [94, 129, 174] : [131, 169, 226],
        white = day ? [255, 255, 255] : [238, 249, 255],
        lit = day ? mix(tint, metal, 0.36) : ice;
      const visit = opening || current < 0 || still ? 0 : trail.enter,
        retreat = opening || current < 0 || still ? 0 : trail.exit,
        seek = visit ? trail.position : 0;
      const travel = visit * (1 - retreat * 0.65),
        arc = seek * 2 * Math.PI,
        flow = travel * Math.sin(arc);
      const W = width,
        H = height,
        S = Math.min(W, H),
        portrait = W / H < 0.91;
      const time = still ? 0 : stamp,
        depth = soft(0.055, 0.79, u) * (1 - travel * (0.85 + 0.11 * Math.cos(arc))),
        openingGlow = Math.sin(depth * Math.PI),
        inner = soft(0.58, 0.985, u) * (1 - 0.85 * travel),
        dx = still
          ? 0
          : current < 0 || opening
            ? -(window.motion21?.bg.x || 0) * 0.23 + (opening ? px * soft(0.33, 0.93, u) : 0)
            : px,
        dy = still
          ? 0
          : current < 0 || opening
            ? -(window.motion21?.bg.y || 0) * 0.22 + (opening ? py * soft(0.33, 0.93, u) : 0)
            : py;
      const cx = W * (0.5 + dx * 0.019 + (portrait ? 0.025 * flow : travel * 0.155 + 0.057 * flow)),
        cy = H * (0.505 + dy * 0.025 - (portrait ? 0.115 : 0.036) * travel + flow * 0.04);
      ctx.clearRect(0, 0, W, H);
      function haze(x, y, r, col, strength, stretch = 1) {
        if (strength <= 0.002) return;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, stretch);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, rgba(col, strength));
        g.addColorStop(0.4, rgba(col, strength * 0.46));
        g.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = g;
        ctx.fillRect(-r, -r, r * 2, r * 2);
        ctx.restore();
      }
      function grad(a, b, stops) {
        const g = ctx.createLinearGradient(...a, ...b);
        for (const [t, c, o] of stops) g.addColorStop(t, rgba(c, o));
        return g;
      }
      function face(p, fill) {
        ctx.beginPath();
        ctx.moveTo(...p[0]);
        for (let j = 1; j < p.length; j++) ctx.lineTo(...p[j]);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      }
      function rail(a, b, fill, w) {
        ctx.strokeStyle = fill;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(...a);
        ctx.lineTo(...b);
        ctx.stroke();
      }
      lightAt = mix(lightFrom, [cos(ang[id]), sin(ang[id])], fade);
      const [xdir, ydir] = lightAt;
      haze(cx, cy, W * 0.61, metal, day ? 0.13 : 0.089, H / W);
      haze(
        cx + W * 0.28 * xdir,
        cy + H * 0.31 * ydir,
        S * 0.67,
        tint,
        (day ? 0.133 : 0.178) * (1 - inner * 0.69),
      );
      haze(cx, cy, S * 0.7, tint, 0.23 * openingGlow);
      const theta = time * 0.24;
      for (let level = 0; level < 3; level++) {
        const z = level / 2,
          split =
            curve(0.05 + level * 0.044, 0.71 + level * 0.085, u) *
            (1 - travel * (0.76 + 0.14 * Math.cos(arc + level * 0.72))),
          sway = Math.sin(theta + level * 1.32);
        const lift = (1 + 0.015 * sway) * (1 + split * (0.24 + z * 0.56));
        const base = (portrait ? [0.84, 1, 1.21] : [0.77, 1, 1.28])[level];
        const rx = portrait ? W * 0.63 : Math.max(0.432 * W, 0.53 * H),
          ry = portrait ? H * 0.435 : 0.547 * H;
        const roll =
          (roundMode ? [-0.16, 0.05, 0.24] : [0.09, -0.075, 0.145])[level] +
          0.021 * sway +
          (level === 1 ? -0.14 : 0.11) * split +
          travel * ((level === 1 ? -1 : 1) * (0.23 + seek * 0.63) + 0.088 * Math.sin(arc + level));
        const count = 6;
        const rotate = portrait ? -Math.PI / 2 : 0;
        function point(j, r, h, distortion = 0) {
          const th = ((j + distortion) * Math.PI) / 3 + rotate + roll;
          let x = Math.cos(th),
            y = Math.sin(th);
          const dz = 0.06 * Math.sin(th + level + theta * 0.35) + 0.041 * x - 0.03 * y;
          const f = 1 / (1 - 0.17 * h - dz - 0.042 * (x * dx + y * dy));
          return [
            cx +
              rx * x * base * r * lift * f +
              S * (dx * 0.038 + Math.cos(theta * 0.75 + level) * 0.008) * (1 + level),
            cy + ry * y * base * r * lift * f + S * (dy * 0.041 + sway * 0.008) * (1 + level),
          ];
        }
        if (!level) {
          const k = portrait ? 0 : 5;
          rails = { corner: point(k, 1, 0), beyond: point(k + 1, 1, 0), adjacent: point(k - 1, 1, 0) };
        }
        const gain = (day ? 0.82 : 0.94) * [0.48, 1, 0.88][level] * (1 - inner * 0.46);
        for (let j = 0; j < count; j++) {
          const v = seed(level * 7 + j + 1),
            ratio = 0.024 + v * 0.061;
          const gap = 0.003 + 0.062 * split * (0.46 + z);
          const a = point(j + gap, 1, 0),
            b = point(j + 1 - gap, 1, 0),
            c = point(j + 1 - gap, 0.998, 0.21),
            d = point(j + gap, 0.998, 0.21);
          const e = point(j + gap, 1.04 + ratio, 0.7 + v * 0.4, 0.045),
            f = point(j + 1 - gap, 1.076 + ratio, 0.71, -0.015);
          const m = coords(a, b, 0.5),
            far = coords(e, f, 0.5),
            score = 0.55 + 0.45 * Math.cos(theta * 1.36 + j * 2.1 + level),
            shine = 0.19 + 0.62 * score;
          const accent = mix(metal, tint, 0.42 + 0.52 * v),
            steel = mix(metal, ice, 0.34);
          ctx.globalAlpha = gain;
          face(
            [d, c, f, e],
            grad(m, far, [
              [0, ink, 0.91],
              [0.23, accent, 0.18 + 0.08 * score],
              [0.55, accent, 0.06],
              [1, ink, 0.74],
            ]),
          );
          face(
            [d, e, f],
            grad(e, c, [
              [0, steel, 0.12 * shine],
              [0.29, ink, 0.49],
              [0.88, tint, 0.036],
            ]),
          );
          face(
            [a, b, c, d],
            grad(a, b, [
              [0, steel, 0.48 * shine],
              [0.09, accent, 0.27],
              [0.34, ink, 0.67],
              [0.66, metal, 0.07],
              [0.85, accent, 0.24],
              [1, lit, 0.38 * shine],
            ]),
          );
          rail(
            a,
            b,
            grad(a, b, [
              [0, lit, 0.42],
              [0.29, metal, 0.08],
              [0.57, tint, 0.21],
              [0.92, lit, 0.49],
              [1, white, 0.67],
            ]),
            1,
          );
          rail(
            d,
            c,
            grad(d, c, [
              [0, tint, 0.04],
              [0.55, steel, 0.22],
              [1, white, 0.06],
            ]),
            0.8,
          );
          rail(
            e,
            d,
            grad(e, d, [
              [0, lit, 0.04],
              [1, lit, 0.35],
            ]),
            0.94,
          );
          const q = 0.51 + 0.43 * Math.sin(time * 0.3 + j * 2.13 + level * 3.7 + split * 2),
            p = coords(a, b, q),
            extent = 0.16 + 0.09 * v;
          const start = coords(a, b, Math.max(0, q - extent)),
            end = coords(a, b, Math.min(1, q + extent));
          const line = grad(start, end, [
            [0, tint, 0],
            [0.5, lit, 0.88 * shine],
            [1, tint, 0],
          ]);
          rail(start, end, line, 1.42);
          if (level > 0) {
            haze(...p, S * (0.13 + 0.055 * openingGlow), tint, (0.16 + 0.16 * openingGlow) * shine);
            haze(...p, S * 0.027, lit, 0.23 * shine);
            haze(...p, 2.6, white, 0.55 * shine);
          }
        }
      }
      ctx.globalAlpha = 1;
      for (let k = 0; k < 70; k++) {
        let radius = 0.29 + seed(k + 70) * 0.46,
          theta = seed(k + 340) * 6.283;
        let x = cx + W * radius * Math.cos(theta) * (1 + depth * 0.5),
          y = cy + H * radius * Math.sin(theta) * (1 + depth * 0.5) - Math.sin(time * 0.16 + k) * 9;
        const scale = seed(k + 400) * 0.92 + 0.35;
        ctx.fillStyle = rgba(
          lit,
          (0.09 + 0.29 * seed(k + 190)) * (0.66 + 0.34 * Math.sin(k + time * 0.8)) * (1 - inner * 0.7),
        );
        ctx.fillRect(x, y, scale, scale);
      }
      haze(
        cx,
        cy,
        portrait ? W * 0.71 : S * 0.58,
        ink,
        (day ? 0.44 : 0.63) * (1 - 0.56 * openingGlow),
        portrait ? 1.47 : 1,
      );
      if (inner > 0)
        haze(
          W * (portrait ? 0.5 : 0.74),
          H * (portrait ? 0.25 : 0.46),
          Math.max(W * 0.47, 340),
          ink,
          0.82 * inner,
          portrait ? 0.81 : 1.05,
        );
      if (travel > 0) {
        haze(
          W * (portrait ? 0.5 : 0.255),
          H * (portrait ? 0.819 : 0.5),
          W * (portrait ? 0.84 : 0.44),
          ink,
          0.91 * travel,
          portrait ? 0.65 : 1.08,
        );
        haze(W * (portrait ? 0.5 : 0.735), H * (portrait ? 0.343 : 0.5), S * 0.49, tint, 0.105 * travel);
      }
      const edge = grad(
        [0, 0],
        [0, H],
        [
          [0, ink, 0.83],
          [0.15, ink, 0.04],
          [0.8, ink, 0.012],
          [1, ink, 0.78],
        ],
      );
      ctx.fillStyle = edge;
      ctx.fillRect(0, 0, W, H);
      dirty = false;
    }
    function chamberLoop(now) {
      pending = 0;
      if (document.hidden || zoom.open || $("#lens19").open) return;
      const id = current < 0 ? featured : current;
      const active = window.motion21?.active;
      const interval = active ? (budget.limited ? 32 : 16) : (budget.limited ? 66 : 40);
      if (!touchDisplay.matches && !still && !opening) budget.sample(now);
      if (opening && !document.hidden) {
        clock += Math.max(0, Math.min(0.075, (now - last) * 0.001));
        last = now;
      }
      if (
        !document.hidden &&
        (!root.classList.contains("arriving") || dirty) &&
        !zoom.open &&
        !opening &&
        (dirty || prev !== id || (!still && now - last > interval))
      ) {
        const step = Math.min(0.082, (now - last) * 0.001);
        last = now;
        if (!still) {
          clock += step;
          px += (mx - px) * 0.095;
          py += (my - py) * 0.095;
        }
        paint(current < 0 ? 0 : 1);
      }
      // advance() paints the same layer itself during transitions.
      // Once the story ends, keep the last frame until scroll or resize.
      if (still || opening || root.classList.contains("arriving") || (current >= 0 && trail.exit >= 1)) return;
      // Leave the frame queue between slow ambient draws on touch screens.
      // Scroll, resizing, new selections and motion changes wake it immediately.
      if (touchDisplay.matches && !window.motion21?.active && now - changed >= 640) {
        restTimer = setTimeout(() => {
          restTimer = 0;
          if (!document.hidden && !pending) pending = requestAnimationFrame(chamberLoop);
        }, budget.limited ? 82 : 54);
      } else {
        pending = requestAnimationFrame(chamberLoop);
      }
    }
    wake();
    return {
      paint,
      rail: () => rails,
      refresh: wake,
      resumeMotion() {
        if (restTimer) wake();
      },
    };
  })();
  function backgroundArt() {
    chamber.refresh();
  }
  function resetCycle() {
    clearTimeout(cycle);
    if (
      $("#lens19").open ||
      still ||
      document.hidden ||
      current >= 0 ||
      center.matches(":focus-within") ||
      gesture
    )
      return;
    cycle = setTimeout(() => {
      if (document.hidden || current >= 0 || still) return;
      if (hovered >= 0) showcase(hovered, (shot + 1) % 3);
      else if (shot < 2) showcase(featured, shot + 1);
      else showcase((featured + 1) % 6, 0);
    }, 3300);
  }
  function showcase(i, idx = 0) {
    const a = apps[i],
      change = featured !== i,
      refresh = shot !== idx || !pane.childElementCount || change;
    featured = i;
    if (change) chamber.refresh();
    shot = idx;
    if (refresh) {
      center.style.setProperty("--accent", a.color);
      caption.textContent = a.name;
      caption.setAttribute("aria-label", (ar ? "افتح " : "Open ") + a.name);
      phone.setAttribute(
        "aria-label",
        a.name +
          (ar ? "، " : ", ") +
          a.labels[idx] +
          (ar ? "، اضغط لعرض الصورة التالية" : ", tap for the next image"),
      );
      nodes.forEach((n, j) => $("#wing" + j)?.classList.toggle("shown", j === i));
      const old = pane.lastElementChild;
      if (old) pane.replaceChildren(old);
      pane.insertAdjacentHTML("beforeend", screenOf(a, idx, "high"));
      const fresh = pane.lastElementChild;
      if (old && !still) {
        const enter = fresh.animate(
          [
            { opacity: 0.08, transform: "translateX(13%) scale(.99)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 440, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
        enter.onfinish = () => old.remove();
        if (change && !still && hovered < 0)
          phone.animate(
            [
              { transform: "perspective(700px) rotateY(-14deg) scale(.94)" },
              { transform: "perspective(700px) rotateY(3deg) scale(1.013)", offset: 0.68 },
              { transform: "none" },
            ],
            { duration: 620, easing: "ease-out" },
          );
      } else old?.remove();
    }
    resetCycle();
  }
  function step(delta) {
    showcase((featured + delta + 6) % 6, 0);
  }
  caption.onclick = () => {
    navigate(apps[featured].key);
  };
  $("#before").onclick = () => step(-1);
  $("#after").onclick = () => step(1);
  phone.onclick = (e) => {
    if (skipTap && e.detail) {
      skipTap = false;
      return;
    }
    showcase(featured, (shot + 1) % 3);
  };
  phone.onpointerdown = (e) => {
    skipTap = false;
    gesture = e.clientX;
    clearTimeout(cycle);
    phone.setPointerCapture(e.pointerId);
  };
  phone.onpointerup = (e) => {
    if (gesture === null) return;
    let d = e.clientX - gesture;
    gesture = null;
    if (Math.abs(d) > 20) {
      skipTap = true;
      step(d > 0 ? 1 : -1);
    } else resetCycle();
  };
  phone.onpointercancel = () => {
    gesture = null;
    resetCycle();
  };
  center.onkeydown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      step(e.key === "ArrowLeft" ? 1 : -1);
    }
  };
  center.onfocusin = () => clearTimeout(cycle);
  center.onfocusout = () => setTimeout(resetCycle, 0);
  center.onpointerenter = () => clearTimeout(cycle);
  center.onpointerleave = resetCycle;
  document.addEventListener("visibilitychange", resetCycle);

  let roundMode = !small.matches,
    picked = false;
  try {
    const pref = localStorage.getItem("saudapps-shape");
    if (pref === "circle" || pref === "hex") {
      roundMode = pref === "circle";
      picked = true;
    }
  } catch {}
  small.addEventListener("change", () => {
    if (!picked) {
      roundMode = !small.matches;
      shapeMode();
    }
  });
  function shapeMode() {
    $("#diskcss").disabled = !roundMode;
    $("#shape").setAttribute(
      "aria-label",
      roundMode ? (ar ? "عرض السداسي" : "Use hexagon") : ar ? "عرض الدائرة" : "Use circle",
    );
    $("#shape").title = roundMode ? (ar ? "عرض السداسي" : "Use hexagon") : ar ? "عرض الدائرة" : "Use circle";
    $("#shape path").setAttribute(
      "d",
      roundMode ? "M12 2L20.7 7V17L12 22L3.3 17V7Z" : "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0",
    );
    map();
  }
  $("#shape").onclick = () => {
    hovered = -1;
    focusWing(-1);
    picked = true;
    roundMode = !roundMode;
    try {
      localStorage.setItem("saudapps-shape", roundMode ? "circle" : "hex");
    } catch {}
    shapeMode();
    pulse17.begin();
  };
  pause();
  shapeMode();
  showcase(featured, 0);
  route();
  function crystalForms() {
    const parts = [],
      p = (xy, coats, spin = 0) => {
        const points = xy.map((a) => [a[0], a[1]]);
        parts.push({ points, colors: coats.split(" "), spin });
      };
    const o = [
        [0, -122],
        [106, -61],
        [106, 61],
        [0, 122],
        [-106, 61],
        [-106, -61],
      ],
      k = [
        [0, -99],
        [86, -49],
        [86, 49],
        [0, 99],
        [-86, 49],
        [-86, -49],
      ];
    for (let j = 0; j < 6; j++)
      p(
        [k[j], k[(j + 1) % 6], [0, 0]],
        [
          "1c4982 285294 102655",
          "1b4384 0b244c 123466",
          "0b2349 081731 14386c",
          "152f5d 07152e 113665",
          "3262a5 102a57 102349",
          "3369ad 193f7c 123267",
        ][j],
        j % 3,
      );
    for (let j = 0; j < 6; j++)
      p(
        [o[j], o[(j + 1) % 6], k[(j + 1) % 6], k[j]],
        [
          "f9ffff 94e8ff 469ef6 195ed0",
          "2bcfff 135fb4 193976 5097e4",
          "205ca9 67d4ff befaff 3462bd",
          "defcff 72bffd 2378dd 122c67",
          "749fdd 2e5dac 174c9e 46aaf4",
          "439edc f7ffff 6ebdff 3374c9",
        ][j],
        j % 3,
      );
    p(
      [
        [78, -45],
        [106, -61],
        [106, 1],
        [78, -15],
      ],
      "ffffff f2feff b1edff 6db6fe",
      1,
    );
    p(
      [
        [66, -8],
        [78, -15],
        [106, 1],
        [66, 24],
      ],
      "588ee4 a4e2ff 75b7f6 4984db",
      0,
    );
    p(
      [
        [54, -15],
        [66, -8],
        [66, 24],
        [48, 14],
      ],
      "5888c8 2564b3 9adaff",
      1,
    );
    p(
      [
        [28, -33],
        [54, -48],
        [54, -15],
        [48, 14],
        [28, -1],
      ],
      "ffffff e5f9ff c9f3ff 7fbeff",
      1,
    );
    p(
      [
        [16, 6],
        [28, -1],
        [48, 14],
        [16, 34],
      ],
      "b6daff 96ccff 4b8ae0",
      0,
    );
    p(
      [
        [5, 0],
        [16, 6],
        [16, 34],
        [5, 29],
      ],
      "749dde 3464b4 78bfff",
      1,
    );
    p(
      [
        [-22, -5],
        [5, -21],
        [5, 54],
        [-22, 38],
      ],
      "ffffff e8fbff b5e8ff 81c9ff",
      1,
    );
    p(
      [
        [-48, 53],
        [-22, 38],
        [5, 54],
        [-48, 85],
      ],
      "66a9f9 7abfff bbeaff 629ee9",
      2,
    );
    p(
      [
        [-106, 52],
        [-78, 36],
        [-48, 53],
        [-48, 85],
      ],
      "86ccff 266ad1 6caafa bdeaff",
      0,
    );
    p(
      [
        [-106, 6],
        [-78, -10],
        [-78, 36],
        [-106, 52],
      ],
      "faffff cfefff 97d7ff 579af0",
      1,
    );
    return parts;
  }

  // First-visit logo sequence and its skip controls.
  const intro16 = (() => {
    const mark = $("#nameplate .sig"),
      holder = $("#arrival"),
      lens = $("#glassFilm"),
      ctx = lens.getContext("2d"),
      word = $("#arrivalName"),
      skip = $("#omitIntro"),
      frame = $("#frame"),
      staticLogo = new Image();
    staticLogo.src = emblems[0];
    const m = crystalForms(),
      length = 3480,
      welcomeLength = 1960,
      welcomeEvents = ["pointerdown", "click", "focusin", "scroll"];
    let base = "",
      active = false,
      raf = 0,
      W = 0,
      H = 0,
      scale = 1,
      start = null,
      origin,
      displayCenter,
      returnFocus,
      manual = false;
    const rnd = (n) => {
      const x = Math.sin(n * 31.1 + 2) * 5591.53;
      return x - Math.floor(x);
    };
    const hud = () => {
      const r = mark.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
    };
    const opt = (s) => '<img alt="" src="' + emblems[s] + '">';
    mark.removeAttribute("aria-pressed");
    mark.innerHTML = opt(1);
    $(".brand").innerHTML = "Saud<span>Apps</span>";
    $("#by").innerHTML = opt(1) + (ar ? "سعود إسماعيل" : "Saud Ismail");

    $("#watch").innerHTML = ar
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 10a8.3 8.3 0 1 1 1 7M4 4v6h6"/><path d="m10 8 6 4-6 4Z" fill="currentColor" stroke="none"/></svg>إعادة المقدّمة'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 10a8.3 8.3 0 1 1 1 7M4 4v6h6"/><path d="m10 8 6 4-6 4Z" fill="currentColor" stroke="none"/></svg>Replay intro';
    for (const el of [mark, $("#watch")]) {
      el.title = ar ? "إعادة المقدّمة" : "Replay intro";
      el.setAttribute("aria-label", ar ? "إعادة المقدّمة" : "Replay intro");
      el.onclick = () => begin(true);
    }
    const shapes = m.map((v, i) => {
      const pts = v.points,
        c = pts.reduce((c, p) => [c[0] + p[0] / pts.length, c[1] + p[1] / pts.length], [0, 0]);
      const letter = i >= 12,
        ring = i >= 6 && !letter;
      return {
        ...v,
        c,
        letter,
        ring,
        i,
        delay: letter
          ? 400 + (i - 12) * 56
          : !ring
            ? 138 + [0, 5, 1, 4, 2, 3].indexOf(i) * 55
            : 28 + [11, 8, 6, 9, 7, 10].indexOf(i) * 62,
        dest: letter ? 6 : ring ? 0 : -4,
        thick: letter ? 10 : ring ? 16 : 7,
        theta: Math.atan2(c[1], c[0]),
        a: rnd(i + 3),
        b: rnd(i + 9),
        d: rnd(i + 143),
      };
    });
    function setup() {
      W = holder.clientWidth;
      H = holder.clientHeight;
      const r = Math.min(devicePixelRatio, handheld.matches ? 1.8 : 2.3, Math.sqrt(2600000 / (W * H)));
      lens.width = Math.round(r * W);
      lens.height = Math.round(r * H);
      ctx.setTransform(lens.width / W, 0, 0, lens.height / H, 0, 0);
      origin = hud();
      const rect = phone.getBoundingClientRect();
      scale = manual ? Math.min(356, H * 0.405, W * 0.551) : rect.width * 0.78;
      displayCenter = manual
        ? { x: W * 0.5, y: H * 0.5 - scale * 0.075 }
        : { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
    function fog(x, y, r, col, strength, s = 1) {
      if (strength < 0.002 || r < 0.04) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, s);
      ctx.globalAlpha *= Math.min(1, strength);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, col);
      g.addColorStop(0.27, col + "80");
      g.addColorStop(0.6, col + "21");
      g.addColorStop(1, col + "00");
      ctx.fillStyle = g;
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    }
    function flash(x, y, r, k) {
      fog(x, y, r, "#247eff", k * 0.79);
      fog(x, y, r * 0.39, "#74e5ff", k * 0.82);
      fog(x, y, r * 1.45, "#8ac8ff", k * 0.53, 0.016);
      fog(x, y, r * 0.085, "#f7ffff", k);
      fog(x, y, r * 0.45, "#fffaff", k * 0.9, 0.025);
    }
    function trace(points) {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
      ctx.closePath();
    }
    function paint(points, fill, edge, width = 0.7, opacity = 1) {
      ctx.save();
      ctx.globalAlpha *= opacity;
      trace(points);
      ctx.fillStyle = fill;
      ctx.fill();
      if (edge) {
        ctx.strokeStyle = edge;
        ctx.lineWidth = width;
        ctx.lineJoin = "round";
        ctx.stroke();
      }
      ctx.restore();
    }
    function grad(a, b, colors) {
      const g = ctx.createLinearGradient(...a, ...b);
      colors.forEach((col, j) => g.addColorStop(j / (colors.length - 1), "#" + col));
      return g;
    }
    function pose(v, t) {
      const { c, theta, letter, ring, delay, a, b, d, dest, thick, i } = v;
      const z = t - delay,
        done = letter ? 960 : 1100;
      const f = curve(0, done, z),
        q = 1 - f,
        fall = 1 - soft(40, done, z),
        turn = 1 - curve(135, done, z);
      const az = theta + q * (letter ? -0.31 : 0.44);
      const dx = c[0] + q * Math.cos(az) * (letter ? 102 + 65 * a : 143 + 95 * b);
      const dy = c[1] + q * Math.sin(az) * (letter ? 122 + 85 * b : 121 + 73 * b);
      const dz = dest + fall * (letter ? 115 + 120 * d : ring ? (i % 2 ? 165 : -140) : -180 + 79 * b);
      const spinZ = turn * (b - 0.5) * 1.97,
        spinY = turn * (1.1 + 1.2 * d) * (c[0] > 0 ? -1 : 1),
        spinX = (a - 0.5) * turn * 2.22;
      const global = 1 - curve(30, 1890, t);
      const rotY = -0.55 * global,
        rotX = 0.31 * global,
        rotZ = -0.21 * global;
      function vertex([px, py], depth = 0) {
        let x = px - c[0],
          y = py - c[1],
          z = depth;
        function rotate(a, b, r) {
          return [a * Math.cos(r) - b * Math.sin(r), a * Math.sin(r) + b * Math.cos(r)];
        }
        [y, z] = rotate(y, z, spinX);
        [x, z] = rotate(x, z, spinY);
        [x, y] = rotate(x, y, spinZ);
        x += dx;
        y += dy;
        z += dz;
        [x, z] = rotate(x, z, rotY);
        [y, z] = rotate(y, z, rotX);
        [x, y] = rotate(x, y, rotZ);
        const size = 728 / (728 - z);
        return [x * size, y * size, z];
      }
      const project = (pt, depth = 0) => vertex(pt, depth).slice(0, 2);
      return {
        ...v,
        front: v.points.map((pt) => project(pt)),
        back: v.points.map((pt) => project(pt, -thick)),
        order: vertex(c)[2],
        alpha: soft(-135, letter ? 300 : 360, z),
        spec: Math.pow(Math.max(0, Math.cos((1.5 * a + 2.6) * turn - 0.43 + d * 0.26)), 7),
        q,
        f,
      };
    }
    function render(v, t) {
      const { front: p, back: b, letter, ring, colors, spin, alpha, i, q, spec } = v;
      if (alpha < 0.002) return;
      ctx.save();
      ctx.globalAlpha *= alpha;
      const n = p.length,
        rim = grad(p[0], p[2], ["d9fcff", "4d90d0", "ffffff", "6cc5ff"]);
      const faces = [];
      for (let k = 0; k < n; k++) {
        const j = (k + 1) % n;
        const side = [p[k], p[j], b[j], b[k]];
        const s = (p[j][0] - p[k][0]) * (b[k][1] - p[k][1]) - (p[j][1] - p[k][1]) * (b[k][0] - p[k][0]);
        if (s > 0) faces.push([side, k]);
      }
      paint(b, "#0b2448", "#6dcbf9", 0.68, 0.64);
      for (const [side, k] of faces)
        paint(
          side,
          grad(side[0], side[3], ["081530", "60c0f2", "164783", "0a1c46", "61a6db"]),
          rim,
          0.43,
          0.98,
        );
      const a = p[spin === 2 ? 1 : 0],
        e = p[spin === 2 ? n - 1 : 2];
      paint(p, grad(a, e, colors), rim, letter ? 0.92 : 0.72, letter ? 0.98 : 0.93);
      if (ring) paint([p[0], p[2], p[3]], grad(p[3], p[0], ["1d66bd", "a9f5ff", "396ccb"]), rim, 0.64, 0.8);
      if (letter)
        paint(
          [p[0], p[1], coords(p[0], p[n - 1], 0.45)],
          grad(p[1], p[n - 1], ["ffffff", "84c6ff"]),
          null,
          0,
          0.29,
        );
      const mid = p.reduce((val, point) => coords(val, point, 0.32), p[0]);
      for (let j = 0; j < n; j++) {
        const k = (j + 1) % n;
        paint(
          [p[j], p[k], coords(p[k], mid, 0.088), coords(p[j], mid, 0.088)],
          grad(p[j], p[k], ["385fb2", "f5ffff", "5fb8fa"]),
          null,
          0,
          0.18 + 0.38 * q,
        );
      }
      ctx.save();
      trace(p);
      ctx.clip();
      const pos = blend(-152, 168, soft(0, 2100, t)) + q * 58 - 6 * i;
      ctx.globalCompositeOperation = "screen";
      const streak = ctx.createLinearGradient(pos - 59, -25, pos + 47, 23);
      ["#8ac5ff00", "#419dff19", "#eaffffae", "#e1ffff20", "#318dff00"].forEach((c, k) =>
        streak.addColorStop(k / 4, c),
      );
      ctx.fillStyle = streak;
      ctx.globalAlpha *= 0.66;
      ctx.fillRect(-800, -800, 1600, 1600);
      ctx.restore();
      if (q > 0.001) {
        paint(p, "#06172f", null, 0, q * 0.48);
        paint(p, "#d7fbff", null, 0, spec * q * 0.45);
      }
      if ((ring || letter) && q > 0.004) flash(p[1][0], p[1][1], 24, 0.46 * spec);
      ctx.restore();
    }
    function coords(a, b, f) {
      return [blend(a[0], b[0], f), blend(a[1], b[1], f)];
    }
    function draw(ms) {
      const t = Math.min(length, Math.max(0, ms)),
        fly = curve(2390, 3330, t),
        unveil = soft(2480, 3400, t),
        pulse = soft(1650, 1930, t) * (1 - soft(1930, 2570, t));
      const s = Math.min(W, H),
        centerY = displayCenter.y;
      const x = blend(displayCenter.x, origin.x, fly) - Math.sin(Math.PI * fly) * Math.min(48, 0.058 * W);
      const y = blend(centerY, origin.y, fly) - Math.sin(Math.PI * fly) * H * 0.061;
      const size = blend(
        scale * (1 + 0.51 * (1 - curve(0, 1670, t)) - 0.033 * soft(1840, 2450, t)),
        origin.w,
        fly,
      );
      const intensity = 1 - unveil;
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.globalAlpha = intensity;
      if (manual) {
        ctx.fillStyle = day ? "#f3f7fc" : "#030713";
        ctx.fillRect(0, 0, W, H);
        const breath = 0.5 + 0.5 * Math.sin((2 * Math.PI * t) / 3400);
        fog(W * 0.45, H * 0.44, s * 0.76, day ? "#85beed" : "#123879", 0.29 + breath * 0.21, 0.88);
      }
      fog(x, y, size * 0.85, "#228bff", 0.17 + pulse * 0.34);
      for (let j = 0; j < 3; j++) {
        const roll = 0.04 + (j - 1) * 0.05 + t * 0.000017;
        const r = scale * (0.68 + j * 0.19 + 0.25 * (1 - curve(0, 1780, t)) + 0.8 * fly);
        ctx.save();
        ctx.translate(displayCenter.x, centerY);
        ctx.rotate(roll);
        const pts = Array.from({ length: 6 }, (_, k) => [
          r * Math.sin((k * Math.PI) / 3),
          -r * Math.cos((k * Math.PI) / 3),
        ]);
        trace(pts);
        ctx.strokeStyle = day ? "#447abb" : "#7dc8ff";
        ctx.lineWidth = 0.75;
        ctx.globalAlpha *= 0.13 - j * 0.024;
        ctx.stroke();
        ctx.restore();
      }
      for (let j = 0; j < 100; j++) {
        const dist = s * (0.21 + 0.63 * rnd(j + 80)) * (1 + 0.42 * (1 - soft(0, 2010, t)) + 0.32 * fly);
        const a = rnd(j + 125) * Math.PI * 2 + t * 0.000022,
          wx = displayCenter.x + dist * Math.cos(a),
          wy = centerY + dist * Math.sin(a);
        const r = 0.2 + 1.3 * rnd(j + 97);
        ctx.fillStyle =
          "rgba(125,195,255," + 0.55 * rnd(j + 211) * (0.54 + 0.46 * Math.sin(t * 0.0021 + j)) + ")";
        ctx.fillRect(wx, wy, r, r);
      }
      ctx.restore();
      const done = soft(1820, 2060, t),
        swap = soft(3310, 3460, t);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 256, size / 256);
      if (done < 1 || !staticLogo.naturalWidth) {
        const sequence = shapes.map((p) => pose(p, t)).sort((a, b) => a.order - b.order);
        sequence.forEach((p) => render(p, t));
      }
      if (done > 0 && staticLogo.naturalWidth) {
        ctx.save();
        ctx.globalAlpha = done;
        ctx.drawImage(staticLogo, -128, -128, 256, 256);
        ctx.restore();
      }
      if (pulse > 0) {
        const pos = blend(163, -172, soft(1680, 2400, t));
        ctx.save();
        trace(m.slice(6, 12).map((v) => v.points[0]));
        ctx.clip();
        const shin = ctx.createLinearGradient(pos - 42, 25, pos + 42, -16);
        ["#7bbdff00", "#62bcff25", "#e8ffffba", "#9ceaff25", "#7bbdff00"].forEach((c, k) =>
          shin.addColorStop(k / 4, c),
        );
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = pulse * 0.65;
        ctx.fillStyle = shin;
        ctx.fillRect(-130, -130, 260, 260);
        ctx.restore();
        flash(73, -80, 57, 0.92 * soft(1660, 1870, t) * (1 - soft(1870, 2150, t)));
        flash(-80, 65, 42, 0.88 * soft(2040, 2190, t) * (1 - soft(2190, 2450, t)));
      }
      ctx.restore();
      lens.style.opacity = 1 - swap;
      if (!manual) {
        // Only the screen artwork fades. The phone and its controls keep their hit areas.
        pane.style.opacity = soft(2310, 3090, t);
        mark.style.opacity = 0.48 + 0.52 * swap;
        return;
      }
      word.style.top = centerY + scale * 0.544 + "px";
      word.style.fontSize = Math.max(22, scale * 0.111) + "px";
      const appear = soft(1360, 1970, t);
      word.style.opacity = appear * (1 - soft(2360, 2730, t));
      word.style.transform = "translate(-50%," + (1 - appear) * 17 + "px)";
      word.style.letterSpacing = -0.048 + (1 - appear) * 0.095 + "em";
      mark.style.opacity = swap;
      skip.style.opacity = 1 - soft(2310, 2700, t);
      if (current < 0) {
        home.style.transform = base + " scale(" + (0.82 + 0.18 * curve(2350, 3440, t)) + ")";
        home.style.opacity = soft(2440, 3330, t);
      }
    }
    function finish() {
      if (!active) return;
      active = false;
      cancelAnimationFrame(raf);
      root.classList.remove("arriving");
      holder.hidden = true;
      if (manual) frame.inert = false;
      else {
        for (const type of welcomeEvents) document.removeEventListener(type, finish, { capture: true });
        pane.style.removeProperty("opacity");
      }
      mark.style.opacity = "";
      home.style.removeProperty("transform");
      home.style.removeProperty("opacity");
      ctx.clearRect(0, 0, W, H);
      lens.width = 1;
      lens.height = 1;
      if (manual && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
      document.title =
        current < 0 ? (ar ? "تطبيقات سعود · Saud Apps" : "Saud Apps") : apps[current].name + " · Saud Apps";
      resetCycle();
      chamber.refresh();
    }
    function tick(t) {
      if (!active) return;
      budget.sample(t);
      if (start === null) start = t;
      const elapsed = (t - start) * (manual ? 1 : length / welcomeLength);
      if (elapsed >= length) {
        finish();
        pulse17.begin(true);
        if (!manual) warmHome();
        return;
      }
      draw(elapsed);
      raf = requestAnimationFrame(tick);
    }
    function begin(replay = false) {
      window.lens22?.reset();
      if (active || !ctx || opening || zoom.open) return;
      if (still) return;
      if (!replay) {
        try {
          if (localStorage.getItem("saudapps-intro") === "1") return;
          localStorage.setItem("saudapps-intro", "1");
        } catch {}
      }
      clearTimeout(cycle);
      darken();
      start = null;
      manual = replay;
      active = true;
      returnFocus = document.activeElement;
      // Only a deliberate replay takes over the screen and keyboard.
      root.classList.toggle("arriving", manual);
      holder.classList.toggle("welcome", !manual);
      home.classList.add("settled");
      holder.hidden = false;
      if (manual) frame.inert = true;
      else {
        // End the decoration before the underlying action, without consuming input.
        for (const type of welcomeEvents)
          document.addEventListener(type, finish, { capture: true, passive: true });
      }
      base = getComputedStyle(home).transform;
      if (base === "none") base = "";
      setup();
      draw(0);
      if (replay && returnFocus?.matches(":focus-visible")) skip.focus({ preventScroll: true });
      raf = requestAnimationFrame(tick);
    }
    skip.onclick = finish;
    document.addEventListener(
      "keydown",
      (e) => {
        if (active && e.key === "Escape") {
          e.stopImmediatePropagation();
          e.preventDefault();
          finish();
        }
      },
      true,
    );
    addEventListener("resize", () => {
      if (active) {
        if (Math.abs(holder.clientWidth - W) > 4) finish();
        else setup();
      }
    });
    addEventListener("popstate", finish, true);
    reduced.addEventListener("change", (e) => {
      if (e.matches) finish();
    });
    return {
      draw,
      finish,
      begin,
      get id() {
        return raf;
      },
      get active() {
        return active;
      },
    };
  })();
  const tints18 = [
    "/assets/glass/mark-sshift.svg",
    "/assets/glass/mark-phonespace.svg",
    "/assets/glass/mark-filed.svg",
    "/assets/glass/mark-dufaat.svg",
    "/assets/glass/mark-dabta.svg",
    "/assets/glass/mark-latansa.svg",
  ];
  function lamp20(x, y) {
    const az = x * 0.74 + 0.095,
      el = y * 0.8 - 0.245;
    const phi = Math.atan2(el, az),
      strength = soft(0, 0.25, Math.hypot(az, el));
    return { az, el, phi, strength };
  }
  function reflections19(a, n, hue, x, y) {
    const { az, el, phi, strength } = lamp20(x, y);
    const len = Math.hypot(az, el, 1),
      hx = az / len,
      hy = el / len,
      hz = 1 / len;
    const spec = (nx, ny, k) => Math.pow(Math.max(0, (hx * nx + hy * ny + hz) / Math.hypot(nx, ny, 1)), k);
    const { core, edge, letter, faces } = glassCuts19;
    a.save();
    a.scale(n / 256, n / 256);
    a.translate(128, 128);
    a.globalCompositeOperation = "source-atop";
    function box(fill, q) {
      a.globalAlpha = q;
      a.fillStyle = fill;
      a.fillRect(-120, -125, 240, 250);
    }
    function patch(p, fill, q) {
      if (q < 0.003) return;
      a.fillStyle = fill;
      a.globalAlpha = q;
      a.fill(p);
    }
    function softspot(x, y, r, col, k) {
      const g = a.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, col);
      g.addColorStop(0.35, col + "7b");
      g.addColorStop(1, col + "00");
      box(g, k);
    }
    function strip(at, slant, w, alpha, mask) {
      a.save();
      a.clip(mask);
      const u = 1 / Math.hypot(1, slant),
        dx = u * w,
        dy = u * slant * w;
      const g = a.createLinearGradient(at - dx, -dy, at + dx, dy);
      [
        [0, hue + "00"],
        [0.26, hue + "34"],
        [0.46, "#ddfaff90"],
        [0.49, "#ffffffcc"],
        [0.54, "#f8ffff65"],
        [0.68, hue + "24"],
        [1, hue + "00"],
      ].forEach(([t, c]) => g.addColorStop(t, c));
      box(g, alpha);
      a.restore();
    }
    const sweep = 93 * x - 32 * y - 32,
      angle = 0.48 + 0.23 * y - 0.08 * x;
    a.save();
    a.clip(core);
    softspot(88 * x - 38, 90 * y - 37, 116, hue, 0.29);
    softspot(36 - 99 * x, 24 - 81 * y, 105, "#000820", 0.23);
    strip(sweep, angle, 68, 0.32, core);
    strip(-0.63 * sweep + 24, -0.47, 0.32 * 68, 0.115, core);
    a.restore();
    for (let i = 0; i < 6; i++) {
      const th = ((i - 1) * Math.PI) / 3;
      const intensity = spec(0.38 * Math.cos(th), 0.38 * Math.sin(th), 21);
      patch(faces[i + 6], hue, 0.14 * (1 - intensity));
      patch(faces[i + 6], "#f5ffff", 0.54 * intensity);
      patch(faces[i], "#b3faff", 0.072 * intensity);
    }
    strip(sweep * 1.36 + 8, angle, 36, 0.87, edge);
    strip(50 - sweep * 1.18, 0.49 - angle, 22, 0.51, edge);
    for (let j = 12; j < faces.length; j++) {
      const q = spec(0.22 * Math.sin(j * 2.51), 0.33 * Math.cos(j * 3.79), 19);
      patch(faces[j], hue, 0.14 * (1 - q));
      patch(faces[j], "#fbffff", 0.38 * q);
    }
    strip(sweep * 1.14 + 15, angle - 0.15, 28, 0.91, letter);
    const theta = phi,
      sector = Math.round((theta + Math.PI / 3) / (Math.PI / 3)),
      off = theta - ((sector - 1) * Math.PI) / 3,
      rr = 98 / Math.cos(off);
    const px = rr * Math.cos(theta),
      py = rr * Math.sin(theta);
    softspot(px, py, 30, "#ffffff", 0.76 * strength);
    softspot(-px, -py, 20, hue, 0.52 * strength);
    a.restore();
  }
  const glassCuts19 = (() => {
    const shapes = crystalForms(),
      faces = shapes.map((s) => {
        const p = new Path2D();
        for (const xy of s.points) p.lineTo(...xy);
        p.closePath();
        return p;
      });
    const group = (start, end) => {
      const g = new Path2D();
      for (let i = start; i < end; i++) g.addPath(faces[i]);
      return g;
    };
    return { faces, core: group(0, 6), edge: group(6, 12), letter: group(12, 22) };
  })();
  const lighting19 = { x: 0, y: 0 };
  const glass18 = (() => {
    const mark = $("#nameplate .sig"),
      image = mark.querySelector("img"),
      surface = document.createElement("canvas"),
      coat = document.createElement("canvas");
    const g = surface.getContext("2d"),
      z = coat.getContext("2d"),
      size = 384;
    const sky = ["#31c9ff", "#ffb536", "#7a91ff", "#21efbc", "#ff6176", "#ff8429"];

    const light = (i) => (i < 0 ? "#86bdff" : sky[i]);
    surface.id = "prism18";
    surface.setAttribute("aria-hidden", "true");
    surface.width = surface.height = coat.width = coat.height = size;
    const forms = [emblems[1], ...tints18].map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    let active = -1,
      ratio = 0,
      loaded = false,
      portal = null,
      latched = null,
      spot;
    const ready = Promise.all(forms.map((img) => img.decode()))
      .then(() => {
        loaded = true;
        paint(surface, active, ratio);
        image.style.visibility = "hidden";
      })
      .catch(() => {});
    function paint(el, i, v) {
      if (!loaded) return;
      under(el, i, v);
      if (!still) reflections19(el.getContext("2d"), el.width, light(i), lighting19.x, lighting19.y);
    }
    function under(el, i, v) {
      if (!loaded) return;
      const a = el === surface ? g : el.getContext("2d"),
        n = el.width;
      a.clearRect(0, 0, n, n);
      const p = i < 0 ? 0 : clamp(v);
      if (p < 1) a.drawImage(forms[0], 0, 0, n, n);
      if (p === 1) a.drawImage(forms[i + 1], 0, 0, n, n);
      if (p <= 0 || p === 1) return;
      const d = blend(-0.205, 1.205, p);
      z.clearRect(0, 0, size, size);
      z.drawImage(forms[i + 1], 0, 0, size, size);
      const wipe = z.createLinearGradient(0, size, size, 0);
      for (let j = 0; j <= 20; j++)
        wipe.addColorStop(j / 20, "rgba(255,255,255," + (1 - soft(d - 0.355, d + 0.355, j / 20)) + ")");
      z.globalCompositeOperation = "destination-in";
      z.fillStyle = wipe;
      z.fillRect(0, 0, size, size);
      z.globalCompositeOperation = "source-over";
      a.drawImage(coat, 0, 0, n, n);
      const sh = a.createLinearGradient(n * (d - 0.19), n * (1 - d + 0.19), n * (d + 0.19), n * (1 - d - 0.19));
      const tint = light(i);
      ["#ffffff00", tint + "2c", tint + "52", "#efffffbb", tint + "38", "#ffffff00"].forEach((c, j) =>
        sh.addColorStop([0, 0.19, 0.39, 0.5, 0.62, 1][j], c),
      );
      a.globalCompositeOperation = "source-atop";
      a.fillStyle = sh;
      a.globalAlpha = 0.84 * Math.sin(p * Math.PI);
      a.fillRect(0, 0, n, n);
      a.globalAlpha = 1;
      a.globalCompositeOperation = "source-over";
    }
    function place(f) {
      if (portal === f.portal) return;
      portal = f.portal;
      spot = null;
      image.style.visibility = "hidden";
      portal.append(surface);
      surface.classList.add("gliding");
      surface.hidden = false;
    }
    function progress(f, t) {
      place(f);
      if (latched !== f.docked || !spot) {
        latched = f.docked;
        spot = mid(mark);
        surface.style.width = spot[2] + "px";
        surface.style.left = spot[0] + "px";
        surface.style.top = spot[1] + "px";
      }
      const v = 0.68 * soft(0, 0.66, t) + 0.32 * t;
      const hm = small.matches ? 35 : Math.min(50, Math.max(38, f.H * 0.045)),
        detailY = small.matches ? 33 : Math.min(46, Math.max(36, f.H * 0.045));
      surface.style.top = spot[1] + (detailY - hm) * (soft(0.18, 0.73, t) - (f.docked ? 0 : 1)) + "px";
      active = f.which;
      ratio = v;
      paint(surface, active, v);
      const energy = Math.sin(Math.PI * v),
        beam = Math.pow(energy, 3);
      surface.style.transform = "translate(-50%,-50%) scale(" + (1 + 0.18 * beam) + ")";
      surface.style.filter =
        "drop-shadow(0 0 " +
        (6 + 11 * beam) +
        "px " +
        light(active) +
        Math.round(120 * v + 122 * beam)
          .toString(16)
          .padStart(2, "0") +
        ")";
    }
    function settle(i) {
      active = i;
      ratio = i >= 0 ? 1 : 0;
      portal = null;
      spot = null;
      surface.classList.remove("gliding");
      surface.removeAttribute("style");
      mark.append(surface);
      surface.hidden = false;
      image.style.visibility = loaded ? "hidden" : "";
      if (i >= 0) surface.style.filter = "drop-shadow(0 0 6px " + light(i) + "78)";
      paint(surface, i, ratio);
      const other = $("#by img");
      if (other) other.src = i >= 0 ? tints18[i] : emblems[1];
    }
    settle(current);
    return {
      progress,
      settle,
      paint,
      ready,
      light,
      get amount() {
        return ratio;
      },
      get app() {
        return active;
      },
      surface,
    };
  })();
  window.activeGlass = glass18;
  const pulse17 = (() => {
    const layer = document.createElement("canvas"),
      g = layer.getContext("2d"),
      frame = $("#frame");
    layer.id = "logoPulse";
    layer.setAttribute("aria-hidden", "true");
    layer.hidden = true;
    net.after(layer);
    let id = 0,
      live = false,
      t0 = null,
      W,
      H,
      sx,
      sy,
      cx,
      cy,
      source,
      icons,
      mask,
      panels,
      disk,
      dpr,
      unit;
    let handoff = false;
    const ice = "#76cdff",
      white = "#f4feff",
      step = 238,
      launch = 140,
      contact = 836,
      lap = 6 * step,
      duration = contact + lap + 535;
    const mix = (a, b, v) => [blend(a[0], b[0], v), blend(a[1], b[1], v)];
    const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
    function setup() {
      home.classList.add("settled");
      const box = frame.getBoundingClientRect(),
        r = net.getBoundingClientRect();
      W = box.width;
      H = box.height;
      layer.style.cssText =
        "left:" +
        (box.left - r.left) +
        "px;top:" +
        (box.top - r.top) +
        "px;width:" +
        W +
        "px;height:" +
        H +
        "px";
      dpr = Math.min(devicePixelRatio, handheld.matches ? 1.65 : 2.38, Math.sqrt(2350000 / (W * H)));
      layer.width = Math.round(W * dpr);
      layer.height = Math.round(H * dpr);
      g.setTransform(layer.width / W, 0, 0, layer.height / H, 0, 0);
      sx = r.width / 1200;
      sy = r.height / 1200;
      cx = r.left - box.left + r.width / 2;
      cy = r.top - box.top + r.height / 2;
      unit = Math.max(0.64, Math.min(1.5, Math.sqrt(sx * sy) * 2));
      function centerOf(el) {
        const [x, y, w] = mid(el);
        return [x - box.left, y - box.top, w];
      }
      source = centerOf($("#nameplate .sig"));
      icons = nodes.map((n) => centerOf(n.querySelector("img")));
      disk = roundMode;
      panels = nodes.map((_, k) => $("#wing" + k));
      if (disk) mask = new Path2D($("#wing0 path").getAttribute("d"));
      else {
        mask = new Path2D();
        for (const p of $("#wing0 polygon").points) mask.lineTo(p.x, p.y);
        mask.closePath();
      }
    }
    const base = (a, r) => [cx + sx * r * cos(a), cy + sy * r * sin(a)];
    function rim(u) {
      if (disk) return base(-90 + u * 60, 564);
      const k = Math.floor(u),
        f = 2 * (u - k) - 1,
        a = -60 + 60 * k;
      let x = 591 - 137 * Math.abs(f),
        y = 262 * f;
      return [cx + sx * (x * cos(a) - y * sin(a)), cy + sy * (x * sin(a) + y * cos(a))];
    }
    function glow(p, r, col, power, stretch = 1) {
      if (power < 0.003) return;
      g.save();
      g.translate(p[0], p[1]);
      g.scale(1, stretch);
      const grad = g.createRadialGradient(0, 0, 0, 0, 0, r);
      grad.addColorStop(0, col);
      grad.addColorStop(0.2, col + "aa");
      grad.addColorStop(0.51, col + "42");
      grad.addColorStop(1, col + "00");
      g.fillStyle = grad;
      g.globalAlpha = Math.min(1, power);
      g.fillRect(-r, -r, 2 * r, 2 * r);
      g.restore();
    }
    function stroke(list, color, w, power) {
      if (power < 0.004 || list.length < 2) return;
      g.beginPath();
      g.moveTo(list[0][0], list[0][1]);
      for (let k = 1; k < list.length; k++) g.lineTo(list[k][0], list[k][1]);
      g.strokeStyle = color;
      g.lineWidth = w;
      g.globalAlpha = Math.min(1, power);
      g.stroke();
    }
    function flare(p, col, q, sz = 1) {
      if (q < 0.005) return;
      const r = unit * sz;
      glow(p, r * 86, col, q * 0.58);
      glow(p, r * 23, col, q * 0.96);
      glow(p, r * 9, white, q);
      glow(p, r * 73, col, q * 0.56, 0.047);
      glow(p, r * 19, white, q * 0.72, 0.096);
      g.fillStyle = white;
      g.globalAlpha = q;
      g.beginPath();
      g.arc(p[0], p[1], r * 2.5, 0, 2 * Math.PI);
      g.fill();
    }
    function routeLine() {
      const { corner, beyond, adjacent } = chamber.rail();
      const high = H > W / 0.91;
      const tip = rim(0);
      let p = mix(corner, beyond, high ? 0.17 : 0.345);
      if (high && tip[1] <= p[1] + 4) {
        const hinge = mix(corner, adjacent, 0.13);
        return [source, [source[0], source[1] + 22], corner, hinge, tip];
      }
      return [source, [source[0], source[1] + source[2] * 0.47], p, corner, tip];
    }
    function draw(ms) {
      if (!live) return;
      g.clearRect(0, 0, W, H);
      g.lineCap = "round";
      g.lineJoin = "round";
      const t = ms - contact,
        u = t / step,
        gate = 1 - soft(lap + 65, lap + 520, t);
      const path = routeLine(),
        lengths = [0];
      for (let j = 1; j < path.length; j++) lengths.push(lengths[j - 1] + dist(path[j - 1], path[j]));
      function at(a) {
        if (a >= contact) return rim(Math.min(6, (a - contact) / step));
        const v = clamp((a - launch) / (contact - launch));
        const d = lengths.at(-1) * (0.64 * v + 0.36 * soft(0, 1, v));
        for (let j = 1; j < path.length; j++)
          if (d <= lengths[j])
            return mix(
              path[j - 1],
              path[j],
              (d - lengths[j - 1]) / Math.max(0.001, lengths[j] - lengths[j - 1]),
            );
        return rim(0);
      }
      const start = soft(0, 136, ms) * (1 - soft(165, 476, ms));
      const bridge = soft(45, 310, ms) * (1 - soft(contact - 50, contact + 300, ms));
      flare([source[0], source[1] + source[2] * 0.16], ice, start, 1.24);
      if (bridge > 0) {
        stroke(path, ice, 9 * unit, 0.058 * bridge);
        stroke(path, ice, 1.08 * unit, 0.27 * bridge);
        for (let j = 2; j < path.length; j++) {
          const z = 1 - Math.min(1, dist(path[j], at(ms)) / (75 * unit));
          glow(path[j], 94 * unit, ice, (0.08 + 0.3 * z) * bridge);
          glow(path[j], 5 * unit, white, bridge * (0.21 + 0.79 * z));
        }
        const ref = chamber.rail();
        stroke([ref.adjacent, ref.corner, ref.beyond], ice, 0.94, 0.26 * bridge);
      }
      for (let i = 0; i < 6; i++) {
        const delay = t - (i + 0.5) * step;
        const wake = soft(-125, 40, delay),
          energy = wake * (1 - soft(60, 627, delay));
        const pre = (1 - wake) * (handoff ? 1 : soft(0, 310, ms));
        nodes[i].style.opacity = 1 - 0.42 * pre;
        panels[i].style.opacity = 1 - 0.32 * pre;
        if (energy < 0.002) continue;
        const col = apps[i].color,
          point = icons[i],
          R = point[2] * 0.5,
          angle = ang[i],
          pulse = soft(-52, 79, delay) * (1 - soft(80, 533, delay));
        const beam = base(angle, blend(553, 304, soft(-138, 395, delay)));
        g.save();
        g.translate(cx, cy);
        g.scale(sx, sy);
        g.rotate(angle * rad);
        g.clip(mask);
        g.fillStyle = col;
        g.globalAlpha = (day ? 0.23 : 0.165) * energy;
        g.fillRect(0, -300, 602, 600);
        g.lineWidth = 6;
        g.globalAlpha = energy * 0.84;
        g.strokeStyle = col;
        g.stroke(mask);
        g.lineWidth = 2.75;
        g.globalAlpha = energy * 0.95;
        g.strokeStyle = white;
        g.stroke(mask);
        g.setTransform(layer.width / W, 0, 0, layer.height / H, 0, 0);
        glow(beam, 152 * unit, col, 0.53 * energy);
        glow(rim(i + 0.5), 121 * unit, col, 0.44 * energy);
        g.restore();
        if (pulse > 0.002) {
          const ring = R + 4 * unit;
          g.save();
          g.beginPath();
          g.rect(0, 0, W, H);
          g.arc(point[0], point[1], R, 0, Math.PI * 2, true);
          g.clip("evenodd");
          glow(point, 3.42 * R, col, pulse * 0.96);
          const radius = ring + R * 0.67 * soft(17, 553, delay);
          for (const [r, c, w, a] of [
            [radius, col, 1.1, 0.84],
            [ring, col, 6, 0.8],
            [ring, white, 1.64, 0.98],
          ]) {
            g.strokeStyle = c;
            g.lineWidth = w * unit;
            g.globalAlpha = a * pulse;
            g.beginPath();
            g.arc(point[0], point[1], r, 0, 2 * Math.PI);
            g.stroke();
          }
          g.restore();
          const phi = angle + 110 * soft(-30, 500, delay);
          flare([point[0] + ring * cos(phi), point[1] + ring * sin(phi)], col, pulse, 0.49);
        }
      }
      if (ms > launch && gate > 0) {
        const head = at(ms),
          power = soft(launch, launch + 94, ms) * (1 - soft(lap, lap + 208, t));
        const color = t < 0 ? ice : apps[Math.min(5, Math.floor(u))].color;
        for (let j = 0; j < 12; j++) {
          const a = ms - (12 - j) * 38,
            b = a + 38;
          if (b < launch || a > contact + lap) continue;
          const line = Array.from({ length: 6 }, (_, k) =>
            at(blend(Math.max(launch, a), Math.min(contact + lap, b), k / 5)),
          );
          const q = gate * ((j + 1) / 12) ** 1.55;
          const shade =
            b < contact ? ice : apps[Math.max(0, Math.min(5, Math.floor((b - contact) / step)))].color;
          stroke(line, shade, 19 * unit, 0.137 * q);
          stroke(line, shade, 7 * unit, 0.54 * q);
          stroke(line, shade, 3.8 * unit, q);
          stroke(line, white, 1.9 * unit, q);
        }
        flare(head, color, power, 1.12);
        const closing = soft(lap - 95, lap + 45, t) * (1 - soft(lap + 48, lap + 490, t));
        glow(rim(0), 104 * unit, ice, 0.44 * closing);
        glow(rim(0), 70 * unit, white, 0.65 * closing, 0.036);
      }
      g.globalAlpha = 1;
    }
    function clear() {
      if (!live) return;
      cancelAnimationFrame(id);
      live = false;
      frame.classList.remove("pulsing");
      layer.hidden = true;
      layer.width = layer.height = 1;
      [...panels, ...nodes].forEach((el) => el.style.removeProperty("opacity"));
    }
    function tick(now) {
      if (!live) return;
      if (t0 === null) t0 = now;
      if (now - t0 >= duration || still || opening || current >= 0) {
        clear();
        return;
      }
      draw(now - t0);
      id = requestAnimationFrame(tick);
    }
    function begin(fromIntro = false) {
      if (!g || still || opening || current >= 0 || intro16.active || document.hidden) return;
      darken();
      resetCycle();
      window.motion21?.reset();
      window.lens22?.reset();
      setup();
      handoff = fromIntro === true;
      t0 = null;
      live = true;
      layer.hidden = false;
      frame.classList.add("pulsing");
      draw(0);
      id = requestAnimationFrame(tick);
    }
    addEventListener("resize", clear);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clear();
    });
    return {
      clear,
      begin,
      draw,
      get id() {
        return id;
      },
      get active() {
        return live;
      },
      duration,
    };
  })();
  window.light17 = pulse17;
  shineBtn.onclick = pulse17.begin;
  const facets20 = (() => {
    const sheet = document.createElement("canvas"),
      g = sheet.getContext("2d");
    sheet.id = "cut20";
    sheet.setAttribute("aria-hidden", "true");
    net.after(sheet);
    const cells = nodes.map((node, i) => {
      const photo = node.querySelector("img"),
        holder = document.createElement("span"),
        canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      canvas.width = canvas.height = 232;
      holder.className = "crystal20";
      photo.before(holder);
      holder.append(photo, canvas);
      return canvas.getContext("2d");
    });
    let plate,
      loop20 = 0,
      metrics = "",
      disk,
      spread = 1,
      ready = false;
    function fit() {
      if (home.hidden || !home.clientWidth || !home.clientHeight || !g) return;
      const w = home.clientWidth,
        h = home.clientHeight,
        ratio = Math.min(devicePixelRatio, handheld.matches ? 1.75 : 2.35, 1490 / Math.max(w, h)),
        key = [w, h, ratio, roundMode].join("/");
      if (key === metrics) return;
      metrics = key;
      disk = roundMode;
      sheet.width = Math.round(w * ratio * 1.12);
      sheet.height = Math.round(h * ratio * 1.12);
      spread = Math.min(1.55, Math.max(0.88, 600 / Math.sqrt(w * h)));
      if (disk) plate = new Path2D($("#wing0 path").getAttribute("d"));
      else {
        plate = new Path2D();
        for (const p of $("#wing0 polygon").points) plate.lineTo(p.x, p.y);
        plate.closePath();
      }
      ready = true;
    }
    function glow(a, x, y, r, col, q) {
      if (q < 0.004) return;
      const gr = a.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, col);
      gr.addColorStop(0.22, col + "96");
      gr.addColorStop(0.58, col + "2b");
      gr.addColorStop(1, col + "00");
      a.fillStyle = gr;
      a.globalAlpha = q;
      a.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    function strip(a, at, angle, span, col) {
      const x = Math.cos(angle),
        y = Math.sin(angle);
      const p = a.createLinearGradient(x * (at - span), y * (at - span), x * (at + span), y * (at + span));
      for (const [off, c] of [
        [0, col + "00"],
        [0.22, col + "20"],
        [0.42, "#def4ff76"],
        [0.49, "#ffffffdf"],
        [0.53, "#f8ffff9c"],
        [0.68, col + "3a"],
        [1, col + "00"],
      ])
        p.addColorStop(off, c);
      return p;
    }
    function icon(i, x, y, lamp, facing) {
      const a = cells[i],
        tint = apps[i].color,
        th = ang[i] * rad;
      a.setTransform(1, 0, 0, 1, 116, 116);
      a.clearRect(-116, -116, 232, 232);
      const p = lamp.phi + 0.09 * Math.sin(th - lamp.phi),
        v = lamp.strength,
        shine = 0.62 + 0.38 * facing;
      const hot = day ? "#276297" : "#e4fbff";
      a.save();
      a.beginPath();
      a.arc(0, 0, 88.5, 0, TAU);
      a.clip();
      const line = 0.43 + 0.2 * y - 0.1 * x,
        travel = 77 * x - 30 * y - 26 - 14 * Math.cos(th - line);
      a.globalAlpha = (day ? 0.19 : 0.235) * shine;
      a.fillStyle = strip(a, travel, line, 55, tint);
      a.fillRect(-90, -90, 180, 180);
      const dx = Math.cos(p),
        dy = Math.sin(p);
      glow(a, dx * 108, dy * 108, 80, "#ffffff", 0.53 * shine * v);
      glow(a, -dx * 90, -dy * 90, 45, tint, 0.26 * shine * v);
      a.restore();
      a.lineCap = "round";
      for (const [angle, r, light, mul] of [
        [p, 89.6, hot, 0.96],
        [p + Math.PI, 93, tint, 0.57],
      ]) {
        const cx = r * Math.cos(angle),
          cy = r * Math.sin(angle);
        const ring = a.createRadialGradient(cx, cy, 1, cx, cy, 117);
        ring.addColorStop(0, "#ffffff");
        ring.addColorStop(0.23, light);
        ring.addColorStop(0.62, light + "69");
        ring.addColorStop(1, light + "00");
        a.beginPath();
        a.arc(0, 0, r, 0, TAU);
        a.strokeStyle = ring;
        a.lineWidth = 8;
        a.globalAlpha = mul * 0.3 * shine * v;
        a.stroke();
        a.lineWidth = 3.9;
        a.globalAlpha = mul * shine * v;
        a.stroke();
        glow(a, cx, cy, 25, tint, 0.56 * mul * shine * v);
        glow(a, cx, cy, 14, "#ffffff", mul * shine * v);
      }
      a.globalAlpha = 1;
    }
    function outer(phi) {
      if (disk) return [569 * Math.cos(phi), 569 * Math.sin(phi)];
      const k = Math.round(phi / (pi / 3)) * (pi / 3),
        t = Math.tan(phi - k),
        x = 596 / (1 + (Math.abs(t) * 133) / 263),
        y = t * x;
      return [x * Math.cos(k) - y * Math.sin(k), x * Math.sin(k) + y * Math.cos(k)];
    }
    function paint() {
      if (
        !g ||
        home.hidden ||
        current >= 0 ||
        opening ||
        still ||
        document.hidden ||
        root.classList.contains("arriving")
      )
        return;
      if (!ready || roundMode !== disk) fit();
      if (!ready) return;
      const { x, y } = lighting19,
        lamp = lamp20(x, y),
        p = lamp.phi,
        v = lamp.strength;
      const ice = day ? "#447bcc" : "#99e2ff",
        key = day ? "#103e81" : "#f6ffff";
      const oblique = 0.46 + 0.19 * y - 0.08 * x,
        sweep = 467 * x - 158 * y - 137;
      const point = outer(p),
        echo = outer(p + pi),
        amp = day ? 0.84 : 1;
      g.setTransform(sheet.width / 1344, 0, 0, sheet.height / 1344, sheet.width / 2, sheet.height / 2);
      g.clearRect(-672, -672, 1344, 1344);
      g.lineJoin = "round";
      g.lineCap = "round";
      for (let i = 0; i < 6; i++) {
        g.save();
        const facet = window.lens22?.group()[i];
        if (facet) g.transform(facet.s, 0, 0, facet.s, facet.dx, facet.dy);
        const th = ang[i] * rad,
          col = apps[i].color,
          facing = (0.5 + 0.5 * Math.cos(th - p)) ** 5 * v,
          back = (0.5 - 0.5 * Math.cos(th - p)) ** 7 * v;
        icon(i, x, y, lamp, facing);
        const local = oblique - th,
          at = sweep + 21 * Math.sin(th - oblique);
        g.save();
        g.rotate(th);
        g.clip(plate);
        g.fillStyle = strip(g, at, local, 155, col);
        g.globalAlpha = (0.127 + 0.049 * facing) * amp;
        g.fillRect(132, -280, 487, 560);
        glow(g, 560 * Math.cos(p - th), 560 * Math.sin(p - th), 249, col, 0.32 * facing * amp);
        glow(g, 366, 0, 268, col, (0.073 * facing + 0.04 * back) * amp);
        const a = strip(g, at, local, 125, ice);
        g.strokeStyle = a;
        g.globalAlpha = amp * 0.32;
        g.lineWidth = 25 * spread;
        g.stroke(plate);
        g.globalAlpha = amp * 0.93;
        g.lineWidth = 6.8 * spread;
        g.stroke(plate);
        g.restore();
        for (const [loc, intensity, range] of [
          [point, 0.99, 257],
          [echo, 0.57, 201],
        ]) {
          if (!v) continue;
          const dx = loc[0],
            dy = loc[1];
          const rx = dx * Math.cos(th) + dy * Math.sin(th),
            ry = dy * Math.cos(th) - dx * Math.sin(th);
          if (rx < 186 || Math.abs(ry) > range + 270) continue;
          g.save();
          g.rotate(th);
          const highlight = g.createRadialGradient(rx, ry, 2, rx, ry, range);
          highlight.addColorStop(0, "#ffffff");
          highlight.addColorStop(0.19, key);
          highlight.addColorStop(0.44, ice + "d8");
          highlight.addColorStop(0.72, col + "59");
          highlight.addColorStop(1, col + "00");
          g.strokeStyle = highlight;
          g.lineWidth = 15 * spread;
          g.globalAlpha = (day ? 0.29 : 0.205) * intensity * v;
          g.stroke(plate);
          g.lineWidth = (day ? 5 : 4) * spread;
          g.globalAlpha = intensity * v;
          g.stroke(plate);
          g.restore();
        }
        g.restore();
      }
      for (const [a, m] of [
        [point, 1],
        [echo, 0.48],
      ]) {
        if (window.lens22?.camera.amt > 0.1) continue;
        glow(g, ...a, 109, ice, m * 0.37 * v);
        glow(g, ...a, 39, ice, m * 0.66 * v);
        glow(g, ...a, 12 * spread, "#ffffff", m * 0.94 * v);
      }
      g.globalAlpha = 1;
    }
    function update() {
      cancelAnimationFrame(loop20);
      loop20 = requestAnimationFrame(() => {
        fit();
        paint();
      });
    }
    new ResizeObserver(update).observe(home);
    new MutationObserver(update).observe(net, { childList: true });
    new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("visibilitychange", update);
    update();
    return { paint, update };
  })();

  // Optional device tilt and pointer-driven lighting.
  const optic19 = (() => {
    const dlg = $("#lens19"),
      model = $("#model19"),
      large = model.querySelector("canvas"),
      status = $("#lightHelp"),
      toggle = $("#sensor19"),
      reset = $("#cal19"),
      enter = $("#enter19"),
      watch = $("#watch"),
      picks = $("#picks19");

    const touch = matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0;
    const available = !!(window.isSecureContext && window.DeviceOrientationEvent);
    let quick20 = null,
      sensor = false,
      waiting = false,
      zero = null,
      watchdog = 0,
      held = false,
      returnID = 0,
      raf = 0,
      last = 0,
      X = 0,
      Y = 0,
      fav = -1,
      permission = 0;
    const lim = (v) => Math.max(-1, Math.min(1, v));
    function render() {
      facets20.paint();
      if (!opening && !intro16.active) glass18.paint(glass18.surface, glass18.app, glass18.amount);
      if (dlg.open) glass18.paint(large, fav, fav < 0 ? 0 : 1);
    }
    function frame(now) {
      raf = 0;
      if (document.hidden) return;
      budget.sample(now);
      const dt = Math.max(1, Math.min(45, now - last || 16));
      last = now;
      const k = 1 - Math.exp(-dt / (sensor ? 124 : 89));
      lighting19.x += k * (X - lighting19.x);
      lighting19.y += k * (Y - lighting19.y);
      const moving21 = window.motion21?.step(dt, sensor ? lighting19.x : X, sensor ? lighting19.y : Y);
      if (moving21) chamber.resumeMotion();
      if (moving21 || Math.abs(X - lighting19.x) + Math.abs(Y - lighting19.y) > 0.001)
        raf = requestAnimationFrame(frame);
      else {
        lighting19.x = X;
        lighting19.y = Y;
        last = 0;
      }
      render();
    }
    addEventListener("wake21", () => {
      if (!still && !raf && !document.hidden) raf = requestAnimationFrame(frame);
    });
    function aim(x, y) {
      if (still) return;
      X = lim(x);
      Y = lim(y);
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function guide(text) {
      toggle.hidden = !available || still || (!touch && !sensor);
      toggle.disabled = waiting;
      toggle.textContent = sensor
        ? ar
          ? "إيقاف الميلان"
          : "Disable tilt"
        : waiting
          ? ar
            ? "بانتظار الإذن"
            : "Waiting for permission"
          : ar
            ? "تفعيل الميلان"
            : "Enable tilt";
      toggle.setAttribute("aria-pressed", String(sensor));
      if (quick20) {
        quick20.textContent = waiting
          ? ar
            ? "بانتظار الإذن"
            : "Waiting for permission"
          : sensor
            ? ar
              ? "أوقف الميلان"
              : "Tilt off"
            : ar
              ? "فعّل الميلان"
              : "Tilt on";
        quick20.disabled = waiting;
        quick20.setAttribute("aria-pressed", String(sensor));
      }
      reset.hidden = !sensor;
      status.textContent =
        text ||
        (still
          ? ar
            ? "الحركة متوقفة. شغّلها من أعلى الصفحة لتجربة الانعكاس."
            : "Resume motion at the top of the page to see reflections."
          : sensor
            ? ar
              ? "أمِل جهازك قليلًا. يستمر التفاعل عند الرجوع إلى الصفحة."
              : "Tilt gently. Reflections stay active when you return."
            : touch
              ? available
                ? ar
                  ? "اسحب فوق الزجاج أو فعّل الميلان وأمسك الجهاز بالوضع المريح لك."
                  : "Drag across the glass or enable tilt while holding your device comfortably."
                : ar
                  ? "اسحب فوق الزجاج لتغيير الإضاءة. الميلان غير متاح على هذا الجهاز."
                  : "Drag to move the light. Tilt is unavailable on this device."
              : ar
                ? "حرّك الماوس ببطء من طرف إلى آخر، أو استخدم مفاتيح الأسهم فوق الشعار."
                : "Move your pointer slowly or focus the logo and use the arrow keys.");
    }
    function neutral() {
      window.motion21?.reset();
      X = Y = lighting19.x = lighting19.y = 0;
      cancelAnimationFrame(raf);
      raf = last = 0;
      render();
    }
    function off(message) {
      ++permission;
      clearTimeout(watchdog);
      removeEventListener("deviceorientation", read);

      waiting = sensor = false;
      zero = null;
      if (still || document.hidden) neutral();
      else aim(0, 0);
      guide(message);
    }
    function calibrate() {
      zero = null;
      aim(0, 0);
      guide(ar ? "ثبّت الجهاز لحظة في وضع مريح." : "Hold your device steady for a moment.");
      clearTimeout(watchdog);
      watchdog = setTimeout(() => {
        if (sensor && !zero)
          off(
            ar
              ? "ما وصلت قراءة من الجهاز. جرّب السحب فوق الزجاج."
              : "No tilt reading received. Try dragging across the glass.",
          );
      }, 3600);
    }
    function receive(x, y, z) {
      if (!sensor || still || document.hidden || ![x, y, z].every(Number.isFinite)) return;
      const a = ((screen.orientation?.angle ?? window.orientation ?? 0) * Math.PI) / 180,
        c = Math.cos(a),
        s = Math.sin(a);
      const u = x * c + y * s,
        v = y * c - x * s;
      if (!zero) {
        zero = [u, v, z];
        clearTimeout(watchdog);
        guide();
        return;
      }
      const horizontal = Math.asin(lim(u)) - Math.asin(lim(zero[0]));
      const vertical = Math.atan2(v * zero[2] - z * zero[1], v * zero[1] + z * zero[2]);
      const damp = (a) => Math.tanh(3.25 * Math.sign(a) * Math.max(0, Math.abs(a) - 0.012));
      if (!held) aim(damp(horizontal), damp(vertical));
    }
    function read(e) {
      if (!Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) return;
      const b = (e.beta * Math.PI) / 180,
        g = (e.gamma * Math.PI) / 180;
      receive(Math.sin(g) * Math.cos(b), Math.sin(b), Math.cos(g) * Math.cos(b));
    }
    toggle.onclick = async () => {
      if (sensor) {
        off();
        return;
      }
      if (still || !available || waiting) return;
      const seq = ++permission;
      waiting = true;
      guide(
        ar
          ? "السماح بالميلان اختياري. القراءات تبقى على جهازك."
          : "Tilt is optional. Readings stay on your device.",
      );
      try {
        if (typeof DeviceOrientationEvent.requestPermission === "function") {
          const choice = await DeviceOrientationEvent.requestPermission();
          if (seq !== permission) return;
          if (choice !== "granted") {
            off(
              ar
                ? "ما تم السماح بالميلان. تقدر تسحب فوق الزجاج."
                : "Permission denied. Drag across the glass instead.",
            );
            return;
          }
        }
        if (seq !== permission) return;
        sensor = true;
        waiting = false;
        calibrate();
        addEventListener("deviceorientation", read, { passive: true });
      } catch {
        off(
          ar
            ? "الميلان غير متاح حاليًا. تقدر تسحب فوق الزجاج."
            : "Tilt is unavailable. Try dragging across the glass.",
        );
      }
    };
    reset.onclick = calibrate;
    addEventListener("orientationchange", () => {
      if (sensor) calibrate();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) off();
      else render();
    });
    addEventListener("pagehide", () => off());
    function stopCheck() {
      if (still) off();
      else guide();
    }
    $("#pause").addEventListener("click", stopCheck);
    reduced.addEventListener("change", stopCheck);
    function point(e) {
      if (still || !e.isPrimary || intro16.active || zoom.open) return;
      if (e.pointerType === "mouse" && sensor) return;
      const touchInput = e.pointerType !== "mouse";
      if (touchInput && dlg.open && !model.contains(e.target)) return;
      if (touchInput && sensor && !dlg.open) return;
      if (touchInput && !dlg.open && !home.contains(e.target)) return;
      clearTimeout(returnID);
      if (touchInput) held = true;
      const box = dlg.open
        ? model.getBoundingClientRect()
        : { left: 0, top: 0, width: innerWidth, height: innerHeight };
      aim((2 * (e.clientX - box.left)) / box.width - 1, (2 * (e.clientY - box.top)) / box.height - 1);
    }
    document.addEventListener("pointermove", point, { passive: true });
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType !== "mouse") point(e);
      },
      { passive: true },
    );
    function release() {
      if (!held) return;
      held = false;
    }
    document.addEventListener("pointerup", (e) => {
      if (e.pointerType !== "mouse") release();
    });
    document.addEventListener("pointercancel", release);
    model.onkeydown = (e) => {
      if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home"].includes(e.key) || still) return;
      e.preventDefault();
      if (e.key === "Home") aim(0, 0);
      else
        aim(
          X + (e.key === "ArrowLeft" ? -0.24 : e.key === "ArrowRight" ? 0.24 : 0),
          Y + (e.key === "ArrowUp" ? -0.24 : e.key === "ArrowDown" ? 0.24 : 0),
        );
    };
    watch.classList.add("lensKey");
    watch.title = ar ? "عدسة الشعار" : "Glass lens";
    watch.setAttribute("aria-label", watch.title);
    watch.innerHTML = ar
      ? '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.55" fill="none" aria-hidden="true"><path d="M10 3 17 7V15L10 19 3 15V7Z M16 16 22 22M7 11h6M10 8v6" stroke-linecap="round"/></svg>عدسة الشعار'
      : '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.55" fill="none" aria-hidden="true"><path d="M10 3 17 7V15L10 19 3 15V7Z M16 16 22 22M7 11h6M10 8v6" stroke-linecap="round"/></svg>Glass lens';
    const name = (i) => (i < 0 ? (ar ? "الرئيسية" : "Home") : apps[i].name);
    for (let i = -1; i < 6; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.title = name(i);
      b.setAttribute("aria-label", name(i));
      b.innerHTML = '<img loading="lazy" alt="" src="' + (i < 0 ? emblems[1] : apps[i].img) + '">';
      b.onclick = () => pick(i);
      picks.append(b);
    }
    function pick(i) {
      fav = i;
      dlg.style.setProperty("--shine", glass18.light(i));
      $("#which19").textContent = name(i);
      enter.textContent =
        i === current
          ? ar
            ? "العودة للصفحة"
            : "Return"
          : i < 0
            ? ar
              ? "عرض الرئيسية"
              : "Go home"
            : ar
              ? "عرض التطبيق"
              : "View app";
      [...picks.children].forEach((b, j) => b.setAttribute("aria-pressed", String(j === i + 1)));
      render();
    }
    function open() {
      if (dlg.open || intro16.active || opening) return;
      darken();
      clearTimeout(cycle);
      dlg.showModal();
      $("#name19").focus({ preventScroll: true });
      pick(current);
      guide();
      if (!sensor) aim(0, 0);
    }
    watch.onclick = open;
    $("#close19").onclick = () => dlg.close();
    dlg.onclose = () => {
      if (!sensor) aim(0, 0);
      resetCycle();
    };
    enter.onclick = () => {
      dlg.close();
      if (fav !== current) {
        if (current < 0 && fav >= 0) showcase(fav);
        navigate(fav < 0 ? "home" : apps[fav].key);
      }
    };
    addEventListener("popstate", () => {
      if (dlg.open) dlg.close();
    });
    glass18.ready.then(render);
    let origin20 = null,
      move20 = false,
      ignore20 = 0;
    if (available && touch) {
      quick20 = document.createElement("button");
      quick20.id = "quick20";
      quick20.type = "button";
      quick20.onclick = () => {
        toggle.onclick();
      };
      shineBtn.before(quick20);
      shineBtn.classList.add("limited20");
      guide();
    }
    home.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "mouse" || !e.isPrimary || center.contains(e.target) || still) return;
        origin20 = [e.clientX, e.clientY];
        move20 = false;
        ignore20 = 0;
      },
      { passive: true },
    );
    home.addEventListener(
      "pointermove",
      (e) => {
        if (origin20 && e.isPrimary && Math.hypot(origin20[0] - e.clientX, origin20[1] - e.clientY) > 9)
          move20 = true;
      },
      { passive: true },
    );
    function drop20() {
      if (origin20 && move20) ignore20 = performance.now() + 470;
      origin20 = null;
      move20 = false;
    }
    document.addEventListener("pointerup", drop20, true);
    document.addEventListener("pointercancel", drop20, true);
    home.addEventListener(
      "click",
      (e) => {
        if (e.detail && performance.now() < ignore20) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true,
    );
    return {
      render,
      open,
      pick,
      off,
      get sensor() {
        return sensor;
      },
    };
  })();

  // Layered parallax for the phone, edges and background.
  const depth21 = (() => {
    const make = (id, parent, kind = "div") => {
      const el = document.createElement(kind);
      el.id = id;
      parent.append(el);
      return el;
    };
    const view = make("view21", home),
      stage = make("stage21", view),
      edge = make("edge21", stage, "canvas"),
      g = edge.getContext("2d");
    edge.setAttribute("aria-hidden", "true");
    stage.append(net, $("#cut20"), $("#logoPulse"), center);
    const labels = make("labels21", stage);
    labels.append(...nodes);
    const rig = make("phone21", center);
    phone.before(rig);
    const sides = Array.from({ length: 7 }, () => {
      const side = document.createElement("i");
      side.className = "side21";
      side.setAttribute("aria-hidden", "true");
      rig.append(side);
      return side;
    });
    rig.append(phone);

    $("#shineBtn").setAttribute("aria-label", ar ? "أعد النبضة" : "Replay light");
    let active = false,
      w = 0,
      h = 0,
      D = 0,
      span = 0,
      depth = 0,
      phoneZ = 0,
      change = 0,
      last = "";
    const axes = Array.from({ length: 3 }, () => ({ x: 0, y: 0 })),
      bg = { x: 0, y: 0 };

    function slab() {
      if (!g || !w || !h) return;
      const sx = edge.width / 1296,
        sy = edge.height / 1296;
      g.setTransform(sx, 0, 0, sy, edge.width / 2, edge.height / 2);
      g.clearRect(-648, -648, 1296, 1296);
      const mask = new Path2D();
      if (roundMode) mask.addPath(new Path2D($("#wing0 path").getAttribute("d")));
      else {
        for (const q of $("#wing0 polygon").points) mask.lineTo(q.x, q.y);
        mask.closePath();
      }
      for (let j = 0; j < 6; j++) {
        g.save();
        g.rotate(ang[j] * rad);
        g.fillStyle = day ? "#a2b3d0" : "#081022";
        g.fill(mask);
        const rim = g.createLinearGradient(500, -270, 490, 270);
        for (const [off, col] of [
          [0, "#6384a4"],
          [0.12, "#233953"],
          [0.34, apps[j].color],
          [0.65, "#1e3755"],
          [0.95, "#789abd"],
          [1, "#d6efff"],
        ])
          rim.addColorStop(off, col);
        g.lineWidth = 6.8;
        g.globalAlpha = 0.79;
        g.strokeStyle = rim;
        g.stroke(mask);
        g.restore();
      }
    }
    function size() {
      if (home.hidden || !home.clientWidth || !home.clientHeight) return;
      const key = [home.clientWidth, home.clientHeight, roundMode, day, devicePixelRatio].join("-");
      if (last === key) return;
      last = key;
      w = home.clientWidth;
      h = home.clientHeight;
      span = Math.min(w, h);
      D = Math.max(830, 1.92 * Math.max(w, h));
      depth = span * 0.046;
      phoneZ = span * 0.18;
      view.style.perspective = D + "px";
      const r = Math.min(devicePixelRatio, handheld.matches ? 1.6 : 2, 1270 / Math.max(w, h));
      edge.width = Math.round(w * r * 1.08);
      edge.height = Math.round(h * r * 1.08);
      const z = span * 0.024;
      edge.style.transform = "translateZ(-" + z + "px) scale(" + (1 + z / D) + ")";
      sides.forEach(
        (el, j) => (el.style.transform = "translateZ(-" + (7 - j) * Math.min(1.8, span * 0.0027) + "px)"),
      );
      slab();
      apply(1);
    }
    function apply(fade = 1) {
      if (!span) return;
      const [sky, body, front] = axes;
      const x = body.x * fade,
        y = body.y * fade,
        u = front.x * fade,
        v = front.y * fade;
      bg.x = sky.x * fade;
      bg.y = sky.y * fade;
      $("#selector").style.translate = small.matches
        ? "none"
        : span * u * 0.008 + "px " + span * Math.max(0, v) * 0.016 + "px";
      const compact = small.matches,
        rx = -y * (compact ? 3.1 : 3.45),
        ry = x * (compact ? 3.8 : 4.35);
      const sx = span * x * (compact ? 0.012 : 0.017),
        sy = span * y * (compact ? 0.014 : 0.015);
      const intensity = Math.min(1, Math.hypot(x, y) + Math.hypot(u, v) * 0.43);
      if (intensity < 0.0007) {
        stage.style.transform = "none";
        labels.style.transform = "none";
        rig.style.transform = "none";
        edge.style.opacity = "0";
        rig.style.setProperty("--sheen21", "0");
        center.style.transform = "";
        return;
      }
      stage.style.transform =
        "translate3d(" + sx + "px," + sy + "px,0) rotateY(" + ry + "deg) rotateX(" + rx + "deg)";
      edge.style.opacity = Math.min(0.95, intensity * 2);
      const z = depth * Math.min(1, intensity * 4);
      labels.style.transform = "translateZ(" + z + "px) scale(" + (1 - z / D) + ")";
      const lift = phoneZ * Math.min(1, intensity * 3),
        px = (u * 0.021 - x * 0.004) * span,
        py = (v * 0.016 - y * 0.004) * span;
      center.style.transform = "translate(-50%,-50%) translateZ(" + z + "px) scale(" + (1 - z / D) + ")";
      const extra = lift - z,
        sc = (D - lift) / (D - z);
      rig.style.transform =
        "translate3d(" +
        px +
        "px," +
        py +
        "px," +
        extra +
        "px) rotateY(" +
        u * 4.35 +
        "deg) rotateX(" +
        -v * 3.15 +
        "deg) scale(" +
        sc +
        ")";
      rig.style.setProperty("--catch21", 51 - 43 * u + 16 * v + "%");
      rig.style.setProperty("--sheen21", String(intensity * 0.77));
    }
    function reset() {
      active = false;
      for (const p of axes) p.x = p.y = 0;
      apply();
      chamber.refresh();
    }
    function step(dt, tgtX, tgtY) {
      if (
        still ||
        document.hidden ||
        current >= 0 ||
        opening ||
        intro16.active ||
        $("#frame").classList.contains("pulsing") ||
        zoom.open ||
        $("#lens19").open
      ) {
        if (!opening && axes.some((a) => a.x || a.y)) reset();
        return false;
      }
      const tx = tgtX,
        ty = tgtY;
      let farther = false;
      for (let j = 0; j < 3; j++) {
        const p = axes[j],
          k = 1 - Math.exp(-dt / [260, 139, 88][j]);
        p.x += (tx - p.x) * k;
        p.y += (ty - p.y) * k;
        if (Math.abs(tx - p.x) + Math.abs(ty - p.y) > 0.0007) farther = true;
        else {
          p.x = tx;
          p.y = ty;
        }
      }
      active = farther;
      apply();
      return farther;
    }
    function wake() {
      if (!home.hidden) {
        size();
        window.dispatchEvent(new Event("wake21"));
      }
    }
    new MutationObserver(wake).observe($("#frame"), { attributes: true, attributeFilter: ["class"] });
    new ResizeObserver(wake).observe(home);
    new MutationObserver(wake).observe(net, { childList: true });
    new MutationObserver(() => {
      if (!opening && !currentIsApp()) wake();
    }).observe(root, { attributes: true, attributeFilter: ["class"] });
    function currentIsApp() {
      return current >= 0;
    }
    new MutationObserver(wake).observe($("#lens19"), { attributes: true, attributeFilter: ["open"] });
    size();
    return {
      bg,
      apply,
      step,
      reset,
      wake,
      get active() {
        return active;
      },
    };
  })();
  window.motion21 = depth21;

  // Move the camera towards the segment under the pointer.
  const lens22 = (() => {
    const view = $("#view21"),
      base = $("#edge21"),
      sky = $("#pattern canvas"),
      ns = "http://www.w3.org/2000/svg";
    const make = (tag, props, par) => {
      const el = document.createElementNS(ns, tag);
      for (let a in props) el.setAttribute(a, props[a]);
      par.append(el);
      return el;
    };
    let group = [],
      weights = nodes.map(() => 0),
      goal = -1,
      lock = -1,
      handle = 0,
      stamp = 0,
      touchID = null,
      releaseTimer = 0,
      timeout = 0,
      idx = 0,
      pauseUntil = 0;
    const camera = { amt: 0, x: 0, y: 0 };
    function build() {
      group = nodes.map((n, i) => {
        const rib = $("#wing" + i),
          par = rib.parentElement,
          base = rib.querySelector(roundMode ? "path" : "polygon"),
          a = ang[i] * rad;
        const holder = make("g", { class: "wing22" }, par);
        const root = make("g", { class: "lip22", transform: "rotate(" + ang[i] + ")" }, holder);
        const layer = (p, k) => {
          const l = base.cloneNode(false);
          for (const key in p) l.setAttribute(key, p[key]);
          k.append(l);
          return l;
        };
        const shadow = layer({ fill: "#020615", stroke: "#000616", "stroke-width": 14, opacity: 0.34 }, root);
        const depth = Array.from({ length: 6 }, (_, j) =>
          layer(
            {
              fill: day ? "#86abd3" : "#0a1528",
              stroke: ["#3a4965", apps[i].color, "#142944", "#5e7a94", "#cadfff", apps[i].color][j],
              "stroke-width": 4,
              opacity: [0.8, 0.68, 1, 0.85, 0.95, 0.85][j],
            },
            root,
          ),
        );
        holder.append(rib);
        const top = make("g", { transform: "rotate(" + ang[i] + ")", "pointer-events": "none" }, holder);
        layer(
          {
            fill: apps[i].color,
            "fill-opacity": day ? 0.09 : 0.12,
            stroke: apps[i].color,
            "stroke-width": 6,
            "stroke-opacity": 0.73,
          },
          top,
        );
        layer({ fill: "none", stroke: day ? "#fff" : "#ecfbff", "stroke-width": 1.8 }, top);
        const pts = [
          [0, 0],
          [140, 0],
          [0, 140],
          [-140, 0],
          [0, -140],
        ].map(([x, y]) =>
          make(
            "circle",
            {
              cx: Math.cos(a) * (roundMode ? 434 : 379) + x,
              cy: Math.sin(a) * (roundMode ? 434 : 379) + y,
              r: 0.05,
              fill: "transparent",
              "pointer-events": "none",
            },
            holder,
          ),
        );
        n.onpointermove = n.onpointerleave = rib.onpointermove = rib.onpointerleave = null;
        n.onfocus = () => {
          if (n.matches(":focus-visible") && !opening && current < 0) choose(i);
        };
        n.onblur = () => {
          if (goal === i && !opening && lock < 0) choose(-1);
        };
        n.ondragstart = () => false;
        return {
          n,
          holder,
          rib,
          root,
          shadow,
          depth,
          top,
          pts,
          u: Math.cos(a),
          v: Math.sin(a),
          ox: parseFloat(n.style.getPropertyValue("--x")) / 100 - 0.5,
          oy: parseFloat(n.style.getPropertyValue("--y")) / 100 - 0.5,
          s: 1,
          dx: 0,
          dy: 0,
        };
      });
      paint();
    }
    function environment(amount) {
      if (!sky) return;
      const { amt, x, y } = camera;
      sky.style.transform =
        amt && amount
          ? "scale(" +
            (1 + 0.053 * amt * amount) +
            ") translate(" +
            -x * 1.45 * amount +
            "%," +
            -y * 1.49 * amount +
            "%)"
          : "";
    }
    function paint() {
      const compact = small.matches,
        w = home.clientWidth,
        h = home.clientHeight;
      const pose = weights.map((f) => soft(0, 1, f));
      let x = 0,
        y = 0,
        sum = 0;
      group.forEach(({ u, v }, i) => {
        x += u * pose[i];
        y += v * pose[i];
        sum += pose[i];
      });
      const all = Math.min(sum, 1);
      camera.amt = all;
      camera.x = x;
      camera.y = y;
      const pan = compact ? (roundMode ? 0.063 : 0.077) : 0.069;
      view.style.transform = all
        ? "perspective(" +
          Math.max(920, w * 2.55) +
          "px) translate3d(" +
          -w * pan * x +
          "px," +
          -h * (compact ? 0.056 : 0.061) * y +
          "px,0) rotateY(" +
          -x * 3.5 +
          "deg) rotateX(" +
          y * 3.3 +
          "deg)"
        : "";
      base.style.visibility = all > 0.01 ? "hidden" : "";
      center.style.scale = all ? String(1 - all * (compact ? (roundMode ? 0.108 : 0.196) : 0.128)) : "";
      center.style.translate = all ? x * w * (compact ? 0.001 : 0.006) + "px " + y * h * 0.009 + "px" : "";
      center.style.opacity = all ? String(1 - 0.19 * all) : "";
      const dock = $("#selector");
      dock.style.opacity = all ? String(1 - soft(0.02, 0.76, all)) : "";
      dock.style.pointerEvents = all > 0.4 ? "none" : "";
      environment(1);
      for (let i = 0; i < 6; i++) {
        const o = group[i],
          { n, holder, root, depth, shadow, top, u, v, ox, oy } = o,
          front = pose[i],
          rest = Math.max(0, all - front);
        const mobileX = compact && !roundMode;
        const s = 1 + (compact ? 0.08 : 0.128) * front - (mobileX ? 0.17 : 0.117) * rest;
        const lift = front * (compact ? 19 : 30) + rest * (mobileX ? 1 : 10);
        const dx = u * lift,
          dy = v * lift - (compact ? 5 : 11) * front;
        o.s = s;
        o.dx = dx;
        o.dy = dy;
        holder.setAttribute("transform", "matrix(" + s + " 0 0 " + s + " " + dx + " " + dy + ")");
        holder.style.opacity = rest ? 1 - rest * (day ? 0.33 : 0.45) : "";
        root.style.opacity = top.style.opacity = front;
        root.style.visibility = front ? "visible" : "hidden";
        if (front) {
          const m = compact ? 13 : 20;
          shadow.setAttribute("transform", "translate(" + (-m - 8 + v * 21) + " " + u * 21 + ")");
          depth.forEach((el, j) =>
            el.setAttribute(
              "transform",
              "translate(" + ((-m + v * 10) * (6 - j)) / 6 + " " + (u * 10 * (6 - j)) / 6 + ")",
            ),
          );
        }
        n.style.transform = all
          ? "translate(-50%,-50%) translate(" +
            w * (dx / 1200 + ox * (s - 1)) +
            "px," +
            h * (dy / 1200 + oy * (s - 1)) +
            "px) scale(" +
            (1 + front * 0.155 - rest * 0.086) +
            ")"
          : "";
        n.style.opacity = rest ? 1 - rest * 0.24 : "";
      }
    }
    function ready() {
      return (
        !opening &&
        current < 0 &&
        !home.hidden &&
        !document.hidden &&
        !intro16.active &&
        !zoom.open &&
        !$("#lens19").open
      );
    }
    function tick(dt) {
      let busy = false;
      const k = dt / (lock >= 0 ? 76 : goal < 0 ? 168 : 118),
        factor = 1 - Math.exp(-k);
      for (let i = 0; i < 6; i++) {
        let aim = i === goal ? 1 : 0;
        weights[i] += factor * (aim - weights[i]);
        if (Math.abs(aim - weights[i]) < 0.002) weights[i] = aim;
        else busy = true;
      }
      paint();
      return busy;
    }
    function loop22(t) {
      handle = 0;
      if (opening || current >= 0) return;
      if (!ready() || still) {
        reset();
        return;
      }
      const moving = tick(stamp ? Math.max(1, Math.min(55, t - stamp)) : 16);
      stamp = t;
      facets20.paint();
      if (moving) handle = requestAnimationFrame(loop22);
      else stamp = 0;
    }
    function choose(i) {
      if (!ready() || lock >= 0) return;
      if (still) {
        if (hovered !== i) focusWing(i);
        return;
      }
      if (goal === i) return;
      if (i >= 0) {
        darken();
        home.classList.add("settled");
      }
      goal = i;
      focusWing(i);
      if (i >= 0) {
        const o = group[i];
        if (!o.holder.matches(":active")) o.holder.parentElement.append(o.holder);
      }
      if (!handle) {
        stamp = 0;
        handle = requestAnimationFrame(loop22);
      }
    }
    function reset() {
      clearTimeout(timeout);
      clearTimeout(releaseTimer);
      cancelAnimationFrame(handle);
      handle = stamp = 0;
      goal = lock = -1;
      touchID = null;
      weights.fill(0);
      paint();
      if (hovered >= 0) focusWing(-1);
    }
    function enter(i) {
      if (!ready() || lock >= 0) return;
      if (still) {
        navigate(apps[i].key);
        return;
      }
      clearTimeout(releaseTimer);
      clearTimeout(timeout);
      choose(i);
      lock = i;
      clearTimeout(cycle);
      const wait = weights[i] > 0.86 ? 0 : Math.round(92 + 157 * (1 - weights[i]));
      const open = () => {
        if (!ready() || lock !== i) {
          reset();
          return;
        }
        navigate(apps[i].key);
      };
      if (wait) timeout = setTimeout(open, wait);
      else open();
    }
    function pick(e) {
      if (!ready() || lock >= 0 || (pulse17.active && e.type !== "pointerdown")) return;
      if (e.pointerType !== "mouse" && e.pointerId !== touchID) return;
      if (e.pointerType === "mouse" && e.timeStamp < pauseUntil) return;
      const target = e.pointerType === "mouse" ? e.target : document.elementFromPoint(e.clientX, e.clientY);
      if (!target || center.contains(target) || target.closest("header,footer,dialog")) {
        choose(-1);
        return;
      }
      const hit = target.closest(".rib,.node");
      let j = hit ? group.findIndex((o) => o.rib === hit || o.n === hit) : -1;
      if (j < 0) {
        let b = home.getBoundingClientRect(),
          u = (e.clientX - b.left) / b.width - 0.5,
          v = (e.clientY - b.top) / b.height - 0.5;
        const r = Math.hypot(u, v),
          a = Math.atan2(v, u);
        const closest = Math.round((a * 3) / pi),
          z = (closest + 7) % 6;
        if (
          r > (roundMode ? 0.224 : 0.138) &&
          r < (roundMode ? 0.523 : 0.51) &&
          Math.abs(a - (closest * pi) / 3) < 0.519
        )
          j = z;
      }
      if (j >= 0 || goal >= 0) {
        clearTimeout(releaseTimer);
        choose(j);
      }
    }
    const pointer = (e) => {
      if (e.pointerType === "mouse") {
        if (e.movementX === 0 && e.movementY === 0 && e.isTrusted && e.type === "pointermove" && goal >= 0)
          return;
      }
      pick(e);
    };
    document.addEventListener("pointermove", pointer, { passive: true });
    home.addEventListener(
      "pointerdown",
      (e) => {
        if (!e.isPrimary || center.contains(e.target) || !ready()) return;
        touchID = e.pointerId;
        clearTimeout(releaseTimer);
        pick(e);
      },
      { passive: true },
    );
    function release(e) {
      if (e.pointerId !== touchID) return;
      touchID = null;
      if (e.pointerType === "mouse") return;
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => {
        if (lock < 0) choose(-1);
      }, 1200);
    }
    document.addEventListener("pointerup", release);
    document.addEventListener("pointercancel", release);
    document.documentElement.addEventListener("pointerleave", () => {
      if (lock < 0) choose(-1);
    });
    nodes.forEach((n, i) =>
      n.addEventListener("click", (e) => {
        if (still || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
        e.preventDefault();
        enter(i);
      }),
    );
    home.addEventListener("click", (e) => {
      if (
        e.defaultPrevented ||
        !e.detail ||
        goal < 0 ||
        lock >= 0 ||
        center.contains(e.target) ||
        e.target.closest(".node,.rib") ||
        !ready() ||
        still
      )
        return;
      const r = home.getBoundingClientRect();
      const u = (e.clientX - r.left) / r.width - 0.5,
        v = (e.clientY - r.top) / r.height - 0.5;
      if (
        Math.hypot(u, v) < (roundMode ? 0.508 : 0.498) &&
        u * group[goal].u + v * group[goal].v > (roundMode ? 0.235 : 0.174)
      )
        enter(goal);
    });
    caption.onclick = () => enter(featured);
    function sample(i) {
      if (!group[i]?.pts[0].isConnected) return null;
      const [c, r, d, l, u] = group[i].pts.map((el) => mid(el));
      if ((!c[0] && !c[1]) || r[0] === l[0]) return null;
      return {
        x: c[0],
        y: c[1],
        basis: [r[0] - l[0], l[1] - r[1], u[0] - d[0], d[1] - u[1]].map((v) => (v * 1200) / 280),
      };
    }

    new MutationObserver(() => {
      reset();
      build();
    }).observe(net, { childList: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && !opening) reset();
    });
    $("#pause").addEventListener("click", () => {
      if (!opening) reset();
    });
    addEventListener("resize", () => {
      if (!opening && current < 0) reset();
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]") && !opening && current < 0) reset();
    });
    for (const el of [$("#lens19")])
      el.addEventListener("toggle", () => {
        if (el.open && !opening) reset();
      });
    for (const el of [$("#shape"), $("#mode"), shineBtn])
      el.addEventListener(
        "click",
        () => {
          if (!opening) reset();
        },
        true,
      );
    build();
    return {
      sample,
      environment,
      choose,
      enter,
      group: () => group,
      reset,
      tick,
      get camera() {
        return camera;
      },
      get active() {
        return goal;
      },
      get frozen() {
        return lock >= 0;
      },
    };
  })();
  window.lens22 = lens22;

  systemTheme.addEventListener("change", (e) => {
    if (read("theme")) return;
    day = !e.matches;
    updateTheme(day);
    map();
    if (current >= 0) art(current);
  });
  if (current < 0 && !still) {
    intro16.begin();
    if (!intro16.active) warmHome();
  }
};
