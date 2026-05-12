const anchors = document.querySelectorAll('a[href^="#"]');
anchors.forEach(anchor => {
    anchor.addEventListener('click', event => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) {
            return;
        }
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const phoneNumber = document.querySelector('.phone-number');
if (phoneNumber) {
    phoneNumber.title = 'Click to copy';
    phoneNumber.addEventListener('click', () => {
        navigator.clipboard.writeText('9579815842').then(() => {
            const original = phoneNumber.textContent;
            phoneNumber.textContent = 'Copied to clipboard';
            setTimeout(() => {
                phoneNumber.textContent = original;
            }, 1600);
        });
    });
}
