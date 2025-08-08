document.addEventListener('DOMContentLoaded', function() {
    const alertButton = document.getElementById('alertButton');
    alertButton.addEventListener('click', function() {
        alert('Hello! Thanks for visiting my webpage!');
        this.textContent = 'Clicked!';
        this.style.backgroundColor = '#27ae60';
        setTimeout(() => {
            this.textContent = 'Click Me Again!';
            this.style.backgroundColor = '#3498db';
        }, 2000);
    });
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 20,
                    behavior: 'smooth'
                });
            }
        });
    });
});
