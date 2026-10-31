const body = document.querySelector('body');
const button = document.querySelector('button');
button.addEventListener('click', () => {  body.style.backgroundColor = 'blue';
});


function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;

}

const color = randomColor(${green}, ${blue}, ${red});
body.style.backgroundColor = color;




    
