const prevButton = document.getElementById('prev')
const nextButton = document.getElementById('next')
const items = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.ponto')
const numberIndicator = document.querySelector('.numeros')

let active = 0
const total = items.length
let timer

function update(direction) {
    items[active].classList.remove('ativo')
    dots[active].classList.remove('ativo')

    active = (active + direction + total) % total

    items[active].classList.add('ativo')
    dots[active].classList.add('ativo')
    numberIndicator.textContent = String(active + 1).padStart(2, '0')
}

function startTimer() {
    clearInterval(timer)
    timer = setInterval(() => update(1), 5000)
}

prevButton.addEventListener('click', () => {
    update(-1)
    startTimer()
})

nextButton.addEventListener('click', () => {
    update(1)
    startTimer()
})

startTimer()