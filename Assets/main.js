// 1. Typing Effect
const myName = "Ayat Khaled 👋";
let i = 0;
function type() {
    const typingElement = document.getElementById("typing-text");
    if (typingElement && i < myName.length) {
        typingElement.innerHTML += myName.charAt(i);
        i++;
        setTimeout(type, 150);
    }
}

// 2. Dark/Light Mode Switcher (المطور)
const themeBtn = document.getElementById("theme-toggle");
const body = document.body;

const toggleTheme = () => {
    if (body.classList.contains("dark-theme")) {
        body.classList.replace("dark-theme", "light-theme");
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem("theme", "light");
    } else {
        body.classList.replace("light-theme", "dark-theme");
        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem("theme", "dark");
    }
};

themeBtn.onclick = toggleTheme;

// 3. تحميل الوضع المفضل عند فتح الصفحة
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
    body.classList.replace("dark-theme", "light-theme");
    themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
}

// 4. عرض الشهادات (دمجت لك البيانات في قائمة واحدة عشان التكرار)
const certificates = [
    { title: "Data Science Specialist", org: "GDG On Campus x ITI", date: "05/2026", cat: "Data Science", link: "https://drive.google.com/file/d/1tfDuYZLVuL0Nr9_Wbaz6ejZaoz9TOx5b/view?usp=sharing" },
    { title: "Full Stack Web Dev", org: "ITI", date: "2025", cat: "PHP/Laravel", link: "#" },
    { title: "Mobile App Engineer", org: "NTI Scholarship", date: "27/3/2025", cat: "Flutter", link: "https://drive.google.com/file/d/1uP_On6OAS6OMGElu810NtdQ5BeGM2y9O/view?usp=sharing" },
    { title: "Technical Instructor", org: "IEEE Zagazig University", date: "20/4/2025", cat: "Leadership", link: "https://drive.google.com/file/d/1nLs-9-byafwQXOdz9x8Pds0WqHs3xNZO/view?usp=sharing" },
    { title: "1st Place - Flutter", org: "Ramadan Competition", date: "1/3/2025", cat: "Achievement", link: "https://drive.google.com/file/d/1SYVnR-HiB0Od6-yAl6mCiyG9dg7r0qxY/view?usp=sharing" },
    { title: "1st Place - Web Dev", org: "University Challenge", date: "19/5/2022", cat: "Award", link: "https://drive.google.com/file/d/1ksUICZyuW6DotnFjG3k5cue3ve3oyc80/view?usp=sharing" }
];

const renderCerts = () => {
    const container = document.getElementById('cert-grid');
    if (!container) return;
    
    container.innerHTML = certificates.map(cert => `
        <div class="cert-card reveal">
            <div class="card-header">
                <span style="font-size: 20px;">📜</span>
                <span class="date-tag">${cert.date}</span>
            </div>
            <h3 class="cert-title">${cert.title}</h3>
            <p class="cert-org">${cert.org}</p>
            <span class="category-tag">${cert.cat}</span>
            <a href="${cert.link}" target="_blank" class="view-btn">View Certificate ↗</a>
        </div>
    `).join('');
};

// 5. Scroll Reveal Configuration
const initScrollReveal = () => {
    const sr = ScrollReveal({
        distance: '50px',
        duration: 1000,
        easing: 'ease-in-out',
        origin: 'bottom',
        interval: 200
    });

    sr.reveal('.reveal');
    sr.reveal('.contact-wrapper', { delay: 200 });
    sr.reveal('.method-item', { origin: 'left', interval: 150 });
    sr.reveal('.social-card', { origin: 'right', interval: 150 });
};

// تشغيل كل شيء عند تحميل الصفحة
window.onload = () => {
    type();
    renderCerts();
    initScrollReveal();
};
// ضيفي ده جوه الجزء بتاع ScrollReveal في ملف script.js
sr.reveal('.about-card', { interval: 200, origin: 'bottom' });