
let startTime;
let bloomDuration = 8000;

function setup() {
  let canvas = createCanvas(600, 500);
  canvas.parent("flower");
  angleMode(RADIANS);
  startTime = millis();
}

function draw() {
  background(255, 241, 235);

  let time = constrain(
    (millis() - startTime) / bloomDuration,
    0, 1
  );

  let growth = easeOut(constrain(time * 1.8, 0, 1));
  let bloom = easeOut(constrain((time - 0.3) / 0.7, 0, 1));

  drawBackground();
  drawGround();
  drawStem(growth);
  drawLeaves(growth);

  if (growth > 0.7) {
    drawFlower(bloom);
  } else {
    drawBud(growth);
  }
}

function easeOut(t) {
  return 1 - pow(1 - t, 3);
}

// Soft background
function drawBackground() {
  noStroke();

  fill(255, 255, 255, 90);
  ellipse(300, 190, 360, 360);

  fill(255, 255, 255, 45);
  ellipse(150, 100, 130, 130);
  ellipse(470, 280, 160, 160);
}

// Ground shadow
function drawGround() {
  noStroke();
  fill(120, 135, 91, 45);
  ellipse(300, 455, 200, 18);
}

// Growing curved stem
function drawStem(growth) {
  let x0 = 300, y0 = 445;
  let x1 = 280, y1 = 340;
  let x2 = 325, y2 = 250;
  let x3 = 300, y3 = 170;

  noFill();
  stroke(48, 105, 57);
  strokeWeight(9);
  strokeCap(ROUND);

  beginShape();
  for (let i = 0; i <= growth * 100; i++) {
    let t = i / 100;
    let x = bezierPoint(x0, x1, x2, x3, t);
    let y = bezierPoint(y0, y1, y2, y3, t);
    vertex(x, y);
  }
  endShape();

  // Stem highlight
  stroke(115, 161, 99);
  strokeWeight(2.5);

  beginShape();
  for (let i = 0; i <= growth * 100; i++) {
    let t = i / 100;
    let x = bezierPoint(x0, x1, x2, x3, t) - 2;
    let y = bezierPoint(y0, y1, y2, y3, t);
    vertex(x, y);
  }
  endShape();
}

// Leaves
function drawLeaves(growth) {
  if (growth < 0.45) return;

  let leafGrowth = constrain((growth - 0.45) / 0.55, 0, 1);

  push();
  translate(290, 350);
  rotate(-0.7);
  scale(leafGrowth);
  drawLeaf();
  pop();

  push();
  translate(310, 300);
  rotate(0.8);
  scale(leafGrowth);
  drawLeaf();
  pop();
}

function drawLeaf() {
  noStroke();
  fill(55, 125, 65);

  beginShape();
  vertex(0, 0);
  bezierVertex(25, -55, 75, -55, 95, -8);
  bezierVertex(65, 28, 25, 25, 0, 0);
  endShape(CLOSE);

  stroke(145, 185, 110);
  strokeWeight(2);
  line(0, 0, 88, -8);
}

// Closed flower bud
function drawBud(growth) {
  push();
  translate(300, 170);
  scale(growth);

  noStroke();
  fill(130, 25, 42);
  ellipse(0, 0, 28, 50);

  fill(190, 35, 55);
  ellipse(0, -10, 24, 35);

  fill(55, 115, 60);
  triangle(-9, 18, 0, 38, 9, 18);

  pop();
}

// Fully blooming flower
function drawFlower(opening) {
  push();
  translate(300, 170);

  let sway = sin(millis() * 0.001) * 0.025;
  rotate(sway);

  let petalLength = lerp(12, 85, opening);
  let petalWidth = lerp(5, 38, opening);

  // Outer layer
  for (let i = 0; i < 10; i++) {
    drawPetal(
      TWO_PI * i / 10,
      petalLength,
      petalWidth,
      color(165, 15, 40)
    );
  }

  // Middle layer
  for (let i = 0; i < 8; i++) {
    drawPetal(
      TWO_PI * i / 8 + 0.2,
      petalLength * 0.78,
      petalWidth * 0.8,
      color(205, 28, 54)
    );
  }

  // Inner layer
  for (let i = 0; i < 6; i++) {
    drawPetal(
      TWO_PI * i / 6 + 0.4,
      petalLength * 0.55,
      petalWidth * 0.65,
      color(235, 67, 82)
    );
  }

  // Golden centre
  noStroke();
  fill(231, 166, 64);
  ellipse(0, 0, 23 * opening, 23 * opening);

  fill(130, 80, 35);
  for (let i = 0; i < 12; i++) {
    let a = TWO_PI * i / 12;
    ellipse(
      cos(a) * 7 * opening,
      sin(a) * 7 * opening,
      3, 3
    );
  }

  pop();
}

// Drawing each individual petal
function drawPetal(angle, length, width, petalColor) {
  push();
  rotate(angle);

  noStroke();
  fill(petalColor);

  beginShape();
  vertex(-width * 0.15, 0);

  bezierVertex(
    -width, -length * 0.35,
    -width * 0.8, -length * 0.85,
    0, -length
  );

  bezierVertex(
    width * 0.8, -length * 0.85,
    width, -length * 0.35,
    width * 0.15, 0
  );

  endShape(CLOSE);

  // Petal highlight
  noFill();
  stroke(255, 150, 165, 90);
  strokeWeight(1.5);

  bezier(
    0, -5,
    -width * 0.2, -length * 0.3,
    width * 0.2, -length * 0.65,
    0, -length * 0.85
  );

  pop();
}

// Restart button function
function restartFlower() {
  startTime = millis();
}
