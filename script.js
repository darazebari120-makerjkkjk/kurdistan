// --- BOX 1: The Eyes of Gemini (UI & Collection) ---
async function startScan() {
    let urlInput = document.getElementById('urlInput').value.trim();
    if(!urlInput) return alert("هيڤيه لينكه كى بنڤيسه دا بهيته پشكنين كرن !");

    // نیشاندانا لۆدەر و ڤەشارتنا ئەنجامێن کۆن
    document.getElementById('loader').style.display = 'block';
    document.getElementById('result').style.display = 'none';

    // نیشاندانا وێنەیێ سایتی (Live Preview)
    let fullUrl = urlInput.startsWith('http') ? urlInput : 'https://' + urlInput;
    document.getElementById('siteImg').src = `https://api.microlink.io/?url=${encodeURIComponent(fullUrl)}&screenshot=true&embed=screenshot.url`;

    // ناردنا داتایان بۆ "مێشکێ بڕیاردەر" (Box 2)
    setTimeout(() => {
        processIntelligence(urlInput.toLowerCase());
    }, 1500);
}

// --- BOX 2: The Brain of Gemini (Logic & Decision) ---
function processIntelligence(url) {
    let report = { cat: "", type: "", dmg: "", adv: "", status: "safe" };

    // 🕵️‍♂️ ١. ناسنامەیا دۆمەینێ (Domain Extraction)
    let domainMatch = url.match(/^(?:https?:\/\/)?(?:[^@\n]+@)?(?:www\.)?([^:\/\n?]+)/im);
    let domain = domainMatch ? domainMatch[1] : url;

    // 🛡️ ٢. لیستا باوەرییا جیهانی (Global Trust List)
    // ئەڤە ناهێلیت لێنکێن یوتوب و یاهوو و گۆگڵ تێک بچن
    const trusted = ['google.com', 'yahoo.com', 'youtube.com', 'instagram.com', 'facebook.com', 't.me', 'apple.com', 'microsoft.com', 'snapchat.com', 'pubgmobile.com'];
    let isHighTrust = trusted.some(d => domain.endsWith(d));

    // 🔬 ٣. دۆزینەڤەیا تەڵەیێن هاککەران (Scam & Phishing)
    let isTypo = url.match(/(facebo0k|instagraam|g0ogle|yaahoo|apple-id|telegrram)/i);
    let isScam = url.match(/(gift|winner|free-money|claim-prize|hack|reward)/i) && !isHighTrust;
    let badSuffix = url.match(/\.(xyz|top|monster|icu|click|ru|tk|ga|ml|cf|gq|live|vip|online|shop|work)$/i) && !isHighTrust;

    // 🚀 ٤. بڕیار و ڕاپۆرتا کۆتایی
    if (isHighTrust && !isTypo) {
        report.cat = "✅ لێنکێ فەرمی و پاراستی";
        report.type = "سیستەمێ پشتڕاستە کو ئەڤە دۆمەینەکێ فەرمی و جیهانی یە.";
        report.dmg = "مەترسی: 0% - داتایێن تە ل ڤێرێ یێن پاراستینە.";
        report.adv = "تە دشێی ب بێمنەتی کار پێ بکەی و تەماشەی بکەی.";
        report.status = "safe";
    } 
    else if (isTypo || isScam || badSuffix || (url.length > 110 && !isHighTrust)) {
        report.status = "danger";
        report.cat = "🚨 مەترسییا هاککردنێ";
        report.type = "نیشانێن فێڵبازیێ و سایتێن ساختە د پێکهاتەیا ڤی لێنکی دا هاتنە دیتن.";
        report.dmg = "مەترسی: 95% - مەترسییا دزینا پێزانینێن کەسی و هاککردنێ.";
        report.adv = "ئەڤ لێنکە نەیێ پاراستی یە، ژێ دوور بکەڤە.";
    } else {
        report.cat = "✅ لێنکێ پاک و ئاسایی";
        report.type = "لێنک یێ سادەیە و چو نیشانێن خراب تێدا نینن.";
        report.dmg = "مەترسی نینە.";
        report.adv = "تە دشێی ب ئاسایی کار پێ بکەی.";
        report.status = "safe";
    }

    // نیشاندانا ئەنجامان ل سەر شاشێ
    updateTheUI(report);
}

function updateTheUI(r) {
    let resBox = document.getElementById('result');
    resBox.style.display = 'block';
    document.getElementById('loader').style.display = 'none';
    
    document.getElementById('category').innerText = r.cat;
    document.getElementById('siteType').innerText = r.type;
    document.getElementById('damage').innerText = r.dmg;
    document.getElementById('advice').innerText = r.adv;

    resBox.className = "result-box " + r.status;
    
    if(r.status === "danger") {
        new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3').play();
    }
}














self.addEventListener('fetch', (e) => {});


// قەدەغەکردنا کلیلێن دزینی کۆد (F12 یان Ctrl+U)
document.onkeydown = function(e) {
    if(e.keyCode == 123  (e.ctrlKey && e.shiftKey && e.keyCode == 73)  (e.ctrlKey && e.keyCode == 85)) {
        return false;
    }
}






  // ئه‌ڤه‌ ڕێگریێ ل كۆپیكرن و كلیكا ڕاستێ دكه‌ت
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('keydown', e => {
    if (e.ctrlKey && (e.key === 'u' && e.key === 's' && e.key === 'c')) {
      e.preventDefault();
      alert("ببوورە! کۆپیکردنی کۆدی قەدەغەیە 🛡️");
    }
  });












  // download code

// 1. تۆمارکرنا Service Worker (ب ڕێکا ڕاست)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log("✅ Service Worker Registered"))
            .catch((error) => console.log("❌ Failed:", error));
    }

    // 2. کۆدێ دوگمەیا دابەزاندنێ
    let deferredPrompt;
    const installBtn = document.getElementById('installBtn');

    // سەرەتا دوگمەیێ ڤەشێرە
    installBtn.style.display = 'none';

    window.addEventListener('beforeinstallprompt', (e) => {
        // ڕێگری ل دەرکەفتنا ئۆتۆماتیکی
        e.preventDefault();
        deferredPrompt = e;
        
        // نوکە دوگمەیێ نیشان بدە (چونکی موبایلێ قەبویل کر)
        installBtn.style.display = 'block';
    });

    installBtn.addEventListener('click', () => {
        // دوگمەیێ ڤەشێرە
        installBtn.style.display = 'none';
        // پەنجەرە نیشان بدە
        deferredPrompt.prompt();
        
        deferredPrompt.userChoice.then((choiceResult) => {
            deferredPrompt = null;
        });
    });