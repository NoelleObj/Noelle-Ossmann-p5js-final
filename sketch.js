let sphers = [];

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight, WEBGL);
  for(let i = 0; i < 200; i++){
    sphers.push(new Particle(1, i*0.003, i*3));
  }
}

function draw() {
  //bg
  push();
  resetMatrix();
  noStroke();
  fill(0, 0, 0, 50);
  translate(0, 0, -2400);
  scale(4);
  rect(-width/2, -height/2, width, height);
  pop();


  for (let i = sphers.length - 1; i >= 0; i--) {
    sphers[i].update();
  }

}