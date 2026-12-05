document.addEventListener("DOMContentLoaded", function() {
    const langToggleBtn = document.getElementById('langToggleBtn');
    const htmlPage = document.getElementById('htmlPage');
    
    let currentLang = 'ar';

    // قاموس نصوص واجهة التسعير الشامل
    const translations = {
        ar: {
            pageTitle: "Tajer AI - خوارزمية التسعير الذكي",
            langBtn: "English",
            navUserText: "مساعد التسعير الذكي",
            txtHeroTitle: "خوارزمية التسعير الذكي",
            txtHeroDesc: "ادرس مرونة الطلب وتكلفة إنتاج موادك في السوق الأردني، لتقوم خوارزميات الـ AI بحساب السعر المثالي لتعظيم أرباحك الصافية بأمان وبناء استراتيجية تسعير تنافسية.",
            txtInputCardTitle: "بيانات المنتج الحالي",
            lblProdName: "اسم المنتج",
            prodPlaceholder: "مثال: سبانيش لاتيه بارد، وجبة شاورما دبل",
            lblProdCost: "تكلفة المنتج الإجمالية (د.أ)",
            lblCurrentPrice: "السعر الحالي للبيع (د.أ)",
            lblDemandLevel: "حجم ومعدل الطلب الحالي بالسوق",
            optDemandLow: "منخفض (الحركة هادئة على المنتج)",
            optDemandMed: "متوسط (طلب اعتيادي مستقر)",
            optDemandHigh: "عالي (إقبال كبير جداً وطلب متزايد)",
            txtBtnCalc: "احسب السعر المثالي",
            txtResultCardTitle: "توصية التسعير الذكية",
            txtEmptyState: "أدخل بيانات مبيعات وتكلفة منتجك، وسيقوم الـ AI بحساب السعر الأنسب لزيادة أرباحك.",
            lblSuggestedPriceTitle: "السعر المثالي المقترح بواسطة الـ AI",
            lblAnalysisTitle: "تحليل واستراتيجية التسعير",
            txtNextBarTitle: "هل انتهيت من ضبط أسعار موادك؟",
            txtNextBarDesc: "يمكنك العودة للمحطة الرئيسية الموحدة لاستكشاف باقي أدوات المساعد الذكي.",
            txtNextBtn: "العودة إلى الصفحة الرئيسية",
            currency: "د.أ",
            loadingText: "جاري تحليل مرونة الطلب..."
        },
        en: {
            pageTitle: "Tajer AI - Smart Pricing Strategy",
            langBtn: "العربية",
            navUserText: "Smart Pricing Assistant",
            txtHeroTitle: "Smart Pricing Algorithm",
            txtHeroDesc: "Analyze demand elasticity and production costs in the Jordanian market, allowing AI algorithms to calculate the optimal price to maximize your net profit securely.",
            txtInputCardTitle: "Current Product Data",
            lblProdName: "Product Name",
            prodPlaceholder: "e.g., Iced Spanish Latte, Double Shawarma Meal",
            lblProdCost: "Total Product Cost (JOD)",
            lblCurrentPrice: "Current Selling Price (JOD)",
            lblDemandLevel: "Current Market Demand Volume",
            optDemandLow: "Low (Slow movement on the product)",
            optDemandMed: "Medium (Stable and normal demand)",
            optDemandHigh: "High (Very high interest and increasing demand)",
            txtBtnCalc: "Calculate Optimal Price",
            txtResultCardTitle: "Smart Pricing Recommendation",
            txtEmptyState: "Enter your product sales and cost data, and the AI will calculate the best price to increase your profits.",
            lblSuggestedPriceTitle: "Optimal Price Suggested by AI",
            lblAnalysisTitle: "Pricing Strategy & Analysis",
            txtNextBarTitle: "Finished adjusting your product prices?",
            txtNextBarDesc: "You can return to the main hub to explore the rest of the smart assistant tools.",
            txtNextBtn: "Back to Main Hub",
            currency: "JOD",
            loadingText: "Analyzing demand elasticity..."
        }
    };

    function updatePricingLanguage(lang) {
        document.getElementById('pageTitle').innerText = translations[lang].pageTitle;
        langToggleBtn.innerText = translations[lang].langBtn;
        
        // منع الـ crash بفحص وجود العنصر في الهيدر
        const navUser = document.getElementById('navUserText');
        if (navUser) navUser.innerText = translations[lang].navUserText;

        document.getElementById('txtHeroTitle').innerText = translations[lang].txtHeroTitle;
        document.getElementById('txtHeroDesc').innerText = translations[lang].txtHeroDesc;
        document.getElementById('txtInputCardTitle').innerText = translations[lang].txtInputCardTitle;
        document.getElementById('lblProdName').innerText = translations[lang].lblProdName;
        document.getElementById('prodName').placeholder = translations[lang].prodPlaceholder;
        document.getElementById('lblProdCost').innerText = translations[lang].lblProdCost;
        document.getElementById('lblCurrentPrice').innerText = translations[lang].lblCurrentPrice;
        document.getElementById('lblDemandLevel').innerText = translations[lang].lblDemandLevel;
        
        document.getElementById('optDemandLow').innerText = translations[lang].optDemandLow;
        document.getElementById('optDemandMed').innerText = translations[lang].optDemandMed;
        document.getElementById('optDemandHigh').innerText = translations[lang].optDemandHigh;
        
        document.getElementById('txtBtnCalc').innerText = translations[lang].txtBtnCalc;
        document.getElementById('txtResultCardTitle').innerText = translations[lang].txtResultCardTitle;
        document.getElementById('txtEmptyState').innerText = translations[lang].txtEmptyState;
        document.getElementById('lblSuggestedPriceTitle').innerText = translations[lang].lblSuggestedPriceTitle;
        document.getElementById('lblAnalysisTitle').innerText = translations[lang].lblAnalysisTitle;

        document.getElementById('txtNextBarTitle').innerText = translations[lang].txtNextBarTitle;
        document.getElementById('txtNextBarDesc').innerText = translations[lang].txtNextBarDesc;
        document.getElementById('txtNextBtn').innerText = translations[lang].txtNextBtn;

        if (lang === 'en') {
            htmlPage.setAttribute('dir', 'ltr');
            htmlPage.setAttribute('lang', 'en');
            document.querySelectorAll('.form-group').forEach(el => el.style.textAlign = 'left');
            document.getElementById('pricingEmptyState').style.textAlign = 'left';
            
            const returnBar = document.querySelector('.global-return-bar');
            if (returnBar) returnBar.style.direction = 'ltr';
        } else {
            htmlPage.setAttribute('dir', 'rtl');
            htmlPage.setAttribute('lang', 'ar');
            document.querySelectorAll('.form-group').forEach(el => el.style.textAlign = 'right');
            document.getElementById('pricingEmptyState').style.textAlign = 'center';
            
            const returnBar = document.querySelector('.global-return-bar');
            if (returnBar) returnBar.style.direction = 'rtl';
        }

        // تحديث العملة المكتوبة بالسعر إذا كانت النتيجة ظاهرة
        const outputSection = document.getElementById('pricingOutputSection');
        if (outputSection && !outputSection.classList.contains('hidden')) {
            const currentPriceText = document.getElementById('suggestedPrice').innerText;
            const priceValue = parseFloat(currentPriceText);
            if (!isNaN(priceValue)) {
                document.getElementById('suggestedPrice').innerText = `${priceValue.toFixed(2)} ${translations[lang].currency}`;
            }
        }
    }

    langToggleBtn.addEventListener('click', function() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updatePricingLanguage(currentLang);
    });

    document.getElementById('pricingForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const calcBtn = document.getElementById('calcBtn');
        const emptyState = document.getElementById('pricingEmptyState');
        const outputSection = document.getElementById('pricingOutputSection');

        const productName = document.getElementById('prodName').value;
        const cost = parseFloat(document.getElementById('prodCost').value);
        const currentPrice = parseFloat(document.getElementById('prodCurrentPrice').value);
        const demand = document.getElementById('demandLevel').value;

        calcBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translations[currentLang].loadingText}`;
        calcBtn.style.pointerEvents = 'none';

        setTimeout(() => {
            let optimalPrice = currentPrice;
            let explanation = "";

            if (demand === "عالي" || demand === "High") {
                optimalPrice = (cost * 1.5) + (currentPrice * 0.1);
                if (optimalPrice <= currentPrice) optimalPrice = currentPrice * 1.15;
                
                if (currentLang === 'ar') {
                    explanation = `بما أن معدل الإقبال على منتج "${productName}" يعتبر عالي جداً في السوق حالياً، فإن خوارزميات الـ AI تنصح برفع السعر إلى ${optimalPrice.toFixed(2)} د.أ لتعظيم أرباحك الصافية دون التأثير على حجم المبيعات الإجمالي نظراً لقوة رغبة الشراء.`;
                } else {
                    explanation = `Since the demand rate for "${productName}" is currently very high in the market, AI algorithms recommend increasing the price to ${optimalPrice.toFixed(2)} JOD to maximize your net profits without affecting total sales volume due to strong purchasing intent.`;
                }
            } else if (demand === "منخفض" || demand === "Low") {
                optimalPrice = currentPrice * 0.9;
                if (optimalPrice < cost) optimalPrice = cost * 1.1; 
                
                if (currentLang === 'ar') {
                    explanation = `يواجه منتج "${productName}" تراجعاً ملحوظاً في الطلب حالياً. تنصح المنصة بتقديم سعر تشجيعي مخفض بقيمة ${optimalPrice.toFixed(2)} د.أ لإعادة تنشيط المبيعات وتصريف المخزون مع الحفاظ على هامش أمان فوق تكلفة الإنتاج الكلية.`;
                } else {
                    explanation = `The product "${productName}" is currently facing a noticeable decline in demand. The platform suggests offering an attractive discounted price of ${optimalPrice.toFixed(2)} JOD to revitalize sales and clear inventory while maintaining a safe margin above total production cost.`;
                }
            } else {
                optimalPrice = cost * 1.35;
                if (Math.abs(optimalPrice - currentPrice) < 0.1) optimalPrice = currentPrice * 1.05;
                
                if (currentLang === 'ar') {
                    explanation = `حجم الطلب على منتج "${productName}" مستقر وبمعدل طبيعي. السعر المقترح بقيمة ${optimalPrice.toFixed(2)} د.أ يضمن لك نقطة توازن مثالية بين تغطية التكاليف التشغيلية وتحقيق هامش ربح ممتاز يبلغ حوالي 35%.`;
                } else {
                    explanation = `The demand volume for "${productName}" is stable and at a normal rate. The suggested price of ${optimalPrice.toFixed(2)} JOD guarantees an ideal equilibrium point between covering operational costs and achieving an excellent profit margin of around 35%.`;
                }
            }

            document.getElementById('suggestedPrice').innerText = `${optimalPrice.toFixed(2)} ${translations[currentLang].currency}`;
            document.getElementById('priceExplanation').innerText = explanation;

            emptyState.style.display = 'none';
            outputSection.classList.remove('hidden');

            calcBtn.innerHTML = `${translations[currentLang].txtBtnCalc} <i class="fa-solid fa-wand-magic-sparkles"></i>`;
            calcBtn.style.pointerEvents = 'auto';
        }, 1000);
    });

    // تهيئة الصفحة باللغة الافتراضية
    updatePricingLanguage(currentLang);
});