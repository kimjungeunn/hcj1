document.getElementtById('time').innerHTML = new Date().toLocaleString()

function pink() {
    document.body.style.backgroundColor = 'pink'
}

function lightblue() {
    ocument.body.style.backgroundColor = 'lightblue'
}

function yellow() {
    document.body.style.backgroundColor = 'yellow'
}

function reset() {
    document.body.style.backgroundColor = 'linen'
}

function showhtml() {
    document.getElementById('fig').src = 'img/HTML5_logo.png'
    document.getElementById('desc').innerHTML = 
        'Html은 웹문서를 작성하는데 사용하는 마크업 언어이다.'
}

function showcss() {
    document.getElementById('fig').src = 'img/CSS3_logo.png'
    document.getElementById('desc').innerHTML =
    
    }

function showjs() {
    document.getElementById('fig').src = 'img/Unofficial_JavaScript_logo.png'
    document.getElementById('desc').innerHTML =
    }

function hide() {
    document.getElementById('fig').src = ''
    document.getElementById('desc').innerHTML =''
}