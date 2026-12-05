document.addEventListener("DOMContentLoaded", function() {
    const langToggleBtn = document.getElementById('langToggleBtn');
    const htmlPage = document.getElementById('htmlPage');
    
    let currentLang = 'ar';

    // قاموس نصوص واجهة دراسة المنافسين الشامل
    const translations = {
        ar: {
            pageTitle: "Tajer AI - تحليل المنافسين الذكي",
            langBtn: "English",
            navUserText: "رادار تحليل المنافسين",
            txtHeroTitle: "تحليل المنافسين القائم على الموقع <span>Competitor Analysis</span>",
            txtHeroDesc: "اكتشف نقاط قوة وضعف المنافسين المحيطين بمنشأتك التجارية في نفس المنطقة الجغرافية. أدخل بياناتك لتقوم خوارزميات الـ AI بمسح السوق وتقديم التوصيات فوراً.",
            txtInputCardTitle: "نطاق دراسة السوق والمنطقة",
            lblShopType: "نوع المحل / النشاط التجاري",
            optShop1: "كافيه / مقهى", optShop2: "مطعم", optShop3: "صالون تجميل", optShop4: "سوبرماركت / متجر",
            lblLocation: "المنطقة الجغرافية / الحي",
            optLoc1: "شارع الجامعة الأردنية، عمان", optLoc2: "العبدلي والبلد، عمان", optLoc3: "شارع الجاردنز، عمان", optLoc4: "وسط مدينة إربد", optLoc5: "المنطقة التجارية، الزرقاء",
            lblProductName: "اسم المنتج المستهدف للمقارنة والتحليل",
            productPlaceholder: "مثال: وافل نوتيلا، قهوة أمريكانو، شاورما فرنسي",
            txtBtnAnalyze: "حلل المنافسين المحيطين",
            txtResultCardTitle: "تقرير رادار السوق الذكي",
            txtEmptyState: "حدد نوع المحل والحي المستهدف، لتستخرج الخوارزميات فجوات السوق التي يمكنك استغلالها لتميز مشروعك.",
            lblMarketGapTitle: "فجوة السوق المتاحة (فرصة ذهبية)",
            lblPriceCompTitle: "وضع المنافسة السعرية في المنطقة",
            txtNextBarTitle: "هل انتهيت من دراسة منافسيك؟",
            txtNextBarDesc: "يمكنك العودة للمحطة الرئيسية لاستكشاف باقي أدوات المساعد الذكي.",
            txtNextBtn: "العودة إلى الصفحة الرئيسية",
            loadingText: "جاري مسح المنافسين في المنطقة..."
        },
        en: {
            pageTitle: "Tajer AI - Competitor Analysis",
            langBtn: "العربية",
            navUserText: "Competitor Analysis Radar",
            txtHeroTitle: "Location-Based <span>Competitor Analysis</span>",
            txtHeroDesc: "Discover the strengths and weaknesses of competitors surrounding your business entity within the same geographical zone. Enter your parameters to scan the market instantly.",
            txtInputCardTitle: "Market Study Scope & Zone",
            lblShopType: "Business / Shop Type",
            optShop1: "Cafe / Coffee Shop", optShop2: "Restaurant", optShop3: "Beauty Salon", optShop4: "Supermarket / Store",
            lblLocation: "Geographical Location / District",
            optLoc1: "University of Jordan St, Amman", optLoc2: "Abdali & Downtown, Amman", optLoc3: "Gardens St, Amman", optLoc4: "Downtown Irbid", optLoc5: "Commercial Zone, Zarqa",
            lblProductName: "Target Product Name for Benchmarking",
            productPlaceholder: "e.g., Nutella Waffle, Americano Coffee, French Shawarma",
            txtBtnAnalyze: "Analyze Nearby Competitors",
            txtResultCardTitle: "Smart Market Radar Report",
            txtEmptyState: "Select the shop type and target district to let algorithms extract market gaps that you can exploit to distinguish your project.",
            lblMarketGapTitle: "Available Market Gap (Golden Opportunity)",
            lblPriceCompTitle: "Price Competition Status in the District",
            txtNextBarTitle: "Finished studying your competitors?",
            txtNextBarDesc: "You can return to the main hub to explore the rest of the smart assistant tools.",
            txtNextBtn: "Back to Main Hub",
            loadingText: "Scanning competitors in the area..."
        }
    };

    function updateCompetitorLanguage(lang) {
        document.getElementById('pageTitle').innerText = translations[lang].pageTitle;
        langToggleBtn.innerText = translations[lang].langBtn;
        
        const navUser = document.getElementById('navUserText');
        if (navUser) navUser.innerText = translations[lang].navUserText;
        
        document.getElementById('txtHeroTitle').innerHTML = translations[lang].txtHeroTitle;
        document.getElementById('txtHeroDesc').innerText = translations[lang].txtHeroDesc;
        document.getElementById('txtInputCardTitle').innerText = translations[lang].txtInputCardTitle;
        document.getElementById('lblShopType').innerText = translations[lang].lblShopType;
        
        document.getElementById('optShop1').innerText = translations[lang].optShop1;
        document.getElementById('optShop2').innerText = translations[lang].optShop2;
        document.getElementById('optShop3').innerText = translations[lang].optShop3;
        document.getElementById('optShop4').innerText = translations[lang].optShop4;
        
        document.getElementById('lblLocation').innerText = translations[lang].lblLocation;
        document.getElementById('optLoc1').innerText = translations[lang].optLoc1;
        document.getElementById('optLoc2').innerText = translations[lang].optLoc2;
        document.getElementById('optLoc3').innerText = translations[lang].optLoc3;
        document.getElementById('optLoc4').innerText = translations[lang].optLoc4;
        document.getElementById('optLoc5').innerText = translations[lang].optLoc5;
        
        document.getElementById('lblProductName').innerText = translations[lang].lblProductName;
        document.getElementById('compProductName').placeholder = translations[lang].productPlaceholder;
        document.getElementById('txtBtnAnalyze').innerText = translations[lang].txtBtnAnalyze;
        document.getElementById('txtResultCardTitle').innerText = translations[lang].txtResultCardTitle;
        document.getElementById('txtEmptyState').innerText = translations[lang].txtEmptyState;
        document.getElementById('lblMarketGapTitle').innerText = translations[lang].lblMarketGapTitle;
        document.getElementById('lblPriceCompTitle').innerText = translations[lang].lblPriceCompTitle;
        document.getElementById('txtNextBarTitle').innerText = translations[lang].txtNextBarTitle;
        document.getElementById('txtNextBarDesc').innerText = translations[lang].txtNextBarDesc;
        document.getElementById('txtNextBtn').innerText = translations[lang].txtNextBtn;

        // إدارة التوجيهات والمحاذاة الفلات الصافية لحقول النصوص والأيقونات
        const returnBar = document.querySelector('.global-return-bar');
        const successBox = document.getElementById('matrixSuccessBox');
        const warningBox = document.getElementById('matrixWarningBox');

        if (lang === 'en') {
            htmlPage.setAttribute('dir', 'ltr');
            htmlPage.setAttribute('lang', 'en');
            document.querySelectorAll('.form-group').forEach(el => el.style.textAlign = 'left');
            document.getElementById('compEmptyState').style.textAlign = 'left';
            if (returnBar) returnBar.style.direction = 'ltr';
            if (successBox) successBox.style.textAlign = 'left';
            if (warningBox) warningBox.style.textAlign = 'left';
        } else {
            htmlPage.setAttribute('dir', 'rtl');
            htmlPage.setAttribute('lang', 'ar');
            document.querySelectorAll('.form-group').forEach(el => el.style.textAlign = 'right');
            document.getElementById('compEmptyState').style.textAlign = 'center';
            if (returnBar) returnBar.style.direction = 'rtl';
            if (successBox) successBox.style.textAlign = 'right';
            if (warningBox) warningBox.style.textAlign = 'right';
        }

        // إذا كانت النتيجة معروضة، يتم تحديث نصوص المخرجات ديناميكياً لتقرأ باللغة الجديدة
        const outputSection = document.getElementById('compOutputSection');
        if (outputSection && !outputSection.classList.contains('hidden')) {
            document.getElementById('competitorForm').dispatchEvent(new Event('submit'));
        }
    }

    langToggleBtn.addEventListener('click', function() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updateCompetitorLanguage(currentLang);
    });

    document.getElementById('competitorForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const btnAnalyze = document.getElementById('btnAnalyze');
        const emptyState = document.getElementById('compEmptyState');
        const outputSection = document.getElementById('compOutputSection');

        const shopSelect = document.getElementById('compShopType');
        const shopText = shopSelect.options[shopSelect.selectedIndex].text;
        
        const locSelect = document.getElementById('compLocation');
        const locText = locSelect.options[locSelect.selectedIndex].text;
        
        const productName = document.getElementById('compProductName').value;

        btnAnalyze.innerHTML = `<i class="fa-solid fa-satellite-dish fa-spin"></i> ${translations[currentLang].loadingText}`;
        btnAnalyze.style.pointerEvents = 'none';

        setTimeout(() => {
            if (currentLang === 'ar') {
                document.getElementById('outMarketGap').innerText = `رصد الـ AI وجود عدد (3) منشآت تقدم خدمات من فئة "${shopText}" في منطقة (${locText}). لكن، لا أحد منهم يقدم منتج "${productName}" بجودة ممتازة أو خدمة توصيل سريعة. نوصي بالتركيز على إبراز جودة هذا المنتج كعنصر جذب أساسي لمجتمعك المحيط لتمتلك الصدارة بالحي!`;
                document.getElementById('outPriceComp').innerText = `متوسط سعر منتج "${productName}" لدى أقرب المنافسين لك يبلغ حوالي (2.60 د.أ). استراتيجية التسعير الذكي لمنصتك تقترح بدء البيع بسعر منافس يقارب (2.40 د.أ) في الأسابيع الأولى، بالتزامن مع حملة السوشيال ميديا لجذب الزبائن من المنافس القريب بسلاسة تامة.`;
            } else {
                document.getElementById('outMarketGap').innerText = `AI detected a total of (3) establishments offering "${shopText}" category services within the (${locText}) district. However, none of them offer the product "${productName}" with premium quality or fast delivery services. We recommend focusing on highlighting this product's quality as your core attraction element to claim leadership in the neighborhood!`;
                document.getElementById('outPriceComp').innerText = `The average price for "${productName}" among your closest competitors is approximately (2.60 JOD). Your platform's smart pricing strategy suggests starting sales at a competitive rate around (2.40 JOD) during the initial weeks, synced with a social media campaign to attract customers from nearby competitors seamlessly.`;
            }

            if (emptyState) emptyState.style.display = 'none';
            if (outputSection) outputSection.classList.remove('hidden');

            btnAnalyze.innerHTML = `${translations[currentLang].txtBtnAnalyze} <i class="fa-solid fa-radar"></i>`;
            btnAnalyze.style.pointerEvents = 'auto';
        }, 1200);
    });

    // تشغيل الصفحة افتراضياً بالعربي
    updateCompetitorLanguage(currentLang);
});