
/*
* Homework 5
* Author: Maxine Chretien
* Date: Feb 2026
* A form that randomly generates 100 filled and unfilled circles in varying sizes
* Press mouse key to restart the canvas
*/



let totalCircles = 0;

function setup() {
  createCanvas(600, 600);
    background(0);
  colorMode (HSB)
  frameRate(10)
  
}

function draw() {
  
   // Decide: 50% chance for a filled circle, 50% for an outline
  if (random(1) < 0.5) {
    noStroke();
    fill(random(300, 350), random(0, 80), random(75, 100));
  } else {
    noFill(); 
    strokeWeight(5); // Set thickness of the outline
    stroke(random(300, 350), random(0, 80), random(75, 100));
  }

  //defining variables
  let circleSize=random(10,100)
  if (totalCircles<100) {
 let x = random(width);
     let y = random(height);
    
      ellipse(x, y, circleSize); //circles

    totalCircles++; // Increase the count manually
   } else {
    noLoop(); // Stop the animation once the limit is hit
   }
  
}
  

  //for statement that creates more circles
  let n=1;
  
    for(let i = 0; i<n; i++){
    let x= random(width);
    let y=random(height);
  
   circle(x,y,circleSize)
  
  
  //clear canvas
}
function mousePressed() {
  totalCircles = 0; // Reset the counter to 0
  background(0);  // Wipe the old circles away
  loop();           // Start the draw() loop again
}