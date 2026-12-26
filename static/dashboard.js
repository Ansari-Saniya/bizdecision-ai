function navigate(feature) {
    console.log(`Navigating to: ${feature}`);
    
    switch(feature) {
        case 'category':
            window.location.href = "/category";
            break;
        case 'ideas':
            window.location.href = "/ideas"; // Matches @app.route('/ideas')
            break;
        case 'p':
            window.location.href = "/p";     // Matches @app.route('/p')
            break;
        case 'risk':
            window.location.href = "/risk";
            break;
        case 'compare':
            window.location.href = "/compare";
            break;
        case 'reports':
            window.location.href = "/reports";
            break;
            case 'login':
    window.location.href = "/login"; // This should match your Flask route for the login page
    break;
    default:
            console.log("Feature not implemented.");
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.4s ease-out';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});