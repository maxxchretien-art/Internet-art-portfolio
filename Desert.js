function setup() {
  createCanvas(400, 400);
  background('#FFD960');

}

function draw() {
  
  //param
  noStroke();
  smooth();
  let cactusW = 30;
  let cactusH = 40;
  
  //ground
  fill('#A5906F');
  ellipse(300,295,450,150);
  fill('#C8B485');
  ellipse(120,310,450,150);
  fill('#EBD89B');
  ellipse(200,280,400,35);  
  rect(0, 270, 400, 400);
  
  //pyramid
  fill('rgba(216,198,142,10)');
  triangle(250, 150, 150, 300, 250, 325);
  
  fill('rgba(190,174,124,10)');
  triangle(250, 150, 350, 300, 250, 325);
  
  //param
  
  stroke(1);
  
  //cactus
  fill('#109701'); 
  noStroke();
  ellipse(35, 250, 18, 80);
  ellipse(45, 250, 20, 8);
  ellipse(52, 242, 8, 20);
  ellipse(25, 258, 20, 8);
  ellipse(18, 250, 8, 20);
   //cactus 2
  ellipse(100,350, cactusW, cactusH);
  //cactus 3
  ellipse(330,370, cactusW, cactusH);
  
  //flower 1
  fill('#F18FCE')
  ellipse(108,335,15,8)
  ellipse(108,335,8,15)
  fill('#FFEB3B')
  ellipse(108,335,5)
  //flower 2
    fill('#F18FCE')
  ellipse(320,355,15,8)
  ellipse(320,355,8,15)
  fill('#FFEB3B')
  ellipse(320,355,5)
  
  //sun
  fill('#FF9800');
  ellipse(375,25,100,100);
  //bush
  fill('#837050')
  ellipse(200,352,40,2)
  triangle(215,360,185,360,230,330)
  triangle(215,360,185,360,165,330)
  triangle(215,360,185,360,210,325)
  triangle(215,360,185,360,180,325)
  //cloud
  fill('#FFFFFF')
  ellipse(200,60,90,40)
   ellipse(160,95,90,50)
    ellipse(230,95,150,50)
  ellipse(30,60,90,40)
   ellipse(60,80,90,40)
} 

  
  
      