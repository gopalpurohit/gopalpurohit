/**
 * Jyotish Margdarshan - Interactive JavaScript
 * Astrologer: Pandit Gopal Purohit (Gopal)
 * Profile and contact details are loaded from profile.json.
 * Supports both default Hindi (lang="hi") and English (lang="en") pages.
 */

function isHindiPage() {
  return (document.documentElement.lang || '').toLowerCase().startsWith('hi');
}

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initLiveHours();
  initRashiExplorer();
  initNumerologyCalculator();
  initBookingForms();
  initReviewSystem();
  initFaqAccordion();
});

/* ==========================================================================
   1. HEADER SCROLL & ACTIVE NAVIGATION
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
    const isOpen = drawer.classList.contains('open');
    toggleBtn.innerHTML = isOpen ? '✕' : '☰';
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.innerHTML = '☰';
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================================================
   3. LIVE BUSINESS HOURS STATUS
   ========================================================================== */
function initLiveHours() {
  const statusPills = document.querySelectorAll('.live-status-pill');
  if (!statusPills.length) return;

  function checkStatus() {
    // Current IST Time calculation
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const ist = new Date(utc + (3600000 * 5.5)); // IST is UTC + 5:30

    const hours = ist.getHours();
    const minutes = ist.getMinutes();
    const currentMins = hours * 60 + minutes;

    // Monday to Sunday (All 7 Days): 9:00 AM (540 mins) to 7:00 PM (1140 mins) IST
    const isOpenHours = currentMins >= 540 && currentMins < 1140;
    const hindi = isHindiPage();

    let isOpen = false;
    let label = '';

    if (isOpenHours) {
      isOpen = true;
      label = hindi ? '🟢 अभी खुला है • उपलब्ध' : '🟢 Open Now • Available';
    } else {
      isOpen = false;
      label = hindi ? '🟠 अभी बंद है • सुबह 9:00 AM खुलता है' : '🟠 Closed Now • Opens 9:00 AM';
    }

    statusPills.forEach(pill => {
      pill.textContent = label;
      if (isOpen) {
        pill.classList.remove('closed');
      } else {
        pill.classList.add('closed');
      }
    });
  }

  checkStatus();
  setInterval(checkStatus, 60000); // Check every minute
}

/* ==========================================================================
   4. INTERACTIVE RASHI / ZODIAC EXPLORER
   ========================================================================== */
const rashiData = {
  mesh: {
    nameEn: "Mesh (Aries)",
    nameHi: "मेष राशि",
    symbol: "♈",
    planet: "Mangal (Mars)",
    element: "Fire (अग्नि)",
    gemstone: "Red Coral (मूंगा)",
    luckyNum: "9, 1",
    advice: "Today brings dynamic energy and leadership confidence. Avoid hasty financial decisions in business dealings. Chanting Hanuman Chalisa brings auspicious blessings.",
    adviceHi: "आज ऊर्जा, आत्मविश्वास और नेतृत्व क्षमता में वृद्धि होगी। व्यापार या धन संबंधी किसी भी निर्णय में जल्दबाजी से बचें। हनुमान चालीसा का पाठ करना अत्यंत शुभ फलदायी रहेगा।",
    dos: "Focus on planned goals, chant Gayatri Mantra, start new initiatives with clarity.",
    dosHi: "नियोजित लक्ष्यों पर ध्यान केंद्रित करें, गायत्री मंत्र का जप करें और स्पष्ट सोच के साथ नए कार्य आरंभ करें।",
    donts: "Avoid impatience, anger during arguments, and unnecessary confrontation.",
    dontsHi: "अधीरता, वाद-विवाद में क्रोध और अनावश्यक टकराव से बचें।"
  },
  vrishabh: {
    nameEn: "Vrishabh (Taurus)",
    nameHi: "वृषभ राशि",
    symbol: "♉",
    planet: "Shukra (Venus)",
    element: "Earth (पृथ्वी)",
    gemstone: "Diamond / White Opal",
    luckyNum: "6, 2",
    advice: "Harmonious planetary alignment for family peace, art, and investments. Good day for real estate and business negotiations. Offer white flowers to Goddess Lakshmi.",
    adviceHi: "पारिवारिक सुख-शांति, कला और निवेश के लिए ग्रह स्थिति अनुकूल है। संपत्ति या व्यापार से जुड़ी बातचीत सफल रह सकती है। माता लक्ष्मी को सफेद पुष्प अर्पित करें।",
    dos: "Cultivate artistic pursuits, maintain stability in partnerships, respect elders.",
    dosHi: "रचनात्मक कार्यों को बढ़ावा दें, साझेदारी में संतुलन रखें और बड़ों का आशीर्वाद लें।",
    donts: "Avoid excessive stubbornness and delaying critical financial paperwork.",
    dontsHi: "अत्यधिक हठ और महत्वपूर्ण आर्थिक दस्तावेजों में टालमटोल से बचें।"
  },
  mithun: {
    nameEn: "Mithun (Gemini)",
    nameHi: "मिथुन राशि",
    symbol: "♊",
    planet: "Budha (Mercury)",
    element: "Air (वायु)",
    gemstone: "Emerald (पन्ना)",
    luckyNum: "5, 3",
    advice: "Sharp intellect and fruitful communications. Ideal day for writing, trade, and learning. Excellent opportunities for intellectual discussions.",
    adviceHi: "तीव्र बुद्धि और प्रभावशाली संवाद से लाभ मिलेगा। लेखन, व्यापार और अध्ययन के लिए आज का दिन उत्तम है। महत्वपूर्ण चर्चाओं में सकारात्मक परिणाम मिलेंगे।",
    dos: "Communicate clearly, feed green grass to cows, organize pending accounts.",
    dosHi: "स्पष्ट संवाद रखें, गौमाता को हरा चारा खिलाएं और लंबित खातों को व्यवस्थित करें।",
    donts: "Avoid multitasking too many unverified tasks or speaking hastily.",
    dontsHi: "एक साथ कई अपूर्ण कार्य हाथ में लेने या बिना सोचे बोलने से बचें।"
  },
  kark: {
    nameEn: "Kark (Cancer)",
    nameHi: "कर्क राशि",
    symbol: "♋",
    planet: "Chandra (Moon)",
    element: "Water (जल)",
    gemstone: "Pearl (मोती)",
    luckyNum: "2, 7",
    advice: "Intuition runs deep today. Focus on domestic harmony and health wellbeing. Offer water to Lord Shiva (Jalabhishek) for mental peace and prosperity.",
    adviceHi: "आज आपकी अंतर्दृष्टि प्रबल रहेगी। पारिवारिक सामंजस्य और स्वास्थ्य पर ध्यान दें। मानसिक शांति और समृद्धि के लिए भगवान शिव का जलाभिषेक करें।",
    dos: "Spend quality time with mother/family, trust inner instincts, practice meditation.",
    dosHi: "माता एवं परिवार के साथ समय बिताएं, सकारात्मक अंतर्मन पर भरोसा रखें और ध्यान करें।",
    donts: "Avoid overthinking emotional matters and hasty spending on comforts.",
    dontsHi: "भावनात्मक विषयों पर अधिक चिंता और अनावश्यक खर्च से बचें।"
  },
  singh: {
    nameEn: "Singh (Leo)",
    nameHi: "सिंह राशि",
    symbol: "♌",
    planet: "Surya (Sun)",
    element: "Fire (अग्नि)",
    gemstone: "Ruby (माणिक्य)",
    luckyNum: "1, 4",
    advice: "Natural radiance and prestige rise. Government and administrative tasks see positive progress. Offer Arghya (water) to Lord Surya in the morning.",
    adviceHi: "मान-सम्मान और आत्मबल में वृद्धि होगी। सरकारी एवं प्रशासनिक कार्यों में शुभ प्रगति के योग हैं। प्रातः भगवान सूर्य को अर्घ्य अवश्य दें।",
    dos: "Lead with compassion, support colleagues, honor father and mentors.",
    dosHi: "संयम और सहयोग के साथ नेतृत्व करें, पिता व गुरुजनों का सम्मान करें।",
    donts: "Keep ego in check, avoid arrogance in team discussions.",
    dontsHi: "अहंकार पर नियंत्रण रखें और चर्चा में कटु शब्दों से बचें।"
  },
  kanya: {
    nameEn: "Kanya (Virgo)",
    nameHi: "कन्या राशि",
    symbol: "♍",
    planet: "Budha (Mercury)",
    element: "Earth (पृथ्वी)",
    gemstone: "Emerald (पन्ना)",
    luckyNum: "5, 8",
    advice: "Analytical precision and attention to detail bring professional commendations. Health requires balanced diet and adequate rest.",
    adviceHi: "आपकी सूक्ष्म विश्लेषण क्षमता और कार्यकुशलता की सराहना होगी। स्वास्थ्य के लिए संतुलित आहार और पर्याप्त विश्राम का ध्यान रखें।",
    dos: "Solve complex tasks methodically, chant Vishnu Sahasranama, save systematically.",
    dosHi: "जटिल कार्यों को क्रमबद्ध ढंग से पूरा करें, विष्णु सहस्रनाम का पाठ करें और बचत पर ध्यान दें।",
    donts: "Avoid over-criticizing loved ones and worrying over uncontrollable factors.",
    dontsHi: "प्रियजनों की अनावश्यक आलोचना और व्यर्थ की चिंता से बचें।"
  },
  tula: {
    nameEn: "Tula (Libra)",
    nameHi: "तुला राशि",
    symbol: "♎",
    planet: "Shukra (Venus)",
    element: "Air (वायु)",
    gemstone: "Opal / Diamond",
    luckyNum: "6, 9",
    advice: "Balance, justice, and diplomatic partnerships bring lucrative results. Ideal time for relationship consultations and resolving disputes gracefully.",
    adviceHi: "संतुलन, न्याय और मधुर साझेदारी से लाभकारी परिणाम मिलेंगे। संबंधों में सामंजस्य और पुराने मतभेद सुलझाने के लिए उत्तम समय है।",
    dos: "Maintain fair negotiations, create beautiful living spaces, seek mutual respect.",
    dosHi: "निष्पक्ष व्यवहार रखें, घर-कार्यालय को स्वच्छ व सुंदर बनाएं और पारस्परिक सम्मान बढ़ाएं।",
    donts: "Avoid indecisiveness and letting others take advantage of your gentle nature.",
    dontsHi: "अनिर्णय की स्थिति से बचें और अपनी सरलता का अनुचित लाभ न उठाने दें।"
  },
  vrishchik: {
    nameEn: "Vrishchik (Scorpio)",
    nameHi: "वृश्चिक राशि",
    symbol: "♏",
    planet: "Mangal (Mars) & Ketu",
    element: "Water (जल)",
    gemstone: "Red Coral (मूंगा)",
    luckyNum: "9, 3",
    advice: "Profound transformative energy. Secrets and hidden insights unlock new growth pathways. Courage helps overcome competitors smoothly.",
    adviceHi: "आज गहन सकारात्मक परिवर्तन की ऊर्जा रहेगी। धैर्य और साहस से प्रतिस्पर्धियों पर विजय तथा उन्नति के नए मार्ग खुलेंगे।",
    dos: "Focus determination on deep research, practice pranayama, protect confidences.",
    dosHi: "लक्ष्य पर दृढ़ एकाग्रता रखें, प्राणायाम करें और अपनी योजनाएं गोपनीय रखें।",
    donts: "Avoid harboring past grudges or suspicious thoughts.",
    dontsHi: "पुरानी कड़वाहट या संदेह को मन में स्थान न दें।"
  },
  dhanu: {
    nameEn: "Dhanu (Sagittarius)",
    nameHi: "धनु राशि",
    symbol: "♐",
    planet: "Guru (Jupiter)",
    element: "Fire (अग्नि)",
    gemstone: "Yellow Sapphire (पुखराज)",
    luckyNum: "3, 7",
    advice: "Cosmic blessings of wisdom, higher learning, and spiritual clarity. Pilgrimage or philosophical discussions bring tremendous joy.",
    adviceHi: "ज्ञान, उच्च शिक्षा और आध्यात्मिक स्पष्टता के लिए गुरु ग्रह की विशेष कृपा रहेगी। सत्संग, अध्ययन या तीर्थ चिंतन से मन प्रसन्न रहेगा।",
    dos: "Seek blessings of Guru/teachers, study sacred texts, donate yellow fruits.",
    dosHi: "गुरुजनों का आशीर्वाद लें, सद्ग्रंथों का स्वाध्याय करें और पीले फलों का दान करें।",
    donts: "Avoid over-promising beyond capacity or reckless speculative risks.",
    dontsHi: "क्षमता से अधिक वादे करने और जोखिम भरे सट्टे-निवेश से बचें।"
  },
  makar: {
    nameEn: "Makar (Capricorn)",
    nameHi: "मकर राशि",
    symbol: "♑",
    planet: "Shani (Saturn)",
    element: "Earth (पृथ्वी)",
    gemstone: "Blue Sapphire (नीलम)",
    luckyNum: "8, 4",
    advice: "Diligent hard work bears lasting fruit. Perseverance in professional career brings high respect. Light a sesame oil lamp near Peepal tree on Saturdays.",
    adviceHi: "परिश्रम और अनुशासन से स्थायी सफलता प्राप्त होगी। कार्यक्षेत्र में धैर्यपूर्ण प्रयास से सम्मान बढ़ेगा। शनिवार को पीपल के समीप तिल के तेल का दीपक जलाना शुभ रहेगा।",
    dos: "Remain patient, support underprivileged individuals, stick to long-term discipline.",
    dosHi: "धैर्य बनाए रखें, जरूरतमंदों की सहायता करें और दीर्घकालिक नियमों का पालन करें।",
    donts: "Avoid pessimism, cynicism, or neglecting personal rest.",
    dontsHi: "निराशावादी सोच से दूर रहें और स्वास्थ्य व विश्राम की अनदेखी न करें।"
  },
  kumbh: {
    nameEn: "Kumbh (Aquarius)",
    nameHi: "कुंभ राशि",
    symbol: "♒",
    planet: "Shani (Saturn) & Rahu",
    element: "Air (वायु)",
    gemstone: "Amethyst / Blue Sapphire",
    luckyNum: "8, 7",
    advice: "Innovative ideas and social philanthropy bring fulfilment. Great day for community connections and technology solutions.",
    adviceHi: "नवीन विचार और सामाजिक सहयोग से आत्मसंतोष प्राप्त होगा। जनसंपर्क, तकनीकी कार्य और जनसेवा के लिए दिन अनुकूल है।",
    dos: "Embrace creative thinking, meditate for spiritual grounding, help community.",
    dosHi: "सृजनात्मक सोच अपनाएं, मानसिक शांति के लिए ध्यान करें और समाज कल्याण में सहयोग दें।",
    donts: "Avoid emotional detachment and unpredictable decisions.",
    dontsHi: "अपनों से भावनात्मक दूरी और आकस्मिक अनिश्चित निर्णयों से बचें।"
  },
  meen: {
    nameEn: "Meen (Pisces)",
    nameHi: "मीन राशि",
    symbol: "♓",
    planet: "Guru (Jupiter)",
    element: "Water (जल)",
    gemstone: "Yellow Sapphire (पुखराज)",
    luckyNum: "3, 2",
    advice: "Spiritual intuition and empathy peak. Creative imagination shines. Meditative practices and holy charity bestow divine grace.",
    adviceHi: "आध्यात्मिक अंतर्ज्ञान और करुणाभाव प्रबल रहेगा। रचनात्मक कार्यों में सफलता मिलेगी। ध्यान, मंत्र श्रवण और दान-पुण्य से ईश्वरीय कृपा प्राप्त होगी।",
    dos: "Engage in charitable acts, listen to devotional mantras, protect peaceful energy.",
    dosHi: "दान-पुण्य करें, भक्ति-मंत्रों का श्रवण करें और शांत वातावरण बनाए रखें।",
    donts: "Avoid escapism and signing contracts without thorough review.",
    dontsHi: "जिम्मेदारियों से पलायन न करें और बिना पढ़े किसी अनुबंध पर हस्ताक्षर न करें।"
  }
};

function initRashiExplorer() {
  const rashiBtns = document.querySelectorAll('.rashi-btn');
  const card = document.querySelector('.rashi-card');
  if (!rashiBtns.length || !card) return;

  function renderRashi(key) {
    const data = rashiData[key];
    if (!data) return;
    const hindi = isHindiPage();

    card.querySelector('.rashi-big-icon').textContent = data.symbol;
    card.querySelector('.rashi-name-en').textContent = data.nameEn;
    card.querySelector('.rashi-name-hi').textContent = data.nameHi;
    card.querySelector('.rashi-val-planet').textContent = data.planet;
    card.querySelector('.rashi-val-element').textContent = data.element;
    card.querySelector('.rashi-val-gem').textContent = data.gemstone;
    card.querySelector('.rashi-val-num').textContent = data.luckyNum;
    card.querySelector('.rashi-guidance-text').textContent = hindi ? data.adviceHi : data.advice;
    card.querySelector('.rashi-tip-dos').textContent = hindi ? data.dosHi : data.dos;
    card.querySelector('.rashi-tip-donts').textContent = hindi ? data.dontsHi : data.donts;

    rashiBtns.forEach(b => {
      b.classList.toggle('active', b.dataset.rashi === key);
    });
  }

  rashiBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      renderRashi(btn.dataset.rashi);
    });
  });

  // Initial render: Mesh
  renderRashi('mesh');
}

/* ==========================================================================
   5. NUMEROLOGY CALCULATOR (MULANK & BHAGYANK)
   ========================================================================== */
function initNumerologyCalculator() {
  const calcForm = document.getElementById('numerology-form');
  const resultBox = document.getElementById('calc-result');
  if (!calcForm || !resultBox) return;

  function reduceToSingleDigit(num) {
    while (num > 9) {
      num = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
    }
    return num;
  }

  const numerologyDescriptions = {
    1: {
      planet: "Surya (Sun)",
      trait: "Natural leader, independent, ambitious, and pioneer.",
      traitHi: "जन्मजात नेतृत्व क्षमता, आत्मनिर्भर, महत्वाकांक्षी और अग्रणी व्यक्तित्व।"
    },
    2: {
      planet: "Chandra (Moon)",
      trait: "Intuitive, gentle, diplomatic, artistic, and peaceful.",
      traitHi: "सौम्य, कल्पनाशील, कलात्मक, संवेदनशील और शांतिप्रिय स्वभाव।"
    },
    3: {
      planet: "Guru (Jupiter)",
      trait: "Wise, expressive, creative, optimistic, and spiritual teacher.",
      traitHi: "ज्ञानी, रचनात्मक, आशावादी, वाक्पटु और आध्यात्मिक मार्गदर्शक गुण।"
    },
    4: {
      planet: "Rahu",
      trait: "Organized, disciplined, unconventional, persistent, and grounded.",
      traitHi: "व्यवस्थित, अनुशासित, अनूठी सोच, परिश्रमी और व्यावहारिक दृष्टिकोण।"
    },
    5: {
      planet: "Budha (Mercury)",
      trait: "Dynamic, communicative, adaptable, quick-witted, and adventurous.",
      traitHi: "बुद्धिमान, कुशल वक्ता, मिलनसार, त्वरित निर्णय क्षमता और व्यापारिक कौशल।"
    },
    6: {
      planet: "Shukra (Venus)",
      trait: "Loving, harmonious, artistic, responsible, and compassionate.",
      traitHi: "स्नेही, कलाप्रिय, सामंजस्यपूर्ण, जिम्मेदार और आकर्षक व्यक्तित्व।"
    },
    7: {
      planet: "Ketu",
      trait: "Deep thinker, mystical, philosophical, analytical, and seeker of truth.",
      traitHi: "गहन चिंतक, आध्यात्मिक, शोधपरक, विश्लेषणात्मक और सत्य का अन्वेषक।"
    },
    8: {
      planet: "Shani (Saturn)",
      trait: "Resilient, authoritative, karmic master, enduring, and pragmatic.",
      traitHi: "धैर्यशील, कर्मठ, न्यायप्रिय, अनुशासित और दीर्घकालिक सफलता का प्रतीक।"
    },
    9: {
      planet: "Mangal (Mars)",
      trait: "Courageous, humanitarian, energetic, passionate, and visionary.",
      traitHi: "साहसी, ऊर्जावान, परोपकारी, दूरदर्शी और दृढ़ संकल्प वाला व्यक्तित्व।"
    }
  };

  calcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const dobInput = document.getElementById('calc-dob').value;
    if (!dobInput) return;

    const parts = dobInput.split('-'); // [YYYY, MM, DD]
    if (parts.length !== 3) return;

    const day = parseInt(parts[2], 10);
    const mulank = reduceToSingleDigit(day);

    const totalDigits = (parts[0] + parts[1] + parts[2]).split('').reduce((acc, d) => acc + parseInt(d, 10), 0);
    const bhagyank = reduceToSingleDigit(totalDigits);

    const mulankInfo = numerologyDescriptions[mulank] || numerologyDescriptions[1];
    const bhagyankInfo = numerologyDescriptions[bhagyank] || numerologyDescriptions[1];
    const hindi = isHindiPage();

    document.getElementById('res-mulank-val').textContent = mulank;
    document.getElementById('res-bhagyank-val').textContent = bhagyank;
    document.getElementById('res-planet-val').textContent = `${mulankInfo.planet} & ${bhagyankInfo.planet}`;
    document.getElementById('res-traits-val').textContent = hindi
      ? `मूलांक ${mulank}: ${mulankInfo.traitHi} भाग्यांक ${bhagyank}: आपका भाग्य ${bhagyankInfo.planet} के प्रभाव से निर्देशित है।`
      : `Mulank ${mulank}: ${mulankInfo.trait} Bhagyank ${bhagyank}: Destiny guided by ${bhagyankInfo.planet}.`;

    resultBox.classList.add('active');
  });
}

/* ==========================================================================
   6. CONSULTATION BOOKING & WHATSAPP GENERATION
   ========================================================================== */
function initBookingForms() {
  const bookingForms = document.querySelectorAll('.booking-form-action');
  const modalOverlay = document.getElementById('consultation-modal');
  const modalClose = document.getElementById('modal-close-btn');

  // Trigger modal from any button with data-modal="consultation"
  document.querySelectorAll('[data-modal="consultation"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-service') || 'General Astrology Reading';
      if (modalOverlay) {
        const selectElem = modalOverlay.querySelector('#modal-service');
        if (selectElem) {
          selectElem.value = serviceName;
        }
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (modalClose && modalOverlay) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Handle Form Submission for both on-page and modal forms
  bookingForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const hindi = isHindiPage();

      const name = form.querySelector('[name="name"]')?.value.trim() || 'Client';
      const phone = form.querySelector('[name="phone"]')?.value.trim() || '';
      const dob = form.querySelector('[name="dob"]')?.value.trim() || 'Not specified';
      const tob = form.querySelector('[name="tob"]')?.value.trim() || 'Not specified';
      const pob = form.querySelector('[name="pob"]')?.value.trim() || '';
      const service = form.querySelector('[name="service"]')?.value || 'Astrology Reading';
      const message = form.querySelector('[name="message"]')?.value.trim() || 'Seeking horoscope consultation.';

      // Use dynamic profile details from profile.json
      const profile = window.CURRENT_PROFILE;
      if (!profile?.contact?.phone || !profile.astrologer?.name || !profile.business?.name) {
        alert(hindi
          ? 'प्रोफ़ाइल विवरण अभी लोड हो रहा है। कृपया कुछ क्षण बाद पुनः प्रयास करें।'
          : 'Profile details are not loaded yet. Please try again in a moment.');
        return;
      }
      const astroName = profile.astrologer.name;
      const bizName = profile.business.name;
      const waNumber = profile.contact.phone.replace(/\D/g, '');

      // Construct formatted WhatsApp message
      const text = `Namaste ${astroName} ji,
I would like to request an Astrology Consultation with ${bizName}.

*Client Details:*
• Name: ${name}
• Contact: ${phone}
• Date of Birth: ${dob}
• Time of Birth: ${tob}
• Place of Birth: ${pob}
• Consultation Topic: ${service}

*Query / Message:*
${message}

Looking forward to your guidance and available appointment slot. Dhanyawad!`;

      const encodedText = encodeURIComponent(text);
      const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

      // Open WhatsApp directly
      window.open(waUrl, '_blank');

      // Feedback on form
      alert(hindi
        ? `धन्यवाद ${name}! आपका परामर्श अनुरोध तैयार हो गया है। ${astroName} जी से सीधे जुड़ने के लिए WhatsApp खुल रहा है।`
        : `Dhanyawad ${name}! Your consultation request is prepared. WhatsApp is opening to connect directly with ${astroName}.`);

      if (modalOverlay && modalOverlay.classList.contains('active')) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }

      form.reset();
    });
  });
}

/* ==========================================================================
   7. REVIEWS SYSTEM & MODAL SUBMISSION
   ========================================================================== */
function initReviewSystem() {
  const addReviewBtn = document.getElementById('add-review-btn');
  const reviewModal = document.getElementById('review-modal');
  const reviewCloseBtn = document.getElementById('review-modal-close');
  const reviewForm = document.getElementById('review-form');
  const reviewsContainer = document.getElementById('reviews-container');

  if (!addReviewBtn || !reviewModal || !reviewForm) return;

  addReviewBtn.addEventListener('click', () => {
    reviewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  if (reviewCloseBtn) {
    reviewCloseBtn.addEventListener('click', () => {
      reviewModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  reviewModal.addEventListener('click', (e) => {
    if (e.target === reviewModal) {
      reviewModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const hindi = isHindiPage();
    const name = document.getElementById('rev-name').value.trim() || 'Devotee';
    const location = document.getElementById('rev-loc').value.trim() || window.CURRENT_PROFILE?.location?.city || '';
    const text = document.getElementById('rev-text').value.trim();
    const rating = document.getElementById('rev-rating').value || '5';

    if (!text) return;

    const initial = name.charAt(0).toUpperCase();
    const stars = '★'.repeat(parseInt(rating, 10)) + '☆'.repeat(5 - parseInt(rating, 10));

    const card = document.createElement('div');
    card.className = 'review-card';

    const cardTop = document.createElement('div');
    cardTop.className = 'review-card-top';

    const profileWrap = document.createElement('div');
    profileWrap.className = 'reviewer-profile';

    const avatar = document.createElement('div');
    avatar.className = 'reviewer-avatar';
    avatar.textContent = initial;

    const metaWrap = document.createElement('div');
    const nameEl = document.createElement('div');
    nameEl.className = 'reviewer-name';
    nameEl.textContent = name;

    const dateEl = document.createElement('div');
    dateEl.className = 'review-date';
    dateEl.textContent = hindi ? `अभी • ${location}` : `Just now • ${location}`;

    metaWrap.appendChild(nameEl);
    metaWrap.appendChild(dateEl);
    profileWrap.appendChild(avatar);
    profileWrap.appendChild(metaWrap);

    const starsEl = document.createElement('div');
    starsEl.className = 'stars-row';
    starsEl.textContent = stars;

    cardTop.appendChild(profileWrap);
    cardTop.appendChild(starsEl);

    const bodyEl = document.createElement('p');
    bodyEl.className = 'review-body';
    bodyEl.textContent = text;

    const verifiedEl = document.createElement('div');
    verifiedEl.className = 'verified-tag';
    verifiedEl.textContent = hindi ? '✓ सत्यापित अनुभव' : '✓ Verified Client Experience';

    card.appendChild(cardTop);
    card.appendChild(bodyEl);
    card.appendChild(verifiedEl);

    reviewsContainer.prepend(card);

    alert(hindi
      ? 'अपना अनुभव साझा करने के लिए धन्यवाद! आपका रिव्यू जोड़ दिया गया है।'
      : 'Thank you for sharing your experience! Your review has been added.');
    reviewModal.classList.remove('active');
    document.body.style.overflow = '';
    reviewForm.reset();
  });
}

/* ==========================================================================
   8. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}
