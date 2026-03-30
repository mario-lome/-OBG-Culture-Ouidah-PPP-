function highlight(button) {
    // Retirer highlight précédent
    document.querySelectorAll('tr.highlight').forEach(row => {
        row.classList.remove('highlight');
    });
    
    // Ajouter highlight à la ligne
    const row = button.closest('tr');
    row.classList.add('highlight');
    
    // Animation douce
    row.style.animation = 'pulse 1s ease-in-out';
    
    // Ajouter effet pulse CSS dynamique
    if (!document.getElementById('pulse-style')) {
        const style = document.createElement('style');
        style.id = 'pulse-style';
        style.textContent = `
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Scroll vers la ligne
    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Info console pour dev
    console.log('Ligne mise en évidence:', row.cells[0].textContent);
}

// Responsive pour mobile
window.addEventListener('resize', () => {
    const table = document.getElementById('economicTable');
    if (window.innerWidth < 768) {
        table.style.fontSize = '0.85rem';
    } else {
        table.style.fontSize = '';
    }
});

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    console.log('OBG INTERNATIONAL - Tableau économique chargé');
});
