document.addEventListener("DOMContentLoaded", function() {
    const marketingForm = document.getElementById('marketingForm');
    const submitBtn = document.getElementById('submitBtn');
    const emptyState = document.getElementById('emptyState');
    const outputSection = document.getElementById('outputSection');
    const langToggleBtn = document.getElementById('langToggleBtn');
    const htmlPage = document.getElementById('htmlPage');
    
    let currentLang = 'ar';

    // قاموس الترجمات الشامل والنظيف المطابق للهيدر والفوتر الجديد
    const translations = {
        ar: {
            pageTitle: "Tajer AI - صانع المحتوى التسويقي",
            langBtn: "English",
            txtInputCardTitle: "تحديد خيارات الحملة الإعلانية",
            lblShopType: "نوع المحل / النشاط التجاري",
            optShop1: "كافيه / مقهى", optShop2: "مطعم", optShop3: "صالون تجميل / حلاقة", optShop4: "متجر ألبسة",
            lblProductName: "اسم المنتج أو العرض الترويجي",
            productPlaceholder: "مثال: عرض نهاية الأسبوع على الاسبريسو، أو كولكشن الصيف",
            lblPostType: "نوع البوست المطلوب",
            optPost1: "إعلان ترويجي لمنتج", optPost2: "مسابقة وتفاعل", optPost3: "إعلان رسمي / افتتاح",
            lblPostTone: "نبرة وأسلوب الكتابة (Tone)",
            optTone1: "شبابي", optTone2: "رسمي", optTone3: "مرح",
            txtBtnGenerate: "توليد المحتوى التسويقي",
            txtResultCardTitle: "المحتوى المولد بواسطة الـ AI",
            txtEmptyState: "أدخل خيارات الحملة على اليمين ثم اضغط \"توليد المحتوى\" ليقوم الـ AI بصياغة أفكارك.",
            lblOutPostTitle: "نص منشور السوشيال ميديا (Post Body)",
            lblOutHashtagsTitle: "الكابشن والهاشتاغات المقترحة",
            lblOutReelsTitle: "فكرة مقطع ريلز مقترحة (Reels Idea)",
            loadingText: "جاري التفكير والتوليد الذكي...",
            copyAlert: "تم نسخ النص المختار بنجاح إلى الحافظة! Clipboard ✅",
            footerTitle: "هل انتهيت من توليد حملتك الإعلانية؟",
            footerDesc: "عد للمحطة الرئيسية الموحدة لإدارة بقية خيارات مشروعك.",
            footerBtn: "العودة إلى الصفحة الرئيسية"
        },
        en: {
            pageTitle: "Tajer AI - Marketing Content Generator",
            langBtn: "العربية",
            txtInputCardTitle: "Define Campaign Options",
            lblShopType: "Business / Shop Type",
            optShop1: "Cafe / Coffee Shop", optShop2: "Restaurant", optShop3: "Beauty Salon / Barber", optShop4: "Clothing Store",
            lblProductName: "Product Name or Promo Offer",
            productPlaceholder: "e.g., Weekend special discount on Espresso, Summer Collection",
            lblPostType: "Required Post Type",
            optPost1: "Product Promotional Ad", optPost2: "Contest & Engagement", optPost3: "Official Announcement / Opening",
            lblPostTone: "Writing Tone / Style",
            optTone1: "Youthful / Casual", optTone2: "Formal / Professional", optTone3: "Witty / Humorous",
            txtBtnGenerate: "Generate Marketing Content",
            txtResultCardTitle: "AI Generated Content",
            txtEmptyState: "Enter campaign choices on the right then click 'Generate Content' to let AI craft your ideas.",
            lblOutPostTitle: "Social Media Post Body",
            lblOutHashtagsTitle: "Suggested Caption & Hashtags",
            lblOutReelsTitle: "Recommended Reels Idea",
            loadingText: "Thinking and generating smartly...",
            copyAlert: "Selected text copied successfully to clipboard! ✅",
            footerTitle: "Finished creating your ad campaign?",
            footerDesc: "Go back to the unified dashboard to explore other smart tools.",
            footerBtn: "Back to Main Hub"
        }
    };

function updateMarketingLanguage(lang) {
        // تحديث النصوص الأساسية وحمايتها من الـ null
        if(document.getElementById('pageTitle')) document.getElementById('pageTitle').innerText = translations[lang].pageTitle;
        if(langToggleBtn) langToggleBtn.innerText = translations[lang].langBtn;
        
        if(document.getElementById('txtInputCardTitle')) document.getElementById('txtInputCardTitle').innerText = translations[lang].txtInputCardTitle;
        if(document.getElementById('lblShopType')) document.getElementById('lblShopType').innerText = translations[lang].lblShopType;
        
        if(document.getElementById('optShop1')) document.getElementById('optShop1').innerText = translations[lang].optShop1;
        if(document.getElementById('optShop2')) document.getElementById('optShop2').innerText = translations[lang].optShop2;
        if(document.getElementById('optShop3')) document.getElementById('optShop3').innerText = translations[lang].optShop3;
        if(document.getElementById('optShop4')) document.getElementById('optShop4').innerText = translations[lang].optShop4;
        
        if(document.getElementById('lblProductName')) document.getElementById('lblProductName').innerText = translations[lang].lblProductName;
        if(document.getElementById('productName')) document.getElementById('productName').placeholder = translations[lang].productPlaceholder;
        if(document.getElementById('lblPostType')) document.getElementById('lblPostType').innerText = translations[lang].lblPostType;
        
        if(document.getElementById('optPost1')) document.getElementById('optPost1').innerText = translations[lang].optPost1;
        if(document.getElementById('optPost2')) document.getElementById('optPost2').innerText = translations[lang].optPost2;
        if(document.getElementById('optPost3')) document.getElementById('optPost3').innerText = translations[lang].optPost3;
        
        if(document.getElementById('lblPostTone')) document.getElementById('lblPostTone').innerText = translations[lang].lblPostTone;
        
        if(document.getElementById('optTone1')) document.getElementById('optTone1').innerText = translations[lang].optTone1;
        if(document.getElementById('optTone2')) document.getElementById('optTone2').innerText = translations[lang].optTone2;
        if(document.getElementById('optTone3')) document.getElementById('optTone3').innerText = translations[lang].optTone3;
        
        if(document.getElementById('txtBtnGenerate')) document.getElementById('txtBtnGenerate').innerText = translations[lang].txtBtnGenerate;
        if(document.getElementById('txtResultCardTitle')) document.getElementById('txtResultCardTitle').innerText = translations[lang].txtResultCardTitle;
        if(document.getElementById('txtEmptyState')) document.getElementById('txtEmptyState').innerText = translations[lang].txtEmptyState;
        
        if(document.getElementById('lblOutPostTitle')) document.getElementById('lblOutPostTitle').innerText = translations[lang].lblOutPostTitle;
        if(document.getElementById('lblOutHashtagsTitle')) document.getElementById('lblOutHashtagsTitle').innerText = translations[lang].lblOutHashtagsTitle;
        if(document.getElementById('lblOutReelsTitle')) document.getElementById('lblOutReelsTitle').innerText = translations[lang].lblOutReelsTitle;

        // تحديث نصوص الفوتر الموحد
        const footerTextContainer = document.getElementById('returnBarText');
        if (footerTextContainer) {
            footerTextContainer.innerHTML = `
                <h4 style="font-weight: 700; font-size: 1rem; color: #0f172a; margin: 0 0 5px 0;">${translations[lang].footerTitle}</h4>
                <p style="font-size: 0.85rem; color: #64748b; margin: 0;">${translations[lang].footerDesc}</p>
            `;
        }
        if(document.getElementById('txtReturnBtnText')) document.getElementById('txtReturnBtnText').innerText = translations[lang].footerBtn;

        // التثبيت الجذري والمحمي للفوتر كـ مستطيل كامل ممتد مية بالمية (image_074d73.png)
        const footerBar = document.getElementById('footerReturnBar');
        if (footerBar) {
            footerBar.style.setProperty('display', 'flex', 'important');
            footerBar.style.setProperty('width', '100%', 'important');
            footerBar.style.setProperty('max-width', '100%', 'important');
            footerBar.style.setProperty('box-sizing', 'border-box', 'important');
        }

        if (lang === 'en') {
            htmlPage.setAttribute('dir', 'ltr');
            htmlPage.setAttribute('lang', 'en');
            
            if (footerBar) footerBar.style.setProperty('flex-direction', 'row-reverse', 'important'); // الزر يمين والنص يسار
            if (footerTextContainer) footerTextContainer.style.setProperty('text-align', 'left', 'important');
            
            document.querySelectorAll('.form-group').forEach(el => el.style.textAlign = 'left');
            document.querySelectorAll('.global-matrix-box').forEach(el => el.style.textAlign = 'left');
            document.querySelectorAll('.result-text').forEach(el => { el.style.paddingLeft = '0'; el.style.paddingRight = '45px'; });
        } else {
            htmlPage.setAttribute('dir', 'rtl');
            htmlPage.setAttribute('lang', 'ar');
            
            if (footerBar) footerBar.style.setProperty('flex-direction', 'row', 'important'); // الترتيب الطبيعي العربي
            if (footerTextContainer) footerTextContainer.style.setProperty('text-align', 'right', 'important');
            
            document.querySelectorAll('.form-group').forEach(el => el.style.textAlign = 'right');
            document.querySelectorAll('.global-matrix-box').forEach(el => el.style.textAlign = 'right');
            document.querySelectorAll('.result-text').forEach(el => { el.style.paddingRight = '0'; el.style.paddingLeft = '45px'; });
        }
    }

    // تفعيل الكليك على كبسة الترجمة الموحدة بالهيدر
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', function() {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            updateMarketingLanguage(currentLang);
            
            // إعادة تقديم الفورم ديناميكياً لتحديث لغة كروت الـ AI المخرجة فوراً إذا كانت ظاهرة
            if (!outputSection.classList.contains('hidden')) {
                document.getElementById('marketingForm').dispatchEvent(new Event('submit'));
            }
        });
    }

    // معالجة حدث الـ Submit والتوليد المتزامن
    if (marketingForm) {
        marketingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const shopSelect = document.getElementById('shopType');
            const shopText = shopSelect.options[shopSelect.selectedIndex].text;
            const productText = document.getElementById('productName').value;
            
            const toneSelect = document.getElementById('postTone');
            const toneText = toneSelect.options[toneSelect.selectedIndex].text;

            submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translations[currentLang].loadingText}`;
            submitBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                if (currentLang === 'ar') {
                    document.getElementById('outPost').innerText = 
                        `يا جماعة الخير، جماعة الـ ${shopText} تجمعوا هون! 😍\n\nأطلقنا لكم خصيصاً ${productText} بطعم وأسلوب مجهز على كيف كيفكم. الترتيب من الآخر والنكهة خرافية وما بتتفوت نهائياً.\n\nمنشن لصاحبك الي لازم يعزمك اليوم واحكيله تاجر AI حكالك فرجيني كرمك! 😉`;

                    document.getElementById('outHashtags').innerText = 
                        `🔥 العرض الأقوى في عمان متوفر الآن!\n📍 تفضلوا بزيارتنا أو اطلبوا مباشرة.\n\n#الأردن #عمان #تجارة_ذكية #Tajer_AI #Jordan #Amman #ShopLocal`;

                    document.getElementById('outReels').innerText = 
                        `اللقطة الأولى: تصوير سينمائي سريع وتكبير زاوية (Zoom-in) على الـ ${productText} مع صوت حركي قوي في الخلفية لجذب انتباه المتابع خلال أول ثانيتين.\n\nاللقطة الثانية: ردة فعل زبون حقيقية ومرحة وهو يجرب العرض ومكتوب على الشاشة بأسلوب ${toneText}: "النكهة الي بتعدل المزاج!".`;
                } else {
                    document.getElementById('outPost').innerText = 
                        `Attention everyone! Calling all ${shopText} lovers! 😍\n\nWe have specially launched ${productText} crafted just the way you like it. Absolutely premium quality and an unforgettable taste that you cannot miss.\n\nTag a friend who owes you a treat and tell them Tajer AI says it's time to step up! 😉`;

                    document.getElementById('outHashtags').innerText = 
                        `🔥 The strongest offer in Amman is live now!\n📍 Visit us today or order directly.\n\n#Jordan #Amman #SmartBusiness #Tajer_AI #ShopLocal # AmmanOffers`;

                    document.getElementById('outReels').innerText = 
                        `Scene 1: Fast cinematic zoom-in shot focusing closely on the ${productText} with an energetic audio beat in the background to hook the viewers within the first 2 seconds.\n\nScene 2: Genuine, joyful reaction of a customer trying the offer, with an on-screen text overlay in a ${toneText} style: "The perfect flavor to fix your mood!".`;
                }

                if(emptyState) emptyState.classList.add('hidden');
                if(outputSection) outputSection.classList.remove('hidden');

                submitBtn.innerHTML = `${translations[currentLang].txtBtnGenerate} <i class="fa-solid fa-wand-magic-sparkles"></i>`;
                submitBtn.style.pointerEvents = 'auto';
            }, 1000);
        });
    }

    // تفعيل وظيفة النسخ الحية للماتريكس
    window.copyText = function(elementId) {
        const textToCopy = document.getElementById(elementId).innerText;
        navigator.clipboard.writeText(textToCopy).then(() => {
            alert(translations[currentLang].copyAlert);
        }).catch(err => {
            console.error('Failed to copy text:', err);
        });
    };

    // تشغيل الدالة لبناء الصفحة الافتراضية أولاً بسلام
    updateMarketingLanguage(currentLang);
});