const loginSection = document.getElementById('loginSection');
const signUpSection = document.getElementById('signUpSection');
const goToSignUp = document.getElementById('goToSignUp');
const goToLogin = document.getElementById('goToLogin');
const langToggleBtn = document.getElementById('langToggleBtn');
const htmlPage = document.getElementById('htmlPage');

// حالة اللغة الافتراضية (العربية)
let currentLang = 'ar';

// قاموس الترجمة الموحد لجميع عناصر الصفحة
const translations = {
    ar: {
        pageTitle: "Tajer AI - بوابة التحكم",
        langBtn: "English",
        loginTitle: "تسجيل الدخول",
        loginSubText: "ليس لديك حساب؟",
        goToSignUp: "أنشئ حساباً الآن",
        lblEmail: "البريد الإلكتروني",
        lblPass: "كلمة المرور",
        inputPass: "أدخل كلمة المرور",
        btnSubmitLogin: "تسجيل الدخول",
        signUpTitle: "إنشاء حساب",
        signUpSubText: "لديك حساب بالفعل؟",
        goToLogin: "سجل دخولك هنا",
        lblUsername: "الاسم الكامل",
        inputUsername: "أدخل اسمك الثلاثي",
        btnSubmitSignUp: "تأكيد وإنشاء الحساب",
        badgeTitle: "Llama 3.3 مدعوم بذكاء",
        tagPricing: "التسعير الذكي",
        tagSales: "تحليلات المبيعات",
        infoHeading: "أدِر تجارتك بذكاء وبدون خبرة تقنية مسبقة.",
        infoDesc: "منصة Tajer AI تجمع لك التحليلات المتكاملة والتسويق الرقمي لتنمو بمشروعك وتنافس في السوق الأردني بقوة.",
        loadingLogin: "جاري التحقق والدخول...",
        loadingSignUp: "جاري الحفظ...",
        alertSuccess: "تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول."
    },
    en: {
        pageTitle: "Tajer AI - Control Gateway",
        langBtn: "العربية",
        loginTitle: "Login",
        loginSubText: "Don't have an account?",
        goToSignUp: "Create an account now",
        lblEmail: "Email Address",
        lblPass: "Password",
        inputPass: "Enter password",
        btnSubmitLogin: "Login",
        signUpTitle: "Sign Up",
        signUpSubText: "Already have an account?",
        goToLogin: "Login here",
        lblUsername: "Full Name",
        inputUsername: "Enter your full name",
        btnSubmitSignUp: "Confirm & Create Account",
        badgeTitle: "Powered by Llama 3.3",
        tagPricing: "Smart Pricing",
        tagSales: "Sales Analytics",
        infoHeading: "Manage your business smartly without prior tech experience.",
        infoDesc: "Tajer AI combines integrated analytics and digital marketing to grow your business and compete strongly in the Jordanian market.",
        loadingLogin: "Verifying and logging in...",
        loadingSignUp: "Saving...",
        alertSuccess: "Account created successfully! You can now log in."
    }
};

// دالة تحديث النصوص ديناميكياً في الصفحة بناءً على اللغة
function updateLanguage(lang) {
    document.getElementById('pageTitle').innerText = translations[lang].pageTitle;
    langToggleBtn.innerText = translations[lang].langBtn;
    
    // سيكشن تسجيل الدخول
    document.getElementById('loginTitle').innerText = translations[lang].loginTitle;
    document.getElementById('loginSubText').innerText = translations[lang].loginSubText;
    goToSignUp.innerText = translations[lang].goToSignUp;
    document.getElementById('lblEmailLogin').innerText = translations[lang].lblEmail;
    document.getElementById('lblPassLogin').innerText = translations[lang].lblPass;
    document.getElementById('inputPassLogin').placeholder = translations[lang].inputPass;
    document.getElementById('btnTextLogin').innerText = translations[lang].btnSubmitLogin;
    
    // سيكشن إنشاء الحساب
    document.getElementById('signUpTitle').innerText = translations[lang].signUpTitle;
    document.getElementById('signUpSubText').innerText = translations[lang].signUpSubText;
    goToLogin.innerText = translations[lang].goToLogin;
    document.getElementById('lblUsername').innerText = translations[lang].lblUsername;
    document.getElementById('inputUsername').placeholder = translations[lang].inputUsername;
    document.getElementById('lblEmailSignUp').innerText = translations[lang].lblEmail;
    document.getElementById('lblPassSignUp').innerText = translations[lang].lblPass;
    document.getElementById('inputPassSignUp').placeholder = translations[lang].inputPass;
    document.getElementById('btnTextSignUp').innerText = translations[lang].btnSubmitSignUp;
    
    // القسم الكحلي التعريفي الجانبي
    document.getElementById('badgeHeaderTitle').innerText = translations[lang].badgeTitle;
    document.getElementById('tagPricing').innerText = translations[lang].tagPricing;
    document.getElementById('tagSales').innerText = translations[lang].tagSales;
    document.getElementById('infoHeading').innerText = translations[lang].infoHeading;
    document.getElementById('infoDesc').innerText = translations[lang].infoDesc;

    // تغيير اتجاهات الصفحة وأيقونات التحرك حسب اللغة
    if (lang === 'en') {
        htmlPage.setAttribute('dir', 'ltr');
        htmlPage.setAttribute('lang', 'en');
        document.getElementById('btnIconLogin').className = "fa-solid fa-arrow-right";
    } else {
        htmlPage.setAttribute('dir', 'rtl');
        htmlPage.setAttribute('lang', 'ar');
        document.getElementById('btnIconLogin').className = "fa-solid fa-arrow-left";
    }
}

// مستمع حدث الضغط على زر تبديل اللغة
langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    updateLanguage(currentLang);
});

// التبديل السلس لصفحة الـ Sign Up
goToSignUp.addEventListener('click', () => {
    loginSection.classList.add('hidden');
    signUpSection.classList.remove('hidden');
});

// التبديل السلس لصفحة الـ Login
goToLogin.addEventListener('click', () => {
    signUpSection.classList.add('hidden');
    loginSection.classList.remove('hidden');
});

// إرسال كود تسجيل الدخول والانتقال للمحطة الرئيسية
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const loginBtn = document.getElementById('loginBtn');
    loginBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translations[currentLang].loadingLogin}`;
    loginBtn.style.opacity = '0.85';
    loginBtn.style.pointerEvents = 'none';

    setTimeout(() => {
        window.location.href = 'main.html';
    }, 800);
});

// إرسال كود الـ Sign Up والعودة لتسجيل الدخول
document.getElementById('signUpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const signUpBtn = document.getElementById('signUpBtn');
    signUpBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${translations[currentLang].loadingSignUp}`;

    setTimeout(() => {
        alert(translations[currentLang].alertSuccess);
        signUpSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
        signUpBtn.innerHTML = `${translations[currentLang].btnSubmitSignUp} <i class="fa-solid fa-user-plus"></i>`;
    }, 800);
});