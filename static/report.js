document.addEventListener("DOMContentLoaded", () => {
    // 1. SELECTING ELEMENTS
    const sections = {
        profit: document.getElementById('profit-section'),
        risk: document.getElementById('risk-section'),
        ideas: document.getElementById('ideas-section')
    };

    // 2. TAB SWITCHING LOGIC
    window.showSection = function(sectionId) {
        Object.values(sections).forEach(sec => {
            if(sec) sec.classList.add('hidden');
        });
        if(sections[sectionId]) sections[sectionId].classList.remove('hidden');
        console.log("Switched to: " + sectionId);
    };

    // 3. DYNAMIC CHART LOGIC
    const ctxElement = document.getElementById('profitTrendChart');
    if (!ctxElement) return; // Exit if chart isn't on the page

    const ctx = ctxElement.getContext('2d');

    // --- DATA PROCESSING ---
    // Extract real data from the bridge we built in HTML
    // We sort by date to ensure the line flows correctly (past -> present)
    const sortedData = chartData.sort((a, b) => new Date(a.report_date) - new Date(b.report_date));

    const realLabels = sortedData.map(item => {
        const d = new Date(item.report_date);
        return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
    });

    const realProfits = sortedData.map(item => item.profit);

    // --- CHART CONFIGURATION ---
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: realLabels, // Using database dates
            datasets: [{
                label: 'Profit (₹)',
                data: realProfits, // Using database profits
                borderColor: '#3b82f6',
                backgroundColor: gradient,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#3b82f6'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { 
                    beginAtZero: true, 
                    grid: { color: '#1f2937' },
                    ticks: { color: '#9ca3af' }
                },
                x: { 
                    grid: { display: false },
                    ticks: { color: '#9ca3af' }
                }
            }
        }
    });
});


document.addEventListener("DOMContentLoaded", () => {
    // --- 1. SEARCH HIGHLIGHT LOGIC ---
    window.handleSearch = function(query) {
        const rows = document.querySelectorAll('tbody tr');
        query = query.toLowerCase();

        rows.forEach(row => {
            if (row.innerText.toLowerCase().includes(query) && query !== "") {
                row.classList.add('bg-blue-900', 'bg-opacity-30', 'border-l-4', 'border-blue-500');
                row.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                row.classList.remove('bg-blue-900', 'bg-opacity-30', 'border-l-4', 'border-blue-500');
            }
        });
    };





    

   // 1. Move these OUTSIDE the DOMContentLoaded block 
// so the HTML buttons can always find them.
// 1. GLOBAL FUNCTIONS (Accessible by HTML Buttons)
window.viewReport = function(id, date, investment, profit, risk) {
    const modal = document.getElementById('reportModal');
    const content = document.getElementById('modalContent');
    
    // Formatting numbers
    const inv = parseFloat(investment) || 0;
    const prof = parseFloat(profit) || 0;
    const roi = inv > 0 ? ((prof / inv) * 100).toFixed(2) : "0.00";
    
    // Update Header Date
    document.getElementById('report-date-display').innerText = date;

    content.innerHTML = `
        <div class="space-y-3">
            <h2 class="text-sm font-bold uppercase tracking-wide text-blue-900">Key Profitability Metrics</h2>
            <table class="w-full text-left border-collapse border border-slate-300 text-[11px]">
                <thead>
                    <tr class="bg-slate-200 text-slate-700 font-bold">
                        <th class="border border-slate-300 p-2">Metric Type</th>
                        <th class="border border-slate-300 p-2">Gross Investment (₹)</th>
                        <th class="border border-slate-300 p-2">Net Profit (₹)</th>
                        <th class="border border-slate-300 p-2">Q1 2026 ROI (%)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="border border-slate-300 p-2 font-bold uppercase tracking-tighter">Current Report</td>
                        <td class="border border-slate-300 p-2 font-mono">₹${inv.toLocaleString('en-IN')}</td>
                        <td class="border border-slate-300 p-2 font-mono text-green-700 font-bold">₹${prof.toLocaleString('en-IN')}</td>
                        <td class="border border-slate-300 p-2 font-bold text-blue-800 text-center">${roi}%</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="space-y-3 pt-4">
            <h2 class="text-sm font-bold border-b border-slate-300 pb-1 uppercase tracking-wide">AI Profit Optimization Recommendations</h2>
            <ul class="space-y-2 text-[11px] list-none">
                <li class="flex items-start gap-2">
                    <span class="text-blue-700">☑</span>
                    <span><strong>1. Strategy Refinement:</strong> Based on the ${roi}% ROI, prioritize procurement in the high-yield sectors.</span>
                </li>
                <li class="flex items-start gap-2">
                    <span class="text-blue-700">☑</span>
                    <span><strong>2. Risk Management:</strong> Current risk factor is flagged as <strong>${risk}</strong>. Maintain surveillance on operational costs.</span>
                </li>
                <li class="flex items-start gap-2">
                    <span class="text-blue-700">☑</span>
                    <span><strong>3. Growth Scaling:</strong> Reinvest portions of the ₹${prof.toLocaleString('en-IN')} profit to achieve 5% incremental growth next quarter.</span>
                </li>
            </ul>
        </div>

        <div class="text-right pt-10 opacity-30">
            <h3 class="text-xl font-black italic tracking-tighter text-blue-900 underline decoration-blue-500">BizDecision AI</h3>
        </div>
    `;

    modal.classList.remove('hidden');
};









window.closeModal = function() {
    const modal = document.getElementById('reportModal');
    if (modal) modal.classList.add('hidden');
};

// 2. DASHBOARD LOGIC (Chart, Tabs, etc.)
document.addEventListener("DOMContentLoaded", () => {
    // Tab switching
    const sections = {
        profit: document.getElementById('profit-section'),
        risk: document.getElementById('risk-section'),
        ideas: document.getElementById('ideas-section')
    };

    window.showSection = function(sectionId) {
        Object.values(sections).forEach(sec => { if(sec) sec.classList.add('hidden'); });
        if(sections[sectionId]) sections[sectionId].classList.remove('hidden');
    };

    // Profit Chart
    const ctxElement = document.getElementById('profitTrendChart');
    if (ctxElement && typeof chartData !== 'undefined' && chartData.length > 0) {
        const ctx = ctxElement.getContext('2d');
        const sorted = chartData.sort((a, b) => new Date(a.report_date) - new Date(b.report_date));
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: sorted.map(d => new Date(d.report_date).toLocaleDateString('en-IN', {day:'2-digit', month:'short'})),
                datasets: [{
                    label: 'Profit',
                    data: sorted.map(d => d.profit),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }
});







    // --- 3. CHART LOGIC (Check if chartData exists) ---
    if (typeof chartData !== 'undefined' && chartData.length > 0) {
        const ctx = document.getElementById('profitTrendChart').getContext('2d');
        const sorted = chartData.sort((a, b) => new Date(a.report_date) - new Date(b.report_date));
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: sorted.map(d => d.report_date),
                datasets: [{
                    label: 'Profit',
                    data: sorted.map(d => d.profit),
                    borderColor: '#3b82f6',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(59, 130, 246, 0.1)'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }
});



