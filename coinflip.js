/*
* Homeowrk 3
* Maxine Chretien
* Jan 2026
* A coin flip that randomly lands on heads (Dog) or tails (paws)
*Click to flip coin
*/


let x = 1;
let angle = 0;
let flipping = false;

function setup() {
  createCanvas(500, 500);
  textSize(32);
  textAlign(CENTER, CENTER);
  stroke(0);
  strokeWeight(2);
}

function draw() {
  background("#947A54");
  translate(width / 2, height / 2);

  // fake 3D flip width
  let w = 100 * abs(cos(angle));

  if (x === 1) {
    sceneA(w);
  }

  if (x === 2) {
    sceneB(w);
  }

  // animate only while flipping
  if (flipping) {
    angle += 0.2;

    if (angle >= TWO_PI) {
      angle = 0;
      flipping = false;
      x = int(random(1, 3)); // land on 1 or 2
    }
  }
}

function mousePressed() {
  if (!flipping) {
    flipping = true;
  }
}

// 🐶 face
function sceneA(w) {
  fill("#B3B3B3");
  ellipse(0, 0, w, 100);

  if (w > 50) {
    fill("#FFFFFF");
    text("🐶", 0, 5);
  }
}

// 🐾 face
function sceneB(w) {
  fill("#B3B3B3");
  ellipse(0, 0, w, 100);

  if (w > 50) {
    fill("#FFFFFF");
    text("🐾", 0, 5);
  }
}








 
 
  

  
  
  
  
  


