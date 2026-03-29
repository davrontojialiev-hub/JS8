 const box1 = document.querySelector('.box');
 const box2 = document.querySelector('.box2');
const items = document.querySelectorAll('.item, .item2');
const cards = document.querySelectorAll('.card');

items.forEach(item => {
    let color = item.getAttribute('data-color');
    item.style.backgroundColor = color;
});

box1.addEventListener('click', (event) => {
    if  (event.target.className === 'item') {
        const selectedColor = event.target.getAttribute('data-color');
        cards.forEach(card => {
            card.style.backgroundColor = selectedColor;
        });
    }
});

box2.addEventListener('click', (event) => {
    if (event.target.className === 'item2') {
        setRandomGradient();
    }
});

function getRandomRGBColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function setRandomGradient() {
    const color1 = getRandomRGBColor();
    const color2 = getRandomRGBColor();
    const angle = Math.floor(Math.random() * 361);

    document.body.style.background = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
}