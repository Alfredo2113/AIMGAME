let input = document.querySelector('input'),
    btn = document.querySelector('.btn'),
    timeOut = document.querySelector('p span'),
    gameBox = document.querySelector('.game__box'),
    score = 0,
    time = 0,
    interval = 0

btn.addEventListener('click', (e) => {
    e.preventDefault()
    if (input.value > 4) {
        time = input.value
        input.value = ''
        clearInterval(interval)
        startGame()
        let result = document.querySelector('.result')
        if (result) {
            result.style.display = 'none'

        }
    } else {
        alert('Слишком Мало времени')
    }

})

function startGame() {
    score = 0
    btn.style.transform = 'scale(0)'
    interval = setInterval(() => logic(), 1000)
    createball()
}

function logic() {
    if (time) {
        let currentTime = --time
        timeOut.innerHTML = formatTime(currentTime)
        
    } else {
        clearInterval(interval)
        endGame()
    }

}

function formatTime(num) {
    let min = Math.floor(num / 60)
    let sec = num % 60

    min = min < 10 ? '0' + min : min
    sec = sec < 10 ? '0' + sec : sec
    return `${min}:${sec}`
}

function endGame() {
    btn.style.transform = 'scale(1)'
    gameBox.innerHTML = `<h2 class ="result">Вы набрали: ${score} очков</h2>`
}



function createball() {
    let coor = gameBox.getBoundingClientRect()
    let ball = document.createElement('div')
    let size = rand(10, 40)
    let x = rand(0,coor.width - size)
    let y = rand(0,coor.height - size)
    let type = rand(1, 3)
    let color = `rgb(${rand(0, 255)}, ${rand(0, 255)}, ${rand(0, 255)})`

    ball.classList.add('ball')
    ball.style.width = size + 'px'
    ball.style.height = size + 'px'
    ball.style.background = color
    ball.style.position = 'absolute'
    ball.style.left = x + 'px'
    ball.style.top = y + 'px'

    if (type === 1) {
        ball.style.borderRadius = '50%' 
    } else if (type === 2) {
        ball.style.borderRadius = '0' 
    } else {
        ball.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)' 
    }

    gameBox.append(ball)
}
gameBox.addEventListener('click', (e) => {
    if (e.target.classList.contains('ball')) {
        score++
        e.target.remove()
        createball()
    }
})

function rand(min,max) {
    return Math.floor(Math.random() * (max + 1 - min) + min)       
}