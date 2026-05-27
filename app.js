//Values

//Canvas
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

//Car
let carWidth = 80;
let carHeight = 40;
let carX;
let carY;
let carAngle = 0;

let carTurnSpeed = 3;
const carMaxSpeed = 10;
let carSpeed = 0;

//Functions
function rotateCar() {
  ctx.translate(carX + carWidth / 2, carY + carHeight / 2);
  ctx.rotate((carAngle * Math.PI) / 180);
  ctx.translate(-(carX + carWidth / 2), -(carY + carHeight / 2));

  if (carAngle > 359) carAngle = 0;
}

function drawCar() {
  ctx.save();
  ctx.fillStyle = "yellow";
  rotateCar();
  ctx.fillRect(carX, carY, carWidth, carHeight);
  ctx.restore();
}

function drawGame() {
  ctx.reset();
  drawCar();
}

//Main
window.addEventListener("keydown", (e) => {
  if (e.defaultPrevented) return;

  switch (e.key) {
    case "w":
      carX += Math.cos((carAngle * Math.PI) / 180) * carSpeed;
      carY += Math.sin((carAngle * Math.PI) / 180) * carSpeed;
      break;
  }

  switch (e.key) {
    case "a":
      carAngle += carTurnSpeed;
      break;
  }

  switch (e.key) {
    case "s":
      carX -= Math.cos((carAngle * Math.PI) / 180) * carSpeed;
      carY -= Math.sin((carAngle * Math.PI) / 180) * carSpeed;
      break;
  }

  switch (e.key) {
    case "d":
      carAngle -= carTurnSpeed;
      break;
  }

  if (carSpeed < carMaxSpeed) carSpeed += 0.1;
  drawGame();
});

window.onload = function () {
  canvas.width = 500;
  canvas.height = 500;
  carX = canvas.width / 2 - carWidth;
  carY = canvas.height / 2 - carHeight;

  drawGame();
};
