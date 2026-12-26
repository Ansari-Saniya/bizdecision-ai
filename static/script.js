// Initialize Chart
const ctx = document.getElementById('growthChart').getContext('2d');
let growthChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Profit Projection',
            data: [5000, 8000, 12000, 15000, 16500, 21000],
            borderColor: '#0d9488',
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(13, 148, 136, 0.1)'
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } }
    }
});

function calculateProfit() {
    // 1. Get Inputs
    const revenue = parseFloat(document.getElementById('revenue').value);
    const cost = parseFloat(document.getElementById('cost').value);
    const expenses = parseFloat(document.getElementById('expenses').value);
    const investment = parseFloat(document.getElementById('investment').value);
    const taxRate = parseFloat(document.getElementById('tax').value);

    // 2. Logic (As per your Module Design)
    const grossProfit = revenue - cost;
    const netProfitBeforeTax = revenue - (cost + expenses);
    const taxAmount = netProfitBeforeTax * (taxRate / 100);
    const finalProfit = netProfitBeforeTax - taxAmount;
    
    const profitMargin = (finalProfit / revenue) * 100;
    const breakEvenMonths = investment / finalProfit;

    // 3. Update UI Cards
    document.getElementById('resNetProfit').innerText = `₹${finalProfit.toLocaleString()}`;
    document.getElementById('resMargin').innerText = `${profitMargin.toFixed(0)}%`;
    document.getElementById('resBreakeven').innerText = `${breakEvenMonths.toFixed(1)} Months`;
    document.getElementById('resRatio').innerText = `${(revenue/1000).toFixed(0)}k / ${( (cost+expenses)/1000 ).toFixed(0)}k`;

    // 4. Update Health Score (Max score 100)
    let score = (finalProfit / (cost + expenses)) * 100;
    if (score > 100) score = 100;
    if (score < 0) score = 0;

    document.getElementById('healthValue').innerText = `${score.toFixed(0)}/100`;
    
    const circle = document.getElementById('healthCircle');
    const offset = 364.4 - (364.4 * score / 100);
    circle.style.strokeDashoffset = offset;

    // Health Status Color/Text
    const status = document.getElementById('healthStatus');
    const sugg = document.getElementById('suggestionText');

    if (score > 60) {
        status.innerText = "● GOOD";
        status.className = "mt-2 text-green-600 font-bold";
        circle.className = "text-green-500 transition-all duration-1000";
        sugg.innerText = "Profit is high! Time to plan expansion and reinvest 15% into growth.";
    } else if (score > 30) {
        status.innerText = "● AVERAGE";
        status.className = "mt-2 text-yellow-600 font-bold";
        circle.className = "text-yellow-500 transition-all duration-1000";
        sugg.innerText = "Stable but tight. Try to reduce operating expenses by 10% to improve margin.";
    } else {
        status.innerText = "● RISKY";
        status.className = "mt-2 text-red-600 font-bold";
        circle.className = "text-red-500 transition-all duration-1000";
        sugg.innerText = "Alert: Low profit. Consider increasing price or majorly cutting COGS.";
    }

    // 5. Update Chart with random growth trend based on profit
    growthChart.data.datasets[0].data = [
        finalProfit * 0.5, 
        finalProfit * 0.7, 
        finalProfit * 0.8, 
        finalProfit * 0.9, 
        finalProfit, 
        finalProfit * 1.2
    ];
    growthChart.update();
}














