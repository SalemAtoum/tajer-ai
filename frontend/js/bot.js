document.addEventListener("DOMContentLoaded", function() {
    const botToggle = document.getElementById('botToggleCheckbox');
    const botStatusText = document.getElementById('botStatusText');
    const mainBotContent = document.getElementById('mainBotContent');
    const addFaqForm = document.getElementById('addFaqForm');
    const faqContainer = document.getElementById('faqContainer');
    const langToggleBtn = document.getElementById('langToggleBtn');
    const htmlPage = document.getElementById('htmlPage');

    let currentLang = 'ar';

    // قاموس نصوص واجهة البوت الذكي الشامل
    const translations = {
        ar: {
            pageTitle: "Tajer AI - بوت الرد التلقائي الذكي",
            langBtn: "English",
            navUserText: "مدير المحادثات الذكي",
            txtHeroTitle: "مساعد الرد الآلي الذكي Auto-Reply Bot",
            txtHeroDesc: "قم ببرمجة الأسئلة الشائعة لزبائنك وتفعيل الرد التلقائي الفوري لصفحات محلك على منصات السوشيال ميديا لتوفر وقتك وتضمن عدم ضياع أي طلب.",
            statusActive: "البوت يعمل الآن",
            statusInactive: "البوت معطل حالياً",
            txtInputCardTitle: "إضافة استجابة برمجية جديدة",
            lblNewQuestion: "السؤال المتوقع من الزبون (الكلمة المفتاحية)",
            questionPlaceholder: "مثال: بكم السعر؟ وين موقعكم؟",
            lblNewAnswer: "الرد الآلي المقترح بواسطة الذكاء الاصطناعي",
            answerPlaceholder: "أدخل نص الإجابة الواضحة التي ستصل للزبون فوراً...",
            txtBtnAdd: "إضافة الرد للمنظومة",
            txtResultCardTitle: "قائمة الأسئلة الشائعة النشطة حالياً",
            txtNextBarTitle: "هل انتهيت من تهيئة ردود البوت؟",
            txtNextBarDesc: "يمكنك العودة للمحطة الرئيسية الموحدة لاستكشاف باقي أدوات المساعد الذكي.",
            txtNextBtn: "العودة إلى الصفحة الرئيسية",
            alertSuccess: "تمت إضافة السؤال المبرمج بنجاح وتحديث قاعدة بيانات البوت! 🤖✅",
            
            // الأسئلة الافتراضية المدمجة
            qPrefix: "❓ زبون يسأل:",
            aPrefix: "💬 الرد التلقائي:",
            defQ1: "وين موقعكم وأوقات الدوام؟",
            defA1: "أهلاً بك يا غالي! موقعنا في عمان - شارع الجامعة الأردنية بجانب منشأة التميز. نستقبلكم بكل حب يومياً من الساعة 10:00 صباحاً وحتى 11:00 مساءً. حياكم الله!",
            defQ2: "في توصيل للمحافظات؟",
            defA2: "نعم متوفر يا فندم! التوصيل داخل عمان بقيمة 2 د.أ، ولجميع محافظات المملكة الأردنية الهاشمية بقيمة 3 د.أ فقط. يصلك طلبك خلال 24 إلى 48 ساعة كحد أقصى."
        },
        en: {
            pageTitle: "Tajer AI - Auto-Reply Bot",
            langBtn: "العربية",
            navUserText: "Smart Conversation Manager",
            txtHeroTitle: "Smart Automated Assistant Auto-Reply Bot",
            txtHeroDesc: "Program your customers' frequently asked questions and activate instant auto-replies for your shop's pages on social media platforms to save your time and secure every order.",
            statusActive: "Bot is active now",
            statusInactive: "Bot is currently disabled",
            txtInputCardTitle: "Add New Programmed Response",
            lblNewQuestion: "Expected Customer Question (Keyword)",
            questionPlaceholder: "e.g., What is the price? Where is your location?",
            lblNewAnswer: "Suggested Auto Response by AI",
            answerPlaceholder: "Enter the clear answer text that will reach the customer instantly...",
            txtBtnAdd: "Add Response to System",
            txtResultCardTitle: "Currently Active FAQ List",
            txtNextBarTitle: "Finished configuring bot responses?",
            txtNextBarDesc: "You can return to the unified main hub to explore the rest of the smart assistant tools.",
            txtNextBtn: "Back to Main Hub",
            alertSuccess: "Programmed question added successfully and bot database updated! 🤖✅",
            
            // الأسئلة الافتراضية المدمجة
            qPrefix: "❓ Customer asks:",
            aPrefix: "💬 Auto Reply:",
            defQ1: "Where is your location and working hours?",
            defA1: "Welcome, dear! Our location is in Amman - University of Jordan Street, next to Excellence Facility. We happily welcome you daily from 10:00 AM until 11:00 PM. Blessings!",
            defQ2: "Is delivery available to governorates?",
            defA2: "Yes, sir! Delivery within Amman costs 2 JOD, and to all governorates of the Hashemite Kingdom of Jordan costs only 3 JOD. Your order will reach you within 24 to 48 hours max."
        }
    };

    function renderDefaultFaqs(lang) {
        faqContainer.innerHTML = `
            <div class="faq-item">
                <div class="faq-question">${translations[lang].qPrefix} "${translations[lang].defQ1}"</div>
                <div class="faq-answer">${translations[lang].aPrefix} ${translations[lang].defA1}</div>
            </div>
            <div class="faq-item">
                <div class="faq-question">${translations[lang].qPrefix} "${translations[lang].defQ2}"</div>
                <div class="faq-answer">${translations[lang].aPrefix} ${translations[lang].defA2}</div>
            </div>
        `;
    }

    function updateBotLanguage(lang) {
        document.getElementById('pageTitle').innerText = translations[lang].pageTitle;
        langToggleBtn.innerText = translations[lang].langBtn;
        
        const navUser = document.getElementById('navUserText');
        if (navUser) navUser.innerText = translations[lang].navUserText;

        document.getElementById('txtHeroTitle').innerHTML = lang === 'ar' ? 'مساعد الرد الآلي الذكي <span>Auto-Reply Bot</span>' : 'Smart Automated Assistant <span>Auto-Reply Bot</span>';
        document.getElementById('txtHeroDesc').innerText = translations[lang].txtHeroDesc;
        
        if (botToggle.checked) {
            botStatusText.innerText = translations[lang].statusActive;
        } else {
            botStatusText.innerText = translations[lang].statusInactive;
        }

        document.getElementById('txtInputCardTitle').innerText = translations[lang].txtInputCardTitle;
        document.getElementById('lblNewQuestion').innerText = translations[lang].lblNewQuestion;
        document.getElementById('newQuestion').placeholder = translations[lang].questionPlaceholder;
        document.getElementById('lblNewAnswer').innerText = translations[lang].lblNewAnswer;
        document.getElementById('newAnswer').placeholder = translations[lang].answerPlaceholder;
        document.getElementById('txtBtnAdd').innerText = translations[lang].txtBtnAdd;
        document.getElementById('txtResultCardTitle').innerText = translations[lang].txtResultCardTitle;
        document.getElementById('txtNextBarTitle').innerText = translations[lang].txtNextBarTitle;
        document.getElementById('txtNextBarDesc').innerText = translations[lang].txtNextBarDesc;
        document.getElementById('txtNextBtn').innerText = translations[lang].txtNextBtn;

        renderDefaultFaqs(lang);

        if (lang === 'en') {
            htmlPage.setAttribute('dir', 'ltr');
            htmlPage.setAttribute('lang', 'en');
            document.querySelectorAll('.form-group').forEach(el => el.style.textAlign = 'left');
            document.getElementById('addFaqForm').querySelectorAll('input, textarea').forEach(el => el.style.textAlign = 'left');
            
            const returnBar = document.querySelector('.global-return-bar');
            if (returnBar) returnBar.style.direction = 'ltr';
            
            const iconNext = document.getElementById('iconNextBtn');
            if (iconNext) iconNext.className = "fa-solid fa-arrow-right";
        } else {
            htmlPage.setAttribute('dir', 'rtl');
            htmlPage.setAttribute('lang', 'ar');
            document.querySelectorAll('.form-group').forEach(el => el.style.textAlign = 'right');
            document.getElementById('addFaqForm').querySelectorAll('input, textarea').forEach(el => el.style.textAlign = 'right');
            
            const returnBar = document.querySelector('.global-return-bar');
            if (returnBar) returnBar.style.direction = 'rtl';
            
            const iconNext = document.getElementById('iconNextBtn');
            if (iconNext) iconNext.className = "fa-solid fa-house";
        }
    }

    botToggle.addEventListener('change', function() {
        if (this.checked) {
            botStatusText.innerText = translations[currentLang].statusActive;
            botStatusText.style.color = "#22c55e";
            mainBotContent.classList.remove('disabled-opacity');
        } else {
            botStatusText.innerText = translations[currentLang].statusInactive;
            botStatusText.style.color = "#ef4444";
            mainBotContent.classList.add('disabled-opacity');
        }
    });

    addFaqForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const qText = document.getElementById('newQuestion').value;
        const aText = document.getElementById('newAnswer').value;

        const newItem = document.createElement('div');
        newItem.className = 'faq-item';
        newItem.innerHTML = `
            <div class="faq-question">${translations[currentLang].qPrefix} "${qText}"</div>
            <div class="faq-answer">${translations[currentLang].aPrefix} ${aText}</div>
        `;

        faqContainer.insertBefore(newItem, faqContainer.firstChild);
        addFaqForm.reset();
        alert(translations[currentLang].alertSuccess);
    });

    updateBotLanguage(currentLang);

    langToggleBtn.addEventListener('click', function() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updateBotLanguage(currentLang);
    });
});