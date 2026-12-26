// ==========================================
// 1. INITIALIZATION & ICONS
// ==========================================
lucide.createIcons();

const indicator = document.getElementById('nav-indicator');
const navLinks = document.querySelectorAll('.nav-link');
const sidebarNav = document.getElementById('sidebar-nav');

// ==========================================
// 2. SIDEBAR ANIMATION
// ==========================================
function moveIndicator(element) {
    if (!indicator || !element) return;
    indicator.style.opacity = '1';
    indicator.style.top = `${element.offsetTop}px`;
    indicator.style.height = `${element.offsetHeight}px`;
}

navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => moveIndicator(link));
    
    link.addEventListener('click', () => {
        const url = link.getAttribute('data-url');
        if (url && url !== "javascript:void(0)") {
            window.location.href = url;
        }
    });
});

if (sidebarNav) {
    sidebarNav.addEventListener('mouseleave', () => {
        const activeLink = document.querySelector('.text-white.relative.z-10');
        if (activeLink) moveIndicator(activeLink);
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const activeLink = document.querySelector('.text-white.relative.z-10');
    if (activeLink) moveIndicator(activeLink);
});

// ==========================================
// 3. RISK ANALYSIS LOGIC
// ==========================================
async function submitAnalysis() {
    // 1. Collect Data
    const data = {
        type: document.getElementById('biz-type').value,
        investment: document.getElementById('biz-inv').value,
        competition: document.getElementById('biz-comp').value,
        demand: document.getElementById('biz-demand').value,
        // If your HTML doesn't have biz-loc yet, we'll default to 'Urban'
        location: document.getElementById('biz-loc')?.value || 'Urban',
        experience: document.getElementById('biz-exp').value
    };

    try {
        // 2. API Call
        const response = await fetch('/analyze_risk', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) throw new Error('Failed to save data');
        const result = await response.json();

        // 3. UI Element Selection
        const scoreEl = document.getElementById('res-score');
        const levelEl = document.getElementById('res-level');
        const insightEl = document.getElementById('res-insight');
        const levelCard = levelEl.closest('.rounded-2xl'); // More robust selector
        const levelIcon = levelCard.querySelector('i');

        // 4. Update Score & Level Text
        scoreEl.innerHTML = `${result.score} <span class="text-base font-normal text-gray-500">/ 100</span>`;
        levelEl.innerText = `${result.level} Risk`;

        // 5. Dynamic Theme Switching (Colors & Icons)
        if (result.level === "High") {
            scoreEl.className = "text-5xl font-extrabold text-red-500 glow-red";
            levelEl.className = "text-2xl font-bold text-red-400";
            levelCard.className = "p-6 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-between";
            insightEl.innerText = "High risk profile due to aggressive investment or market saturation.";
            if (levelIcon) levelIcon.className = "w-12 h-12 text-red-400 bg-red-400/20 p-2.5 rounded-full animate-pulse";
        } 
        else if (result.level === "Medium") {
            scoreEl.className = "text-5xl font-extrabold text-yellow-500";
            levelEl.className = "text-2xl font-bold text-yellow-400";
            levelCard.className = "p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex items-center justify-between";
            insightEl.innerText = "Moderate risk. Consider optimizing your location or starting with a smaller team.";
            if (levelIcon) levelIcon.className = "w-12 h-12 text-yellow-400 bg-yellow-400/20 p-2.5 rounded-full";
        } 
        else {
            scoreEl.className = "text-5xl font-extrabold text-emerald-500 glow-green";
            levelEl.className = "text-2xl font-bold text-emerald-400";
            levelCard.className = "p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between";
            insightEl.innerText = "Excellent stability! This business type has a strong potential for success.";
            if (levelIcon) levelIcon.className = "w-12 h-12 text-emerald-400 bg-emerald-400/20 p-2.5 rounded-full";
        }

        // 6. Update Progress Bars
        const invBar = document.getElementById('bar-inv');
        const compBar = document.getElementById('bar-comp');
        
        if (invBar) {
            const invPercentage = Math.min((data.investment / 200000) * 100, 100);
            invBar.style.width = `${invPercentage}%`;
        }
        
        if (compBar) {
            const compScore = data.competition === 'High' ? 100 : (data.competition === 'Medium' ? 60 : 30);
            compBar.style.width = `${compScore}%`;
        }

        // 7. Success & Refresh Table
        setTimeout(() => {
            alert("Analysis Saved Successfully!");
            window.location.reload();
        }, 800);

    } catch (error) {
        console.error('Submission Error:', error);
        alert("Could not save analysis. Please check your connection.");
    }
}