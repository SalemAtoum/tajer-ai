document.addEventListener("DOMContentLoaded", function () {
    const ctx = document.getElementById('salesChart').getContext('2d');
    const langToggleBtn = document.getElementById('langToggleBtn');
    const htmlPage = document.getElementById('htmlPage');
    
    let currentLang = 'ar';
    let myChart;

    const translations = {
        ar: {
            pageTitle: "Tajer AI - لوحة التحكم الرئيسية",
            langBtn: "English",
            lblTotalSales: "إجمالي المبيعات الشهرية",
            valTotalSales: "4,250 د.أ",
            lblTopProduct: "المنتج الأكثر مبيعاً",
            valTopProduct: "قهوة سبانيش لاتيه",
            lblTodayProfit: "صافي أرباح اليوم اليومية",
            valTodayProfit: "+ 185 د.أ",
            txtChartTitle: "تحليلات المبيعات اليومية والشهرية",
            chartLabel: "حجم المبيعات اليومية (بالدينار الأردني)",
            chartDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
            txtPeakTitle: "تحديد أوقات الذروة الذكي",
            peakTime1: "04:00 م - 07:00 م",
            peakStatus1: "ذروة مرتفعة جداً",
            peakTime2: "09:00 م - 11:00 م",
            peakStatus2: "ذروة مرتفعة",
            peakTime3: "12:00 ظهرًا - 03:00 م",
            peakStatus3: "حركة متوسطة",
            txtInsightsTitle: "انطباعات وتحليلات العملاء (Customer Insights)",
            txtStrengthTitle: "نقاط القوة والرضا",
            txtStrengthDesc: "هناك إشادة واسعة جداً بجودة المشروبات الباردة وسرعة تجهيز الطلبات خلال أوقات ذروة المساء.",
            txtImproveTitle: "فرص التحسين المقترحة",
            txtImproveDesc: "يشتكي بعض الزبائن من قلة أماكن الجلوس المتاحة في الفترة بين الـ 4 م والـ 7 م.",
            txtNextBarTitle: "هل انتهيت من استعراض التحليلات؟",
            txtNextBarDesc: "يمكنك العودة للمحطة الرئيسية لاستكشاف باقي أدوات تاجر AI.",
            txtNextBtn: "العودة إلى الصفحة الرئيسية"
        },
        en: {
            pageTitle: "Tajer AI - Sales Dashboard",
            langBtn: "العربية",
            lblTotalSales: "Total Monthly Sales",
            valTotalSales: "4,250 JOD",
            lblTopProduct: "Top Selling Product",
            valTopProduct: "Spanish Latte Coffee",
            lblTodayProfit: "Today's Net Profit",
            valTodayProfit: "+ 185 JOD",
            txtChartTitle: "Daily & Monthly Sales Analytics",
            chartLabel: "Daily Sales Volume (in JOD)",
            chartDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            txtPeakTitle: "Smart Peak Hours Identification",
            peakTime1: "04:00 PM - 07:00 PM",
            peakStatus1: "Very High Peak",
            peakTime2: "09:00 PM - 11:00 PM",
            peakStatus2: "High Peak",
            peakTime3: "12:00 PM - 03:00 PM",
            peakStatus3: "Medium Traffic",
            txtInsightsTitle: "Customer Insights & Feedback",
            txtStrengthTitle: "Strengths & Satisfaction",
            txtStrengthDesc: "There is wide praise for the quality of cold drinks and speed of order preparation during evening peak hours.",
            txtImproveTitle: "Suggested Improvement Opportunities",
            txtImproveDesc: "Some customers complain about the limited seating available between 4:00 PM and 7:00 PM.",
            txtNextBarTitle: "Finished reviewing your analytics?",
            txtNextBarDesc: "You can return to the main hub to explore the rest of Tajer AI tools.",
            txtNextBtn: "Back to Main Hub"
        }
    };

    const salesData = [120, 190, 300, 250, 420, 560, 450]; 

    function buildChart(lang) {
        if (myChart) { myChart.destroy(); }

        myChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: translations[lang].chartDays,
                datasets: [{
                    label: translations[lang].chartLabel,
                    data: salesData,
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    borderColor: '#0f172a',
                    borderWidth: 1,
                    borderRadius: 8, 
                    hoverBackgroundColor: '#d97706' 
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { font: { family: 'Cairo', size: 13, weight: '600' }, color: '#475569' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: '#e2e8f0' },
                        ticks: { font: { family: 'Cairo' }, color: '#64748b' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Cairo', weight: '600' }, color: '#0f172a' }
                    }
                }
            }
        });
    }

    function updateDashboardLanguage(lang) {
        document.getElementById('pageTitle').innerText = translations[lang].pageTitle;
        langToggleBtn.innerText = translations[lang].langBtn;
        
        document.getElementById('lblTotalSales').innerText = translations[lang].lblTotalSales;
        document.getElementById('valTotalSales').innerText = translations[lang].valTotalSales;
        document.getElementById('lblTopProduct').innerText = translations[lang].lblTopProduct;
        document.getElementById('topProduct').innerText = translations[lang].valTopProduct; 
        document.getElementById('lblTodayProfit').innerText = translations[lang].lblTodayProfit;
        document.getElementById('valTodayProfit').innerText = translations[lang].valTodayProfit;

        document.getElementById('txtChartTitle').innerText = translations[lang].txtChartTitle;
        buildChart(lang);

        document.getElementById('txtPeakTitle').innerText = translations[lang].txtPeakTitle;
        for (let i = 1; i <= 3; i++) {
            document.getElementById(`peakTime${i}`).innerText = translations[lang][`peakTime${i}`];
            document.getElementById(`peakStatus${i}`).innerText = translations[lang][`peakStatus${i}`];
        }

        document.getElementById('txtInsightsTitle').innerText = translations[lang].txtInsightsTitle;
        document.getElementById('txtStrengthTitle').innerHTML = `<i class="fa-solid fa-face-smile"></i> ${translations[lang].txtStrengthTitle}`;
        document.getElementById('txtStrengthDesc').innerText = translations[lang].txtStrengthDesc;
        document.getElementById('txtImproveTitle').innerHTML = `<i class="fa-solid fa-face-meh"></i> ${translations[lang].txtImproveTitle}`;
        document.getElementById('txtImproveDesc').innerText = translations[lang].txtImproveDesc;

        document.getElementById('txtNextBarTitle').innerText = translations[lang].txtNextBarTitle;
        document.getElementById('txtNextBarDesc').innerText = translations[lang].txtNextBarDesc;
        document.getElementById('txtNextBtn').innerText = translations[lang].txtNextBtn;

        // ابحث عن هذا الجزء بداخل دالة updateDashboardLanguage في ملف js/dashboard.js
if (lang === 'en') {
    htmlPage.setAttribute('dir', 'ltr');
    htmlPage.setAttribute('lang', 'en');
    
    // الأسطر السحرية الجديدة لضبط محاذاة نصوص شريط العودة أجنبياً بالملي
    const returnBar = document.querySelector('.global-return-bar');
    if (returnBar) {
        const textContainer = returnBar.querySelector('div');
        if (textContainer) {
            textContainer.style.textAlign = 'left'; // تعديل الكلام ليصبح لليسار بانتظام
        }
    }
    
    // تأمين بقية الأيقونات التوجيهية للشاشات الأجنبية LTR
    const iconNext = document.getElementById('iconNextBtn');
    if (iconNext) iconNext.className = "fa-solid fa-arrow-right";
} else {
    htmlPage.setAttribute('dir', 'rtl');
    htmlPage.setAttribute('lang', 'ar');
    
    // إرجاع المحاذاة لليمين في وضع العربية الطبيعي
    const returnBar = document.querySelector('.global-return-bar');
    if (returnBar) {
        const textContainer = returnBar.querySelector('div');
        if (textContainer) {
            textContainer.style.textAlign = 'right';
        }
    }
    
    const iconNext = document.getElementById('iconNextBtn');
    if (iconNext) iconNext.className = "fa-solid fa-arrow-left";
}

        // الكود الجديد والمحمي لمنع تجمد الترجمة واختفاء الـ undefined
const savedName = localStorage.getItem('storeName');
const userNameEl = document.getElementById('userName');

if (userNameEl) { // شرط أمان: إذا كان العنصر موجوداً يترجمه، وإذا حذفته يتخطاه بسلام ولا يكسر الصفحة!
    if (savedName) {
        userNameEl.innerText = savedName;
    } else {
        userNameEl.innerText = lang === 'ar' ? "متجر الشرق الذكي" : "Smart East Store";
    }
}
    }

    updateDashboardLanguage(currentLang);

    langToggleBtn.addEventListener('click', function() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updateDashboardLanguage(currentLang);
    });
});