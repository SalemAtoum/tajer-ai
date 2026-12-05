let userRatings = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
let currentLang = 'ar';

const translations = {
    ar: {
        pageTitle: "Tajer AI - فاحص سلامة المشروع",
        langBtn: "English",
        navUserText: "مستشار السلامة الرقمية",
        txtHeroTitle: "فاحص جودة وسلامة المشروع التجاري AI Health Check",
        txtHeroDesc: "قم بتقييم ركائز مشروعك من 1 إلى 5 (حيث 1 ضعيف جداً و 5 ممتاز) ليقوم المساعد الذكي بحساب معدل الأمان العام وإعطائك خطة تحسين فورية.",
        txtInputCardTitle: "محاور التقييم الخمسة",
        q1: "1. هل تمتلك منصات سوشيال ميديا نشطة وتطلق حملات شهرياً؟",
        q2: "2. هل تقوم بدراسة دورية لأسعار المنافسين المحيطين بك؟",
        q3: "3. ما مدى سرعة تجهيز الطلبات وتفادي طوابير ذروة المساء؟",
        q4: "4. هل تقوم بحساب تكاليف الإنتاج بدقة لتفادي حرق الأسعار؟",
        q5: "5. ما مدى رضا الزبائن الحاليين وتكرار زياراتهم لك؟",
        txtBtnCalc: "تشغيل رادار الفحص الذكي",
        txtResultCardTitle: "تقرير كفاءة منشأتك التجارية",
        txtEmptyState: "قيّم المحاور الخمسة على اليمين ثم اضغط تشغيل الفحص، ليقوم الـ AI برسم شارت النتيجة وبناء خطتك الاستشارية.",
        lblScoreTitle: "معدل السلامة والأمان العام للمشروع",
        lblAnalysisTitle: "التشخيص واستراتيجية التطوير",
        txtNextBarTitle: "هل انتهيت من فحص جودة منشأتك؟",
        txtNextBarDesc: "يمكنك العودة للمحطة الرئيسية لاستكشاف باقي أدوات تاجر AI.",
        txtNextBtn: "العودة إلى الصفحة الرئيسية",
        loadingText: "جاري سحب المحاور وفحص الثغرات السلوكية...",
        alertSelectAll: "الرجاء تقييم جميع المحاور الخمسة أولاً لتتمكن الخوارزمية من إصدار تقرير دقيق!",
        highTitle: "🟢 وضع منشأتك ممتاز وآمن جداً!",
        highDesc: "مشروعك يسير على ركائز ثابتة وقوية في السوق الأردني. خوارزميات تاجر AI تنصحك بالاستمرار على هذا النهج، والبدء فوراُ في توسيع رقعة الاستهداف لفتح خطوط مبيعات جديدة لتعظيم الأرباح.",
        medTitle: "🟡 وضع متوسط - توجد ثغرات بحاجة لإصلاح",
        medDesc: "تمتلك منشأتك مقومات جيدة، ولكن رادار الفحص رصد ضعفاً في بعض النقاط (خاصة في متابعة المنافسين أو التسويق). نوصي بالدخول فوراً إلى أقسام صانع المحتوى والتسعير الذكي بالمنصة لإغلاق الفجوات قبل الركود.",
        lowTitle: "🔴 وضع حرج - خطر تشغيلي مرتفع",
        lowDesc: "انتبه! تقييم منشأتك يعاني من تراجع حاد يهدد استمرارية الربحية. يتوجب عليك فوراً إعادة دراسة تكلفة إنتاج موادك، وتفعيل مساعد الرد الآلي لتسريع الاستجابة للزبائن وتخفيض الهدر المالي بأسرع وقت."
    },
    en: {
        pageTitle: "Tajer AI - Business Health Check",
        langBtn: "العربية",
        navUserText: "Digital Safety Advisor",
        txtHeroTitle: "AI Business Quality & <span>Health Check</span>",
        txtHeroDesc: "Rate your business pillars from 1 to 5 (1 being very weak, 5 being excellent) to let the smart assistant calculate your safety score and build an instant upgrade plan.",
        txtInputCardTitle: "The Five Evaluation Pillars",
        q1: "1. Do you have active social media platforms and launch monthly campaigns?",
        q2: "2. Do you conduct regular pricing studies on your surrounding competitors?",
        q3: "3. How fast is order preparation and avoiding evening peak queues?",
        q4: "4. Do you calculate production costs accurately to avoid price wars?",
        q5: "5. How satisfied are your current customers and how often do they return?",
        txtBtnCalc: "Run Smart Scanning Radar",
        txtResultCardTitle: "Business Efficiency Report",
        txtEmptyState: "Rate the 5 pillars on the right then click run check to let AI plot the progress bar and construct your advisory plan.",
        lblScoreTitle: "Overall Project Safety & Health Index",
        lblAnalysisTitle: "Diagnosis & Development Strategy",
        txtNextBarTitle: "Finished inspecting your business quality?",
        txtNextBarDesc: "You can return to the main hub to explore the rest of Tajer AI tools.",
        txtNextBtn: "Back to Main Hub",
        loadingText: "Fetching pillars and analyzing behavioral gaps...",
        alertSelectAll: "Please rate all 5 pillars first so the algorithm can issue an accurate report!",
        highTitle: "🟢 Your business status is excellent and very secure!",
        highDesc: "Your project is running on solid and strong foundations in the Jordanian market. Tajer AI algorithms advise you to sustain this approach and immediately start widening your target to open new sales channels and maximize profits.",
        medTitle: "🟡 Medium Status - Gaps need fixing",
        medDesc: "Your facility possesses good potential, but the scanning radar detected weaknesses in certain areas (especially marketing or competitor tracking). We recommend jumping straight into the AI Content and Pricing tools to close these gaps.",
        lowTitle: "🔴 Critical Status - High operational risk",
        lowDesc: "Watch out! Your business evaluation suffers from a sharp decline threatening sustainable profitability. You must urgently recalculate item production costs and activate the Auto-Reply bot to accelerate customer responses and reduce overhead costs ASAP."
    }
};

function setRating(button, value) {
    const parent = button.parentElement;
    const qId = parent.getAttribute('data-question');
    parent.querySelectorAll('.rating-btn').forEach(btn => {
        btn.classList.remove('selected', 'selected-gold');
    });
    button.classList.add('selected-gold');
    userRatings[qId] = value;
}

function runHealthCheck() {
    if (Object.values(userRatings).includes(0)) {
        alert(translations[currentLang].alertSelectAll);
        return;
    }

    const btn = document.getElementById('btnAnalyzeHealth');
    const emptyState = document.getElementById('healthEmptyState');
    const outputSection = document.getElementById('healthOutputSection');
    const barFill = document.getElementById('barFill');
    const scoreNum = document.getElementById('scoreNumber');
    const explanationText = document.getElementById('healthExplanation');
    const boxColor = document.getElementById('healthBoxColor');

    let totalPoints = Object.values(userRatings).reduce((a, b) => a + b, 0);
    let finalPercentage = Math.round((totalPoints / 25) * 100);

    btn.innerHTML = `<i class="fa-solid fa-satellite-dish fa-spin"></i> ${translations[currentLang].loadingText}`;
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
        if(emptyState) emptyState.style.display = 'none';
        if(outputSection) outputSection.classList.remove('hidden');

        barFill.style.width = finalPercentage + '%';
        
        let currentCount = 0;
        let counterInterval = setInterval(() => {
            if (currentCount >= finalPercentage) {
                clearInterval(counterInterval);
            } else {
                currentCount++;
                scoreNum.innerText = currentCount;
            }
        }, 15);

        if (finalPercentage >= 80) {
            if(boxColor) {
                boxColor.style.borderRightColor = "#22c55e";
                boxColor.style.borderLeftColor = currentLang === 'en' ? "#22c55e" : "none";
            }
            explanationText.innerHTML = `<strong>${translations[currentLang].highTitle}</strong><br><br>${translations[currentLang].highDesc}`;
        } else if (finalPercentage >= 50) {
            if(boxColor) {
                boxColor.style.borderRightColor = "#d97706";
                boxColor.style.borderLeftColor = currentLang === 'en' ? "#d97706" : "none";
            }
            explanationText.innerHTML = `<strong>${translations[currentLang].medTitle}</strong><br><br>${translations[currentLang].medDesc}`;
        } else {
            if(boxColor) {
                boxColor.style.borderRightColor = "#ef4444";
                boxColor.style.borderLeftColor = currentLang === 'en' ? "#ef4444" : "none";
            }
            explanationText.innerHTML = `<strong>${translations[currentLang].lowTitle}</strong><br><br>${translations[currentLang].lowDesc}`;
        }

        btn.innerHTML = `${translations[currentLang].txtBtnCalc} <i class="fa-solid fa-wand-magic-sparkles"></i>`;
        btn.style.pointerEvents = 'auto';
    }, 1200);
}

function updateHealthLanguage(lang) {
    document.getElementById('pageTitle').innerText = translations[lang].pageTitle;
    document.getElementById('langToggleBtn').innerText = translations[lang].langBtn;
    
    const navUser = document.getElementById('navUserText');
    if (navUser) navUser.innerText = translations[lang].navUserText;
    
    document.getElementById('txtHeroTitle').innerHTML = lang === 'ar' ? 'فاحص جودة وسلامة المشروع التجاري <span>AI Health Check</span>' : 'AI Business Quality & <span>Health Check</span>';
    document.getElementById('txtHeroDesc').innerText = translations[lang].txtHeroDesc;
    document.getElementById('txtInputCardTitle').innerText = translations[lang].txtInputCardTitle;
    
    for(let i = 1; i <= 5; i++) {
        document.getElementById(`q${i}`).innerText = translations[lang][`q${i}`];
    }
    
    document.getElementById('txtBtnCalc').innerText = translations[lang].txtBtnCalc;
    document.getElementById('txtResultCardTitle').innerText = translations[lang].txtResultCardTitle;
    document.getElementById('txtEmptyState').innerText = translations[lang].txtEmptyState;
    document.getElementById('lblScoreTitle').innerText = translations[lang].lblScoreTitle;
    document.getElementById('lblAnalysisTitle').innerText = translations[lang].lblAnalysisTitle;
    document.getElementById('txtNextBarTitle').innerText = translations[lang].txtNextBarTitle;
    document.getElementById('txtNextBarDesc').innerText = translations[lang].txtNextBarDesc;
    document.getElementById('txtNextBtn').innerText = translations[lang].txtNextBtn;

    const htmlPage = document.getElementById('htmlPage');
    const returnBar = document.querySelector('.global-return-bar');
    const iconNext = document.getElementById('iconNextBtn');

    if (lang === 'en') {
        htmlPage.setAttribute('dir', 'ltr');
        htmlPage.setAttribute('lang', 'en');
        if (returnBar) returnBar.style.direction = 'ltr';
        if (iconNext) iconNext.className = "fa-solid fa-arrow-right";
        document.querySelectorAll('.rating-options').forEach(el => el.style.direction = 'rtl');
    } else {
        htmlPage.setAttribute('dir', 'rtl');
        htmlPage.setAttribute('lang', 'ar');
        if (returnBar) returnBar.style.direction = 'rtl';
        if (iconNext) iconNext.className = "fa-solid fa-house";
        document.querySelectorAll('.rating-options').forEach(el => el.style.direction = 'ltr');
    }
}

document.getElementById('langToggleBtn').addEventListener('click', function() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    updateHealthLanguage(currentLang);
    
    const outputSection = document.getElementById('healthOutputSection');
    if (outputSection && !outputSection.classList.contains('hidden')) {
        runHealthCheck();
    }
});

// تهيئة التابع التأسيسي
updateHealthLanguage(currentLang);