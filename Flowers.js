/*
* Project 1
* Maxine Chretien
* Feb 2026
* When the user clicks on the canvas, a new flower is created varying in color, size of petal, length of petal, and size of center, depending on where the user clicks.
* Click anywhere on the canvas to reveal a flower!
*/



//colors
  let r = 100;
  let g = 100;
  let b = 100;
  let a = 100;
  let petalCount = 3

function setup() {
  createCanvas(600, 600);
  petalCount = int(random(5, 15));
    background('#ABD877FF')
  noLoop()
}






//color changes only when clicked
function mousePressed() {
  flower (mouseX,mouseY);
  
  r = random(255);
  g = random(255);
  b = random(255);
  a = random(255);
//petal count only when clicked
  petalCount = int(random(5, 15));
}

//extra graphics
function draw(){
  noStroke ();
  fill ('#4CAF50')
  
  ellipse (300,300, 10,30)
   ellipse (300,300,30,10)
  ellipse (100,100, 10,30)
   ellipse (100,100,30,10)
   ellipse (460,150, 10,30)
   ellipse (460,150,30,10)
     ellipse (150,480, 10,30)
   ellipse (150,480,30,10)
  
}

//flower parameters
function flower(x,y){
  
  angleMode(DEGREES);
 
  
let flowerMiddleSize= random (10,35)
let petalWidth = map(x, 0, width, 10, 25);
let petalLength = map(y, 0, height, 20, 60);
fill(r, g, b);
  
  //petals rotating on the circle center
    push();
  translate(x, y);
  for (let i = 0; i < petalCount; i++) {
    rotate(360 / petalCount);
    ellipse(0, -petalLength / 2, petalWidth, petalLength);
  }
    pop();
  
   //middle of the flower
  fill('#FFE500');
  ellipse(x,y,flowerMiddleSize,flowerMiddleSize);
  
  
  
}


  
  
  




  
  


  
  



  
 
  
