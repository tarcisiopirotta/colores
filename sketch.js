//let c;
let caminantes = [];
let cantidad = 100;

function setup() {
  createCanvas(displayWidth,displayHeight);
  capaCaminantes = createGraphics(displayWidth,displayHeight);
  for( let i=0 ; i<cantidad ; i++ ){
    caminantes[i] = new Caminante();
  }
  //c =new Caminante();
  background(255);
}

function draw() {
  colorMode( HSB , 255 , 255 , 255 , 255 );
  this.colorFondo = color( random(255) , 255 , 255 ,30 );
 background(colorFondo);

  for( let i=0 ; i<cantidad ; i++ ){
    caminantes[i].mover();
    caminantes[i].dibujar();
  }
  image(capaCaminantes, 0, 0);
}
