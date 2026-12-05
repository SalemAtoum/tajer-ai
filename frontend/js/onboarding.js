const langToggle = document.getElementById('langToggle');
const htmlPage = document.getElementById('htmlPage');
let currentLang = 'ar';

function toggleLanguage() {
    if (currentLang === 'ar') {
        currentLang = 'en';
        langToggle.innerText = 'العربية';
        htmlPage.setAttribute('dir', 'ltr');
        htmlPage.setAttribute('lang', 'en');
        
        // تعديل محاذاة الحقول والكتل لتناسب وضع الـ LTR العالمي للمنصة
        document.querySelectorAll('.form-group').forEach(group => group.style.textAlign = 'left');
        document.querySelectorAll('.global-matrix-box').forEach(box => box.style.textAlign = 'left');
        const returnBarText = document.getElementById('returnBarText');
        if (returnBarText) returnBarText.style.textAlign = 'left';
    } else {
        currentLang = 'ar';
        langToggle.innerText = 'English';
        htmlPage.setAttribute('dir', 'rtl');
        htmlPage.setAttribute('lang', 'ar');
        
        // العودة لوضع الـ RTL الطبيعي المتناسق
        document.querySelectorAll('.form-group').forEach(group => group.style.textAlign = 'right');
        document.querySelectorAll('.global-matrix-box').forEach(box => box.style.textAlign = 'right');
        const returnBarText = document.getElementById('returnBarText');
        if (returnBarText) returnBarText.style.textAlign = 'right';
    }

    // حلقة برمجية شاملة لتطبيق الترجمة على كافة النصوص الحية (عناوين، كروت، بنرات، وشريط العودة)
    document.querySelectorAll('[data-ar]').forEach(element => {
        element.innerText = element.getAttribute(`data-${currentLang}`);
    });

    // ترجمة نصوص التلميح (Placeholders) لحقول المخرجات ديناميكياً
    const storeNameInput = document.getElementById('storeName');
    if (storeNameInput) {
        if (currentLang === 'en') {
            storeNameInput.setAttribute('placeholder', 'e.g., East Restaurant, Happiness Cafe');
        } else {
            storeNameInput.setAttribute('placeholder', 'مثال: مطعم الشرق، كافيه السعادة');
        }
    }
}

langToggle.addEventListener('click', toggleLanguage);

document.getElementById('onboardingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // حفظ اسم المنشأة محلياً ليتم سحبه في شاشة الـ Dashboard تفادياً للـ undefined
    const storeNameVal = document.getElementById('storeName').value;
    localStorage.setItem('storeName', storeNameVal);

    const storeData = {
        name: storeNameVal,
        type: document.getElementById('storeType').value,
        languagePreference: document.getElementById('systemLang').value
    };

    console.log("البيانات الجاهزة لقاعدة البيانات والباك إند:", storeData);

    // تحديث نص زر الحفظ التأسيسي بناءً على اللغة المفعلة حالياً
    const btnTextSpan = document.getElementById('btnText');
    if (btnTextSpan) {
        btnTextSpan.innerHTML = currentLang === 'ar' ? '<i class="fa-solid fa-spinner fa-spin"></i> جاري حفظ وإعداد نظامك...' : '<i class="fa-solid fa-spinner fa-spin"></i> Saving configurations...';
    }

    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1200);
});