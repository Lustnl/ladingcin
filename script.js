// Script para el contador regresivo
document.addEventListener('DOMContentLoaded', () => {
    const countdownTargetDate = new Date('October 6, 2025 19:00:00 GMT-04:00').getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = countdownTargetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        document.getElementById('days').innerText = days < 10 ? '0' + days : days;
        document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
        document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;

        if (distance < 0) {
            clearInterval(countdownInterval);
            document.querySelector('.countdown').innerHTML = '<h2>¡Ya en cines!</h2>';
        }
    };

    const countdownInterval = setInterval(updateCountdown, 1000);
});
