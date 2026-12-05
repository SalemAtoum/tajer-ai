document.addEventListener("DOMContentLoaded", function() {
    const langToggleBtn = document.getElementById('langToggleBtn');
    const htmlPage = document.getElementById('htmlPage');
    
    let currentLang = 'ar';

    const translations = {
        ar: {
            pageTitle: "Tajer AI - المحطة الرئيسية",
            langBtn: "English",
            navUser: "لوحة التحكم الموحدة",
            heroTitle: "مرحباً بك في منصة Tajer AI",
            heroDesc: "بوابتك الرقمية الشاملة لإدارة وتنمية منشأتك الصغيرة والمتوسطة في الأردن باستخدام خوارزميات الذكاء الاصطناعي المتطورة. اختر الميزة التي تريد تشغيلها لبدء العمل.",
            
            title1: "إعداد وتهيئة الحساب",
            desc1: "قم بتخصيص إعدادات متجرك، وتحديد نوع النشاط التجاري لتوجيه خوارزميات الذكاء الاصطناعي بما يخدم قطاعك بدقة.",
            btn1: "ابدأ التهيئة الآن",
            
            title2: "لوحة تحليلات المبيعات",
            desc2: "استعرض الرسوم البيانية التفاعلية لحجم مبيعاتك اليومية والشهرية، وتعرّف على أوقات الذروة وانطباعات العملاء الحية.",
            btn2: "عرض لوحة البيانات",
            
            title3: "صانع المحتوى التسويقي",
            desc3: "قم بتوليد منشورات السوشيال ميديا الإبداعية، الكابشنز، الهاشتاغات، وأفكار الريلز المخصصة لمتجرك بضغطة زر واحدة.",
            btn3: "تشغيل المساعد الذكي",
            
            title4: "استراتيجية التسعير الذكي",
            desc4: "ادرس مرونة الطلب وتكلفة إنتاج موادك، لتقوم خوارزميات الـ AI بحساب السعر المثالي لتعظيم أرباحك الصافية بأمان.",
            btn4: "تشغيل حاسبة الأسعار",
            
            title5: "تحليل المنافسين الجغرافي",
            desc5: "اكتشف نقاط القوة والضعف للمحلات المنافسة المحيطة بموقعك الجغرافي، واستغل ثغرات السوق لصالح منشأتك.",
            btn5: "تشغيل رادار السوق",
            
            title6: "مساعد الرد الآلي الذكي",
            desc6: "قم ببرمجة الأسئلة الشائعة لزبائنك وتفعيل الرد التلقائي الفوري لصفحات محلك على منصات السوشيال ميديا لتوفر وقتك.",
            btn6: "إعداد الردود الآلية",
            
            title7: "التوصيات والقرارات الذكية",
            desc7: "استعرض البطاقات الاستشارية التلقائية التي يولدها النظام لتحسين أسعارك، حملاتك، وتفادي فترات الركود بنجاح.",
            btn7: "استكشاف التوصيات الحية",

            title8: "فاحص سلامة وجودة المشروع",
            desc8: "أجب عن أسئلة سريعة ليقوم الـ AI بتقييم أداء منشأتك وإصدار سكور صحة شامل من 100% مع نصائح إسعافية فورية.",
            btn8: "تشغيل الفاحص الذكي",
            
            benefitsMain: "القيمة المضافة والفوائد الرقمية لمنصة تاجر AI",
            bt1: "اتخاذ قرارات مبنية على البيانات",
            bd1: "نساعدك على فهم طبيعة أداء محلك بالرسوم البيانية لتعرف متى تزيد كميات الإنتاج ومتى تطلق العروض.",
            bt2: "توفير تكاليف التسويق الرقمي",
            bd2: "بدلاً من استئجار شركات تسويق مكلفة، يقوم الـ AI بتوليد أفكار بوستات وحملات مخصصة لجمهورك الأردني في ثوانٍ.",
            bt3: "فهم عميق للزبائن (Insights)",
            bd3: "نقوم بتحليل الآراء واستخراج نقاط القوة وفرص التحسين لضمان استمرار رضا العملاء وتكرار زياراتهم."
        },
        en: {
            pageTitle: "Tajer AI - Main Hub",
            langBtn: "العربية",
            navUser: "Unified Dashboard",
            heroTitle: "Welcome to Tajer AI Platform",
            heroDesc: "Your comprehensive digital gateway to manage and grow your small and medium enterprise in Jordan using advanced AI algorithms. Choose a feature to get started.",
            
            title1: "Account Onboarding",
            desc1: "Customize your shop settings and define your business type to accurately guide the artificial intelligence algorithms.",
            btn1: "Start Onboarding Now",
            
            title2: "Sales Analytics Dashboard",
            desc2: "View interactive charts of your daily and monthly sales volumes, and discover peak hours and live customer insights.",
            btn2: "View Dashboard",
            
            title3: "AI Marketing Generator",
            desc3: "Generate creative social media posts, captions, hashtags, and customized Reels ideas for your store with a single click.",
            btn3: "Launch Smart Assistant",
            
            title4: "Smart Pricing Strategy",
            desc4: "Analyze demand elasticity and item production costs, allowing AI algorithms to calculate the ideal price to maximize profit securely.",
            btn4: "Launch Price Calculator",
            
            title5: "Competitor Analysis",
            desc5: "Discover strengths and weaknesses of nearby competing businesses based on geography, and exploit market gaps to your benefit.",
            btn5: "Launch Market Radar",
            
            title6: "Auto-Reply Bot",
            desc6: "Program frequently asked questions for your customers and activate instant automated responses on your social media pages.",
            btn6: "Configure Auto Replies",
            
            title7: "Smart Recommendations",
            desc7: "Browse automated advisory cards generated by the system to improve your prices, campaigns, and successfully avoid slumps.",
            btn7: "Explore Live Insights",

            title8: "AI Business Health Check",
            desc8: "Answer quick questions to let the AI evaluate your business performance and issue a 100% health score with instant advisory tips.",
            btn8: "Launch Health Check",
            
            benefitsMain: "Value Added & Digital Benefits of Tajer AI",
            bt1: "Data-Driven Decisions",
            bd1: "We help you understand your store's performance with charts to know when to increase production or launch offers.",
            bt2: "Save Digital Marketing Costs",
            bd2: "Instead of hiring expensive marketing agencies, AI generates tailored posts and campaigns for your Jordanian audience in seconds.",
            bt3: "Deep Customer Insights",
            bd3: "We analyze feedback to extract strengths and improvement opportunities to guarantee continuous customer satisfaction."
        }
    };

    function switchLanguage(lang) {
        document.getElementById('pageTitle').innerText = translations[lang].pageTitle;
        langToggleBtn.innerText = translations[lang].langBtn;
        document.getElementById('navUserText').innerText = translations[lang].navUser;
        document.getElementById('heroTitle').innerHTML = lang === 'ar' ? 'مرحباً بك في منصة Tajer <span>AI</span>' : 'Welcome to Tajer <span>AI</span> Platform';
        document.getElementById('heroDesc').innerText = translations[lang].heroDesc;
        
        // تحديث كروت الميزات السبعة
        for (let i = 1; i <= 8; i++) {
            document.getElementById(`cardTitle${i}`).innerText = translations[lang][`title${i}`];
            document.getElementById(`cardDesc${i}`).innerText = translations[lang][`desc${i}`];
            document.getElementById(`cardBtn${i}`).innerText = translations[lang][`btn${i}`];
            
            // قلب أيقونات الأسهم التوجيهية تبعا لاتجاه اللغة
            document.getElementById(`cardIcon${i}`).className = lang === 'en' ? "fa-solid fa-arrow-right" : "fa-solid fa-arrow-left";
        }

        // تحديث سيكشن الفوائد السفلي
        document.getElementById('benefitsMainTitle').innerText = translations[lang].benefitsMain;
        for (let j = 1; j <= 3; j++) {
            document.getElementById(`bTitle${j}`).innerText = translations[lang][`bt${j}`];
            document.getElementById(`bDesc${j}`).innerText = translations[lang][`bd${j}`];
        }

        // تعديل اتجاه هيكلية الصفحة
        if (lang === 'en') {
            htmlPage.setAttribute('dir', 'ltr');
            htmlPage.setAttribute('lang', 'en');
        } else {
            htmlPage.setAttribute('dir', 'rtl');
            htmlPage.setAttribute('lang', 'ar');
        }
    }

    langToggleBtn.addEventListener('click', function() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        switchLanguage(currentLang);
    });
});