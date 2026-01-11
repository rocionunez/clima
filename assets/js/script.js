//  INICIALIZACIÓN DE VARIABLES
let weather;
let temp;
let container = document.querySelector('.container');
document.getElementById("my-submit").onclick = function() {
    weather = document.getElementById("weather").value.toLowerCase();
    temp = document.getElementById("temperature").value;
    let cardCont = document.getElementById("card__container")
    while (cardCont.firstChild) {
        cardCont.firstChild.remove();
    }
    let newCardWrapper = document.createElement('div')
    newCardWrapper.classList.add('card__wrapper', `card`, `${weather}`)
    card__container.appendChild(newCardWrapper)
    let newCard = document.createElement('div')
    newCard.classList.add('card__overlay', 'card__layout')
    newCard.innerHTML = `
    <p class="card__weather--${weather}">
    ${weather}
    </p>
    <div class="card__temp">
    <span>${temp}</span><span>°C</span><i class="fa-solid fa-temperature-high"></i>
    </div>
    `
    newCardWrapper.appendChild(newCard)
    }
