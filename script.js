// --- 1. نظام التنقل بين الصفحات الديناميكي ---
function navigateTo(sectionId) {
    // إخفاء كافة الصفحات
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    // إظهار الصفحة المطلوبة
    document.getElementById(sectionId).classList.add('active');

    // تحديث حالة القائمة السفلية لتتوافق مع التنقل الداخلي
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if(item.setAttribute('onclick') && item.getAttribute('onclick').includes(sectionId)){
            item.classList.add('active');
        }
    });
}

function handleNavClick(element, sectionId) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');
    
    document.querySelectorAll('.page-section').forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

// --- 2. منطق العداد (السبحة الإلكترونية) وشريط التقدم ---
let currentCount = 0;
let currentTarget = 33;

const counterText = document.getElementById('counter-text');
const takbirBtn = document.getElementById('takbir-btn');
const circle = document.querySelector('.progress-ring__circle');
const radius = circle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;

// إعداد شريط التقدم الدائري البداية
circle.style.strokeDasharray = `${circumference} ${circumference}`;
circle.style.strokeDashoffset = circumference;

function setProgress(percent) {
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
}

function setTarget(targetValue) {
    currentTarget = targetValue;
    // تحديث التصميم النشط للبادج
    document.querySelectorAll('.target-badge').forEach(badge => {
        badge.classList.remove('active');
        if(parseInt(badge.innerText) === targetValue || (targetValue === 1000 && badge.innerText.includes('١٠٠٠'))) {
            badge.classList.add('active');
        }
    });
    resetCounter();
}

// تشغيل العداد عند الضغط على الزر الرئيسي
takbirBtn.addEventListener('click', () => {
    if (currentCount < currentTarget) {
        currentCount++;
        // تحويل الرقم إلى هندي/عربي ليتناسب مع التصميم الإضافي إن أردت، أو إبقائه عادياً
        counterText.innerText = currentCount.toLocaleString('ar-EG'); 
        
        // حساب النسبة المئوية لشريط التقدم
        const progressPercent = (currentCount / currentTarget) * 100;
        setProgress(progressPercent);

        // إحداث اهتزاز خفيف بالهاتف إن كان يدعم ذلك (Haptic Feedback)
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    }
});

function resetCounter() {
    currentCount = 0;
    counterText.innerText = '٠';
    setProgress(0);
}

// --- 3. نظام مشغل الصوت (انعكاس التكبير) ---
const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');

function toggleAudio() {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i> إيقاف مؤقت';
        playBtn.classList.add('playing');
    } else {
        audioPlayer.pause();
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i> تشغيل التكبيرات';
        playBtn.classList.remove('playing');
    }
}

// --- 4. واجهة المشاركة ---
function sharePlatform(platform) {
    const url = window.location.href;
    const text = "شاركني الأجر واستمع إلى تكبيرات عيد الأضحى المبارك عبر هذا الموقع المتميز:";
    let shareUrl = "";

    if (platform === 'whatsapp') {
        shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + " " + url)}`;
    } else if (platform === 'telegram') {
        shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
    } else if (platform === 'facebook') {
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    }

    window.open(shareUrl, '_blank');
}

function copyLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        alert("تم نسخ رابط الموقع بنجاح! يمكنك إرساله الآن لأصدقائك.");
    });
}