window.SA = window.SA || {};

SA.order = ['sshift','latansa','filed','dufaat','dabta','phonespace'];
SA.mail = 'support@saud.im';

SA.factKeys = {
  version: { en: 'Version', ar: 'الإصدار' },
  device: { en: 'Device', ar: 'الجهاز' },
  needs: { en: 'Needs', ar: 'يتطلب' },
  langs: { en: 'Languages', ar: 'اللغات' },
  account: { en: 'Account', ar: 'الحساب' },
  data: { en: 'Your data', ar: 'بياناتك' },
  formats: { en: 'Converts', ar: 'يحوّل' }
};

SA.apps = {
  sshift: {
    name: { en: 'SShift', ar: 'SShift' },
    kind: { en: 'Shift calendar', ar: 'تقويم المناوبات' },
    q: { en: 'When’s my next day off', ar: 'متى إجازتي الجاية' },
    desc: {
      en: 'Plan work, rest, training, and leave in a calendar built around the reality of shift life.',
      ar: 'خطّط العمل والراحة والتدريب والإجازة في تقويم مبني على واقع حياة الورديات.'
    },
    keeps: {
      en: 'Optional iCloud sync and backups. A safety copy is saved to iCloud when available before restoring.',
      ar: 'المزامنة والنسخ اختياريان. قبل الاستعادة تُحفظ نسخة أمان في iCloud إن توفّر.'
    },
    store: 'https://apps.apple.com/app/apple-store/id6751362215?pt=128075273&ct=saudim-sshift&mt=8',
    icon: '/assets/studio/Day.svg',
    small: '/assets/studio/Day.svg',
    version: '6.0',
    facts: [
      ['device', { en: 'iPhone', ar: 'آيفون' }],
      ['langs', { en: 'Arabic and English', ar: 'العربية والإنجليزية' }],
      ['account', { en: 'None needed', ar: 'لا يحتاج حساباً' }]
    ],
    lead: 'calendar',
    shots: {'calendar': {'alt': {'ar': 'تقويم SShift 6.0 يعرض أيام الدوام والإجازات', 'en': 'SShift 6.0 calendar showing a shift or a day off'}, 'ar': ['/assets/studio/campaign/ar/02-annual.jpg', '/assets/studio/campaign/ar/01-work.jpg'], 'en': ['/assets/studio/campaign/02-annual.jpg', '/assets/studio/campaign/01-work.jpg']}, 'dashboard': {'alt': {'ar': 'ملخص الشهر في SShift 6.0', 'en': 'Your month in SShift 6.0'}, 'ar': ['/assets/studio/shift6/ar-day-dashboard.jpg', '/assets/studio/shift6/ar-night-dashboard.jpg'], 'en': ['/assets/studio/shift6/en-day-dashboard.jpg', '/assets/studio/shift6/en-night-dashboard.jpg']}, 'day': {'alt': {'ar': 'تعديل يوم في SShift 6.0', 'en': 'Editing a day in SShift 6.0'}, 'ar': ['/assets/studio/shift6/ar-day-edit.jpg', '/assets/studio/shift6/ar-night-edit.jpg'], 'en': ['/assets/studio/shift6/en-day-edit.jpg', '/assets/studio/shift6/en-night-edit.jpg']}, 'share': {'alt': {'ar': 'خيارات التصدير في SShift 6.0', 'en': 'Export options in SShift 6.0'}, 'ar': ['/assets/studio/shift6/ar-day-share.jpg', '/assets/studio/shift6/ar-night-share.jpg'], 'en': ['/assets/studio/shift6/en-day-share.jpg', '/assets/studio/shift6/en-night-share.jpg']}, 'settings': {'diagram': 'reminder'}, 'backup': {'diagram': 'sync'}, 'appearance': {'alt': {'ar': 'تقويم SShift 6.0 يعرض أيام الدوام والإجازات', 'en': 'SShift 6.0 calendar showing a shift or a day off'}, 'ar': ['/assets/studio/campaign/ar/02-annual.jpg', '/assets/studio/campaign/ar/01-work.jpg'], 'en': ['/assets/studio/campaign/02-annual.jpg', '/assets/studio/campaign/01-work.jpg']}},
    more: [
      {
        q: { en: 'What did this month add up to', ar: 'كيف طلع شهري' },
        a: {
          en: 'The dashboard totals your work, rest, training and leave, and tells you what comes next.',
          ar: 'لوحة الملخص تجمع لك أيام العمل والراحة والتدريب والإجازة، وتعرض ما يأتي بعدها.'
        },
        shot: 'dashboard'
      },
      {
        q: { en: 'What kind of leave was that', ar: 'أي إجازة كانت ذاك اليوم' },
        a: {
          en: 'Every kind of day keeps its own name and colour: work, rest, training, annual, sick and more. Tap a day to change it or leave a note.',
          ar: 'كل نوع يوم له اسمه ولونه: عمل وراحة وتدريب وإجازة سنوية ومرضية وغيرها. اضغط على اليوم لتعديله أو لكتابة ملاحظة.'
        },
        shot: 'day'
      },
      {
        q: { en: 'Can I send it to my family', ar: 'أقدر أرسله لأهلي' },
        a: {
          en: 'Share a month or a year as an image, export a PDF in Arabic or English, or add your shifts to Apple Calendar.',
          ar: 'شارك الشهر أو السنة كصورة، أو صدّر ملف PDF بالعربية أو الإنجليزية، أو أضف مناوباتك إلى تقويم Apple.'
        },
        shot: 'calendar'
      },
      {
        q: { en: 'Will it warn me before a shift', ar: 'ينبّهني قبل الدوام' },
        a: {
          en: 'Choose which kinds of day should remind you, and how far ahead.',
          ar: 'اختر أنواع المناوبات التي تريد تنبيهاً عنها، وقبلها بكم.'
        },
        shot: 'settings'
      },
      {
        q: { en: 'What if I change phones', ar: 'ولو غيّرت جوالي' },
        a: {
          en: 'Save a backup and restore it on the new one. You can also turn on iCloud sync between iPhones you link.',
          ar: 'احفظ نسخة احتياطية واسترجعها على الجهاز الجديد. وتقدر تفعّل مزامنة iCloud بين الهواتف التي تربطها.'
        },
        shot: 'settings'
      },
      {
        q: { en: 'Is it easy on the eyes at 3 am', ar: 'مريح للعين آخر الليل' },
        a: {
          en: 'Pick light, dark, or whatever your iPhone is set to. The colours keep their meaning in each.',
          ar: 'اختر الفاتح أو الداكن أو مظهر جهازك، والألوان تحتفظ بمعناها في كل مظهر.'
        },
        shot: 'appearance'
      }
    ]
  },

  dabta: {
    name: { en: 'Dabta', ar: 'ضبطة' },
    kind: { en: 'Monthly budget', ar: 'ميزانية الشهر' },
    q: { en: 'How much is left after the bills', ar: 'كم يبقى لي بعد الفواتير' },
    desc: {
      en: 'Set up your income and obligations once. Each month carries over, closes in about two minutes and shows what’s left.',
      ar: 'سجّل دخلك والتزاماتك مرة واحدة، وكل شهر ينتقل معك، وتقفّله في دقيقتين تقريباً وتشوف كم باقي لك.'
    },
    keeps: {
      en: 'Private, on your phone.',
      ar: 'خاص بك وعلى جوالك.'
    },
    store: 'https://apps.apple.com/app/apple-store/id6824462416?pt=128075273&ct=saudim-dabta&mt=8',
    icon: '/dabta/assets/icon-dabta.png',
    small: '/assets/product-cinema-v2/icon-dabta-192.png',
    version: '1.1.0',
    facts: [
      ['needs', { en: 'iOS 26 or later', ar: 'iOS 26 أو أحدث' }],
      ['langs', { en: 'Arabic and English', ar: 'العربية والإنجليزية' }],
      ['data', { en: 'On your phone', ar: 'على جوالك' }]
    ],
    lead: 'month',
    drawn: {
      en: 'Drawn from the sample month on the app’s public page. Not a screenshot.',
      ar: 'رسم مأخوذ من الشهر التجريبي في صفحة التطبيق، وليس لقطة شاشة.'
    },
    shots: {
      month: { draw: 'month', alt: { en: 'A sample April: AED 3,777 remaining, AED 368 a day for 12 days', ar: 'شهر أبريل للتجربة: باقي 3,777 درهماً، و368 درهماً في اليوم لمدة 12 يوماً' } },
      payday: { draw: 'payday', alt: { en: 'Choosing when your salary arrives', ar: 'اختيار موعد نزول الراتب' } },
      carry: { draw: 'carry', alt: { en: 'Confirming last month’s amounts in a new month', ar: 'تأكيد مبالغ الشهر الماضي في الشهر الجديد' } },
      setup: { draw: 'setup', alt: { en: 'Ticking what you have each month', ar: 'التأشير على بنود كل شهر' } }
    },
    more: [
      {
        q: { en: 'When does my month start', ar: 'متى يبدأ شهري' },
        a: {
          en: 'On payday. Choose a set day, the last day, the last working day, or a date that changes. Your month runs from one salary to the next, so the numbers match the money you have.',
          ar: 'من يوم راتبك. اختر يوماً محدداً، أو آخر يوم بالشهر، أو آخر يوم عمل، أو تاريخاً يتغير. شهرك يمتد من راتب إلى الراتب اللي بعده، فتطابق الأرقام الفلوس اللي معك.'
        },
        shot: 'payday'
      },
      {
        q: { en: 'What do I need to enter', ar: 'شو أحتاج أكتب' },
        a: {
          en: 'Tick what you have each month, such as salary, rent, bills and family support, then enter the amounts on one screen. Anything missing can be added under your own name for it.',
          ar: 'أشّر على اللي عندك كل شهر، مثل الراتب والإيجار والفواتير ودعم الأهل، واكتب المبالغ في شاشة واحدة. وأي بند ناقص أضفه بالاسم اللي تختاره.'
        },
        shot: 'setup'
      },
      {
        q: { en: 'Do I type it all again next month', ar: 'أكتب كل شي من جديد الشهر الجاي' },
        a: {
          en: 'No. The new month opens with your items and last amounts. Confirm the fixed ones in one tap and change what’s different.',
          ar: 'لا. الشهر الجديد يفتح ببنودك وآخر مبالغها. أكّد الثابتة بضغطة، وعدّل اللي تغيّر.'
        },
        shot: 'carry'
      },
      {
        q: { en: 'What about rent I pay twice a year', ar: 'والإيجار اللي أدفعه مرتين في السنة' },
        a: {
          en: 'Any payment that isn’t monthly turns into a small set-aside each month, so the month it falls due holds no surprise.',
          ar: 'أي دفعة غير شهرية تتحول إلى حصة تجنيب صغيرة كل شهر، فلا يفاجئك شهر استحقاقها.'
        },
        shot: 'month'
      },
      {
        q: { en: 'When do my instalments stop', ar: 'متى تخلص أقساطي' },
        a: {
          en: 'Each plan ends on its own after its last payment. You don’t have to remember to remove it.',
          ar: 'خطة التقسيط تنتهي وحدها بعد آخر دفعة، من غير ما تتذكر تشيلها.'
        },
        shot: 'month'
      }
    ]
  },

  dufaat: {
    name: { en: 'Dufaat', ar: 'دُفعات' },
    kind: { en: 'Installment tracker', ar: 'تتبّع الأقساط' },
    q: { en: 'How much do I still owe', ar: 'كم باقي عليّ' },
    desc: {
      en: 'Plan personal installments, record what you have paid, and keep the proof beside it. Dufaat organizes your record; it never moves money.',
      ar: 'خطّط أقساطك الشخصية وسجّل ما دفعته واحفظ الإثبات إلى جانبه. ينظّم دُفعات سجلّك، ولا يحرّك المال أبداً.'
    },
    keeps: {
      en: 'No account and no cloud. Its App Store label says Data Not Collected.',
      ar: 'لا حساب ولا سحابة. وبطاقته في App Store: «لا تُجمع بيانات».'
    },
    store: 'https://apps.apple.com/app/apple-store/id6780440703?pt=128075273&ct=saudim-dufaat&mt=8',
    icon: '/dufaat/assets/icon-dufaat.png',
    small: '/assets/product-cinema-v2/icon-dufaat-192.png',
    version: '2.4.0',
    facts: [
      ['device', { en: 'iPhone and iPad', ar: 'آيفون وآيباد' }],
      ['langs', { en: 'Arabic and English', ar: 'العربية والإنجليزية' }],
      ['account', { en: 'None', ar: 'بدون حساب' }]
    ],
    lead: 'plan',
    shots: {
      plan: { en: [null, '/dufaat/assets/screenshots/plan-detail.jpg'], alt: { en: 'A plan in Dufaat with paid and pending payments in order', ar: 'خطة في دُفعات بدفعات مسدّدة ومعلّقة بالترتيب' } },
      soon: { en: [null, '/dufaat/assets/screenshots/pay-soon-2-2.jpg'], alt: { en: 'Pay Soon in Dufaat', ar: 'قسم «للتسديد» في دُفعات' } },
      outlook: { en: [null, '/dufaat/assets/screenshots/financial-outlook-2-2.jpg'], alt: { en: 'The financial outlook in Dufaat Plus', ar: 'النظرة المالية في دُفعات Plus' } },
      pdf: { en: [null, '/dufaat/assets/screenshots/pdf-studio-2-2.jpg'], alt: { en: 'PDF Studio in Dufaat Plus', ar: 'استوديو PDF في دُفعات Plus' } },
      settings: { en: [null, '/dufaat/assets/screenshots/settings-2-2.jpg'], alt: { en: 'Dufaat settings with App Lock', ar: 'إعدادات دُفعات وفيها قفل التطبيق' } }
    },
    more: [
      {
        q: { en: 'What’s due before payday', ar: 'شو لازم أسدّد قبل الراتب' },
        a: {
          en: 'Pay Soon keeps short-term amounts apart from long plans, and shows what is paid, due and overdue.',
          ar: 'قسم «للتسديد» يفصل المبالغ القصيرة عن الخطط الطويلة، ويعرض المدفوع والمستحق والمتأخر.'
        },
        shot: 'soon'
      },
      {
        q: { en: 'Where did I put the receipt', ar: 'وين حطّيت الإيصال' },
        a: {
          en: 'Beside its payment. Attach a photo or a PDF, paste a transfer reference, or share a PDF receipt straight to Dufaat.',
          ar: 'بجانب دفعته. أرفق صورة أو PDF، أو الصق مرجع التحويل، أو شارك إيصال الـPDF مباشرةً مع دُفعات.'
        },
        shot: 'plan'
      },
      {
        q: { en: 'What do the next 90 days look like', ar: 'وكيف التسعين يوم الجاية' },
        a: {
          en: 'Dufaat Plus adds a 30, 60 and 90-day outlook, PDF Studio and smart reminders. It is a one-time purchase.',
          ar: 'يضيف دُفعات Plus نظرة مالية لـ30 و60 و90 يوماً، واستوديو PDF، وتنبيهات ذكية، بشراء مرة واحدة.'
        },
        shot: 'outlook'
      },
      {
        q: { en: 'Can I hand someone a statement', ar: 'أقدر أطلّع كشف' },
        a: {
          en: 'Export a PDF statement for the period you choose, with your payment proofs attached in the same file.',
          ar: 'صدّر كشف PDF للفترة التي تختارها، ومعه إثباتات الدفع في الملف نفسه.'
        },
        shot: 'pdf'
      },
      {
        q: { en: 'Can anyone else open it', ar: 'يقدر غيري يفتحه' },
        a: {
          en: 'Lock it with Face ID, Touch ID or your passcode. There is no sign-in, and nothing is uploaded.',
          ar: 'اقفله بـFace ID أو Touch ID أو رمز الجهاز. لا تسجيل دخول، ولا يُرفع أي شيء.'
        },
        shot: 'settings'
      }
    ]
  },

  latansa: {
    name: { en: 'La Tansa', ar: 'لا تنسى' },
    kind: { en: 'Medication and appointment reminders', ar: 'تذكير الأدوية ومواعيد الطبيب' },
    q: { en: 'Did Dad take his medicine', ar: 'الوالد أخذ دواه' },
    desc: {
      en: 'Reminders for medication times and doctor’s appointments, for you and for those you care for, with a photo of the medicine itself.',
      ar: 'تذكير بمواعيد الأدوية ومواعيد الطبيب، لك ولمن تهتم بهم، ومعه صورة الدواء نفسه.'
    },
    keeps: {
      en: 'No accounts. Everything stays on your phone.',
      ar: 'لا حسابات، وكل شيء يبقى على هاتفك.'
    },
    store: 'https://apps.apple.com/app/apple-store/id6842928574?pt=128075273&ct=saudim-latansa&mt=8',
    icon: '/latansa/assets/icon-latansa.png',
    small: '/assets/product-cinema-v2/icon-latansa-192.png',
    version: '1.1',
    facts: [
      ['device', { en: 'iPhone, iOS 16 or later', ar: 'آيفون، iOS 16 أو أحدث' }],
      ['langs', { en: 'Arabic and English', ar: 'العربية والإنجليزية' }],
      ['account', { en: 'None', ar: 'بدون حساب' }]
    ],
    lead: 'today',
    shots: {
      today: {
        en: ['/latansa/assets/screenshots/en/today.jpg', '/latansa/assets/screenshots/en/night.jpg'],
        ar: ['/latansa/assets/screenshots/ar/today.jpg', '/latansa/assets/screenshots/ar/night.jpg'],
        alt: { en: 'Today in La Tansa, with the medicine due now', ar: 'شاشة «اليوم» في لا تنسى وفيها الدواء الذي حان وقته' }
      },
      dose: {
        en: ['/latansa/assets/screenshots/en/dose.jpg', null], ar: ['/latansa/assets/screenshots/ar/dose.jpg', null],
        alt: { en: 'One dose open, with a large photo of the package', ar: 'جرعة مفتوحة ومعها صورة كبيرة للعلبة' }
      },
      family: {
        en: ['/latansa/assets/screenshots/en/family.jpg', null], ar: ['/latansa/assets/screenshots/ar/family.jpg', null],
        alt: { en: 'Several people in one La Tansa', ar: 'أكثر من شخص في لا تنسى' }
      },
      appointment: {
        en: ['/latansa/assets/screenshots/en/appointment.jpg', null], ar: ['/latansa/assets/screenshots/ar/appointment.jpg', null],
        alt: { en: 'Adding a doctor’s appointment', ar: 'إضافة موعد طبيب' }
      },
      pdf: {
        en: ['/latansa/assets/screenshots/en/pdf.jpg', null], ar: ['/latansa/assets/screenshots/ar/pdf.jpg', null],
        alt: { en: 'A monthly record as a PDF', ar: 'سجل الشهر كملف PDF' }
      }
    },
    more: [
      {
        q: { en: 'What’s due right now', ar: 'شو وقته الحين' },
        a: {
          en: 'Today shows what is due on one card, then what comes next. The rest of the day folds away, so a long list stays a short screen.',
          ar: 'شاشة «اليوم» تعرض ما حان وقته في بطاقة واحدة، ثم ما يأتي بعده. وباقي اليوم مطويّ، فتبقى الشاشة قصيرة.'
        },
        shot: 'today'
      },
      {
        q: { en: 'Is this the right box', ar: 'هذي العلبة الصح' },
        a: {
          en: 'Tap the reminder and the medicine opens: a large photo of the package, the name you know it by, the amount, and one button.',
          ar: 'اضغط على التذكير فيفتح الدواء: صورة كبيرة للعلبة، والاسم الذي تعرفه به، والكمية، وزر واحد.'
        },
        shot: 'dose'
      },
      {
        q: { en: 'Whose medicine is it', ar: 'هذا دواء مين' },
        a: {
          en: 'Each person has a name and a colour, and their name is on every reminder, so no one’s medication is mistaken for another’s.',
          ar: 'لكل شخص اسم ولون، واسمه على كل تذكير، فلا يختلط دواء أحد بدواء غيره.'
        },
        shot: 'family'
      },
      {
        q: { en: 'When’s the next appointment', ar: 'متى الموعد الجاي' },
        a: {
          en: 'Type it, or paste the hospital’s message and check the date it reads. The reminder comes two or three days before, on the day, or both.',
          ar: 'اكتبه، أو الصق رسالة المستشفى وراجع التاريخ المقروء منها. يصلك التذكير قبل الموعد بيومين أو ثلاثة، أو في يومه، أو الاثنين.'
        },
        shot: 'appointment'
      },
      {
        q: { en: 'What do I show the doctor', ar: 'شو أعطي الدكتور' },
        a: {
          en: 'A record for each month, as a PDF in Arabic or English, made on your phone. It shows what you recorded, nothing more.',
          ar: 'سجل لكل شهر، كملف PDF بالعربية أو الإنجليزية، يُصنع على هاتفك. يعرض ما سجّلته أنت، لا أكثر.'
        },
        shot: 'pdf'
      }
    ]
  },

  filed: {
    name: { en: 'Filed', ar: 'Filed' },
    kind: { en: 'PDF library', ar: 'مكتبة PDF' },
    q: { en: 'Where did I save that PDF', ar: 'وين حفظت ذاك الملف' },
    desc: {
      en: 'Scan and organize documents on your iPhone. Sign a copy by hand and keep the original in the same folder.',
      ar: 'امسح أوراقك ورتّب ملفات PDF على آيفونك. وقّع نسخة بخط يدك واحتفظ بالأصل في المجلد نفسه.'
    },
    keeps: {
      en: 'Your library is kept on the device.',
      ar: 'مكتبتك محفوظة على الجهاز.'
    },
    store: 'https://apps.apple.com/app/apple-store/id6781196551?pt=128075273&ct=saudim-filed&mt=8',
    icon: '/filed/assets/app-icon.png',
    small: '/filed/assets/app-icon.png',
    version: '1.0.3',
    facts: [
      ['device', { en: 'iPhone', ar: 'آيفون' }],
      ['langs', { en: 'Arabic and English', ar: 'العربية والإنجليزية' }],
      ['data', { en: 'On your device', ar: 'على جهازك' }]
    ],
    lead: 'folders',
    shots: {
      folders: {
        en: ['/filed/assets/showcase/en/folders.webp', '/filed/assets/showcase/en/night.webp'],
        ar: ['/filed/assets/showcase/ar/folders.webp', '/filed/assets/showcase/ar/night.webp'],
        alt: { en: 'The Filed library with six coloured folders', ar: 'مكتبة Filed وفيها ستة مجلدات ملوّنة' }
      },
      filters: {
        en: [null, '/filed/assets/showcase/en/filters.webp'], ar: [null, '/filed/assets/showcase/ar/filters.webp'],
        alt: { en: 'Filtering a folder by tag in Filed', ar: 'تصفية مجلد حسب الوسم في Filed' }
      },
      invoice: {
        en: ['/filed/assets/showcase/en/invoice.webp', null], ar: ['/filed/assets/showcase/ar/invoice.webp', null],
        alt: { en: 'Reading an invoice in Filed', ar: 'قراءة فاتورة في Filed' }
      },
      signature: {
        en: ['/filed/assets/showcase/en/signature.webp', null], ar: ['/filed/assets/showcase/ar/signature.webp', null],
        alt: { en: 'Drawing a signature in Filed', ar: 'رسم توقيع في Filed' }
      }
    },
    more: [
      {
        q: { en: 'How do I get paper in here', ar: 'كيف أدخّل الورق هنا' },
        a: {
          en: 'Scan it with your iPhone, or bring a PDF in from Files or another app. Filed keeps its own copy.',
          ar: 'امسحه بآيفونك، أو أدخل ملف PDF من «الملفات» أو من تطبيق آخر. ويحتفظ Filed بنسخته.'
        },
        shot: 'folders'
      },
      {
        q: { en: 'Which ones are urgent', ar: 'أي ملف مستعجل' },
        a: {
          en: 'Tag files Paid, Review, Signed or Urgent, then filter a folder down to one of them.',
          ar: 'ضع وسماً على الملف، مثل مدفوع أو مراجعة أو موقّع أو عاجل، ثم صفِّ المجلد على وسم واحد.'
        },
        shot: 'filters'
      },
      {
        q: { en: 'Can I read it properly', ar: 'أقدر أقراه براحة' },
        a: {
          en: 'It opens full screen. Pinch to zoom, move through the pages, or jump by thumbnail.',
          ar: 'يفتح بملء الشاشة. كبّر بإصبعين، وتنقّل بين الصفحات، أو اختر من المصغّرات.'
        },
        shot: 'invoice'
      },
      {
        q: { en: 'Will signing change the original', ar: 'التوقيع يغيّر الأصل' },
        a: {
          en: 'No. Draw your signature, choose its ink, place it and save. You get a separate signed copy in the same folder.',
          ar: 'لا. ارسم توقيعك واختر حبره وضعه على الصفحة واحفظ، فتحصل على نسخة موقّعة منفصلة في المجلد نفسه.'
        },
        shot: 'signature'
      },
      {
        q: { en: 'How do I send three at once', ar: 'كيف أرسل ثلاثة مرة وحدة' },
        a: {
          en: 'Select one PDF or several and use the iOS Share Sheet, or export them to Files.',
          ar: 'اختر ملفاً أو عدة ملفات وشاركها من ورقة المشاركة في iOS، أو صدّرها إلى «الملفات».'
        },
        shot: 'folders'
      }
    ]
  },

  phonespace: {
    name: { en: 'PhoneSpace', ar: 'PhoneSpace' },
    kind: { en: 'Storage cleaner', ar: 'منظّف التخزين' },
    q: { en: 'What’s taking up all my space', ar: 'شو ماخذ مساحة جوالي' },
    desc: {
      en: 'A storage cleaner that helps you understand and review what occupies your iPhone. You decide what happens next.',
      ar: 'منظّف تخزين يساعدك على فهم ومراجعة ما يشغل آيفونك. وأنت من يقرر الخطوة التالية.'
    },
    keeps: {
      en: 'Processing stays on the iPhone.',
      ar: 'تبقى المعالجة على الآيفون.'
    },
    store: 'https://apps.apple.com/app/apple-store/id6765632161?pt=128075273&ct=saudim-phonespace&mt=8',
    icon: '/assets/icon-phonespace.png',
    small: '/assets/product-cinema-v2/icon-phonespace-192.png',
    version: '1.2.2',
    facts: [
      ['device', { en: 'iPhone', ar: 'آيفون' }],
      ['data', { en: 'Processed on your device', ar: 'تُعالج على جهازك' }],
      ['formats', { en: 'JPG, PNG, HEIC, AVIF, MP4, MOV', ar: 'JPG وPNG وHEIC وAVIF وMP4 وMOV' }]
    ],
    lead: 'home',
    shots: {
      home: {
        en: ['/phonespace/assets/screenshots/home-light.jpg', '/phonespace/assets/screenshots/home-dark.jpg'],
        alt: { en: 'PhoneSpace home, with sizes for each category', ar: 'الشاشة الرئيسية في PhoneSpace وفيها حجم كل فئة' }
      },
      resize: { en: ['/phonespace/assets/screenshots/resize.jpg', null], alt: { en: 'Choosing a smaller size in PhoneSpace', ar: 'اختيار حجم أصغر في PhoneSpace' } },
      photos: { en: ['/phonespace/assets/screenshots/convert-photos.jpg', null], alt: { en: 'Converting photos in PhoneSpace', ar: 'تحويل الصور في PhoneSpace' } },
      videos: { en: ['/phonespace/assets/screenshots/convert-videos.jpg', null], alt: { en: 'Converting videos in PhoneSpace', ar: 'تحويل الفيديوهات في PhoneSpace' } }
    },
    more: [
      {
        q: { en: 'Which of these photos are copies', ar: 'أي الصور مكررة' },
        a: {
          en: 'Similar photos, duplicates, screenshots and large files each get their own list. It can select the copies for you, and marks the ones that need a second look.',
          ar: 'الصور المتشابهة والمكررة ولقطات الشاشة والملفات الكبيرة، كل منها في قائمة. ويقدر يحدّد لك النسخ، ويعلّم على ما يحتاج مراجعة منك.'
        },
        shot: 'home'
      },
      {
        q: { en: 'Can I make it smaller instead', ar: 'أقدر أصغّر حجمه بدل ما أحذفه' },
        a: {
          en: 'Choose the size you want and see the result before you start. When a file can’t go smaller, it says so.',
          ar: 'اختر الحجم الذي تريده وشاهد النتيجة قبل أن تبدأ. وإذا ما ينفع يصغر أكثر، يقول لك.'
        },
        shot: 'resize'
      },
      {
        q: { en: 'Why won’t they open my photo', ar: 'ليش الصورة ما تفتح عندهم' },
        a: {
          en: 'It may be the format. Convert photos to JPG, PNG, HEIC or AVIF, at full resolution, without leaving the iPhone.',
          ar: 'يمكن السبب الصيغة. حوّل الصور إلى JPG أو PNG أو HEIC أو AVIF بدقتها الكاملة، من غير ما تغادر الآيفون.'
        },
        shot: 'photos'
      },
      {
        q: { en: 'And videos', ar: 'والفيديوهات' },
        a: {
          en: 'MP4 or MOV, keeping their original quality and resolution.',
          ar: 'إلى MP4 أو MOV، مع الحفاظ على الجودة والدقة الأصلية.'
        },
        shot: 'videos'
      },
      {
        q: { en: 'Will it delete something I want', ar: 'بيحذف شي أحتاجه' },
        a: {
          en: 'Nothing happens until you choose. Photos then go through Apple’s own confirmation, and contacts cleanup keeps a backup you can restore.',
          ar: 'لا شيء يحدث قبل أن تختار. ثم يمر حذف الصور بتأكيد نظام آبل، وتنظيف جهات الاتصال يحتفظ بنسخة تقدر تسترجعها.'
        },
        shot: 'home'
      }
    ]
  }
};

SA.ui = {
  en: {
    q: '?',
    skip: 'Skip to content', brand: 'Saud Apps', homeLabel: 'Saud Apps, home',
    apps: 'Apps', updates: 'Updates', about: 'About', support: 'Support', legal: 'Privacy and terms',
    menu: 'Menu', close: 'Close', dark: 'Dark mode',
    langShort: 'ع', langLong: 'اقرأ الموقع بالعربية', other: 'ar',
    h1: 'Six iPhone apps for everyday questions',
    sub: 'Six iPhone apps by Saud Abdulla. Pick a question to see its answer.',
    see: 'See how', store: 'App Store', storeOn: n => `${n} on the App Store, opens in a new tab`,
    pick: 'Choose a question', pause: 'Pause the questions', play: 'Play the questions',
    flip: 'The same question, from the other side.', flipBtn: 'اقرأها بالعربية',
    moreAbout: n => `More about ${n}`,
    dataQ: 'And where does my data go', dataA: 'On your iPhone by default.',
    dataS: 'See how each app handles your data, including iCloud in SShift.',
    newQ: 'What’s new lately', newAll: 'All updates',
    whoQ: 'Who makes these', whoA: 'Saud Abdulla.', whoMore: 'About Saud',
    footQ: 'Got a small question of your own', footA: 'Send it to me.',
    copy: '© ' + new Date().getFullYear() + ' Saud Apps',
    ask: 'Try it yourself', moreQ: 'More small questions', newIn: 'What’s new', version: 'Version',
    allOf: n => `All ${n} updates`,
    stuckQ: 'Something not working', stuckA: 'Write to me. I usually reply within 24 to 48 hours.',
    stuckHelp: 'Common topics', docs: 'Privacy and terms', next: 'Next question', mail: 'Email',
    updTitle: 'What’s new', updSub: 'New features and small fixes in each app.', all: 'All', filter: 'Show updates for',
    first: 'The first release.', noNotes: 'No notes for this version.', onlyOther: 'These notes were published in English only.',
    failed: 'The release notes didn’t load.', retry: 'Try again', loading: 'Loading the release notes…',
    aboutTitle: 'About', aboutName: 'Saud Abdulla',
    aboutLead: 'I build small iPhone apps for things I do every day.',
    aboutBody: [
      'I like starting with a small question. When’s my next day off? Where did I save that PDF? How much is left after the bills? Each one has a place in the apps I build.',
      'Saud Apps is where I share them. I learn by experimenting, use AI tools along the way and care about keeping each app simple and private.'
    ],
    aboutApps: 'The six so far',
    supTitle: 'Need a hand', supLead: 'We’re happy to help.', supTime: 'Usually 24–48 hours', supEmail: 'Email us', supTopics: 'Common topics',
    supOther: 'For the other apps, email is the quickest way to an answer.',
    legTitle: 'Privacy and terms', legLead: 'Privacy policies for all six apps and terms where available.',
    privacy: 'Privacy Policy', terms: 'Terms of Use',
    sampleNote: 'Sample'
  },
  ar: {
    q: '؟',
    skip: 'تخطَّ إلى المحتوى', brand: 'تطبيقات سعود', homeLabel: 'تطبيقات سعود، الرئيسية',
    apps: 'التطبيقات', updates: 'التحديثات', about: 'عن المطوّر', support: 'الدعم', legal: 'الخصوصية والشروط',
    menu: 'القائمة', close: 'إغلاق', dark: 'المظهر الداكن',
    langShort: 'EN', langLong: 'Read the site in English', other: 'en',
    h1: 'ستة تطبيقات آيفون لأسئلتك اليومية',
    sub: 'ستة تطبيقات للآيفون من سعود عبدالله. اختر سؤالاً وشوف جوابه.',
    see: 'شوف كيف', store: 'App Store', storeOn: n => `${n} في App Store، يفتح في نافذة جديدة`,
    pick: 'اختر سؤالاً', pause: 'أوقف تبديل الأسئلة', play: 'شغّل تبديل الأسئلة',
    flip: 'السؤال نفسه، من الجهة الثانية.', flipBtn: 'Read it in English',
    moreAbout: n => `المزيد عن ${n}`,
    dataQ: 'وبياناتي وين تروح', dataA: 'على الآيفون بشكل افتراضي.',
    dataS: 'اكتشف كيف يتعامل كل تطبيق مع بياناتك، بما فيها ميزات iCloud في SShift.',
    newQ: 'شو الجديد', newAll: 'كل التحديثات',
    whoQ: 'ومن يطوّرها', whoA: 'سعود عبدالله.', whoMore: 'عن سعود',
    footQ: 'عندك سؤال صغير ثاني', footA: 'أرسله لي.',
    copy: '© ' + new Date().getFullYear() + ' تطبيقات سعود',
    ask: 'جرّب بنفسك', moreQ: 'أسئلة صغيرة ثانية', newIn: 'الجديد', version: 'الإصدار',
    allOf: n => `كل تحديثات ${n}`,
    stuckQ: 'شي ما يشتغل', stuckA: 'راسلني. أرد عادةً خلال 24 إلى 48 ساعة.',
    stuckHelp: 'المواضيع الشائعة', docs: 'الخصوصية والشروط', next: 'السؤال التالي', mail: 'البريد',
    updTitle: 'شو الجديد', updSub: 'مزايا جديدة وتحسينات صغيرة في كل تطبيق.', all: 'الكل', filter: 'اعرض تحديثات',
    first: 'الإصدار الأول.', noNotes: 'لا توجد ملاحظات لهذا الإصدار.', onlyOther: 'نُشرت هذه الملاحظات بالإنجليزية فقط.',
    failed: 'تعذّر تحميل ملاحظات الإصدارات.', retry: 'إعادة المحاولة', loading: 'جارٍ تحميل ملاحظات الإصدارات…',
    aboutTitle: 'عن المطوّر', aboutName: 'سعود عبدالله',
    aboutLead: 'أطوّر تطبيقات صغيرة للآيفون، لأشياء أحتاجها كل يوم.',
    aboutBody: [
      'مرّة أبغي أعرف متى إجازتي الجاية، ومرّة أدوّر على مستند، أو أحسب كم يبقى لي بعد الفواتير. من هالتفاصيل الصغيرة تبدأ مشاريعي.',
      'هنا في Saud Apps أشارككم هالمشاريع. أتعلّم بالتجربة وأستعين بأدوات الذكاء الاصطناعي، وأحرص إن كل تطبيق يكون بسيط ويحترم خصوصيتكم.'
    ],
    aboutApps: 'الستة حتى الآن',
    supTitle: 'تحتاج مساعدة', supLead: 'نحن هنا للمساعدة.', supTime: 'عادةً 24–48 ساعة', supEmail: 'راسلنا', supTopics: 'المواضيع الشائعة',
    supOther: 'لبقية التطبيقات، البريد أسرع طريق للجواب.',
    legTitle: 'الخصوصية والشروط', legLead: 'سياسات الخصوصية للتطبيقات الستة وشروط الاستخدام حيث تتوفر.',
    privacy: 'سياسة الخصوصية', terms: 'شروط الاستخدام',
    sampleNote: 'للتجربة'
  }
};


SA.legal=SA.order.map(app=>({app,docs:app==='sshift'?['privacy']:['privacy','terms']}));
SA.apps.sshift.more[2].shot='share';
SA.apps.sshift.more[4].shot='backup';
