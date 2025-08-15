
document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('click', () => {
            console.log("Feature clicked:", card.querySelector('h5').innerText);
        });
    });