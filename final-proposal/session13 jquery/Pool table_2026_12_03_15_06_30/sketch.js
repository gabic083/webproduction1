
let radius = 12;
let edge = 55;
let inner = edge + radius;

let balls = [];

function setup() {
  createCanvas(720, 400);
  noStroke();

  ellipseMode(RADIUS);
  rectMode(CORNERS);

  // Create colored balls
  for (let i = 0; i < 10; i++) {
    balls.push({
      x: random(150, 600),
      y: random(100, 300),
      speedX: 0,
      speedY: 0,
      color: [
        [230, 60, 55],
        [240, 190, 40],
        [50, 90, 210],
        [220, 100, 180],
        [240, 120, 35],
        [130, 70, 180],
        [40, 160, 100],
        [230, 220, 190],
        [30, 30, 35],
        [230, 80, 80]
      ][i]
    });
  }
}

function draw() {
  background(35, 20, 12);

  // Draw table border
  fill(95, 55, 30);
  rect(15, 15, width - 15, height - 15, 18);

  // Draw green table
  fill(20, 105, 65);
  rect(edge, edge, width - edge, height - edge, 8);

  // Draw pockets
  fill(10);
  circle(edge, edge, 15);
  circle(width - edge, edge, 15);
  circle(edge, height - edge, 15);
  circle(width - edge, height - edge, 15);
  circle(width / 2, edge, 13);
  circle(width / 2, height - edge, 13);

  // Cursor-controlled ball
  let cueX = constrain(mouseX, inner, width - inner);
  let cueY = constrain(mouseY, inner, height - inner);

  // Move colored balls
  for (let b of balls) {

    b.x += b.speedX;
    b.y += b.speedY;

    // Slow down balls
    b.speedX *= 0.99;
    b.speedY *= 0.99;

    // Bounce off table edges
    if (b.x < inner || b.x > width - inner) {
      b.speedX *= -1;
    }

    if (b.y < inner || b.y > height - inner) {
      b.speedY *= -1;
    }

    // Detect contact with cursor
    if (dist(cueX, cueY, b.x, b.y) < radius * 2) {
      b.speedX = random(-6, 6);
      b.speedY = random(-6, 6);
    }

    // Draw ball
    fill(b.color);
    circle(b.x, b.y, radius);

  
  }

  // Draw white cursor ball
  fill(255);
  circle(cueX, cueY, radius);
}