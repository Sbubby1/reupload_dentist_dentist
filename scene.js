let canvas = document.getElementById("myCanvas")
let pencil = canvas.getContext("2d")


function drawGrass () {
pencil.fillStyle = "green";

pencil.fillRect(0, 330, 500, 100);
}


document.getElementById("drawGround").addEventListener("click", drawGrass)

function drawSun () {
pencil.beginPath();
pencil.arc(450, 50, 40, 0, Math.PI * 2);
pencil.fillStyle = "yellow"
pencil.fill();
pencil.closePath();
}

document.getElementById("drawSun").addEventListener("click", drawSun)

function drawBoulder () {

pencil.beginPath();

pencil.moveTo(300, 300);

pencil.lineTo(400, 270);

pencil.lineTo(450, 350);

pencil.lineTo(270, 350)

pencil.closePath();

pencil.stroke();

pencil.fillStyle = "Brown"
pencil.fill();

pencil.beginPath();
}

document.getElementById("drawBoulder").addEventListener("click", drawBoulder)

function clearCanvas () {
    pencil.clearRect(0, 0, 500, 400)
}


document.getElementById("ClearCanvas").addEventListener("click", clearCanvas)