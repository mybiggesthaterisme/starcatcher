const playfield = document.getElementById("playfield")
const scoreEl = document.getElementById("score")
const timerEl = document.getElementById("timer")

let score = 0
let time = 30
let interval

function startTimer(){
    interval = setInterval(()=>{
        time--
        timerEl.textContent = `00:${time<10?"0"+time:time}`
        if (time<=0) endGame()
    },1000)
}

function spawnStar(){
    const star = document.createElement("div")
    star.className = "star"
    const size = 40
    const x = Math.random()*(playfield.clientWidth-size)
    const y = Math.random()*(playfield.clientHeight-size)
    star.style.left = x+"px"
    star.style.top = y+"px"
    star.onclick = ()=>{
        score++
        scoreEl.textContent = score
        star.remove()
        spawnStar()
    }
    playfield.appendChild(star)
}

function endGame(){
    clearInterval(interval)
    alert(`Your score: ${score}`)
    window.location.href = "index.html"
}

startTimer()
spawnStar()