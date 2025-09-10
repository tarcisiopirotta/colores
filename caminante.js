
class Caminante{

    constructor(){
        this.x = 100;
        this.y = 100;
        this.t = 20;      
        this.vel = 4;  
        this.dir = radians( 30 );
        push();
        colorMode( HSB , 255 , 255 , 255 , 255 );
        this.colorRelleno = color( random(255) , 255 , 255 ,30 );
        pop();
    }

    dibujar(){
        capaCaminantes.push();
        capaCaminantes.fill( this.colorRelleno );
        //capaCaminantes.stroke( 255 , 40 );
        capaCaminantes.noStroke();  
        capaCaminantes.ellipse( this.x , this.y , this.t , this.t );
        capaCaminantes.pop();
    }

    mover(){
        //movimiento con coordenadas polares
        this.dir += radians( random(-10,10) );

        let dx = this.vel * cos( this.dir );
        let dy = this.vel * sin( this.dir );

        this.x += dx;
        this.y += dy;

        //Espacio toroidal
        // var = ( condicion ? valor-si : valor-no );
        this.x = ( this.x>width ? this.x-width : this.x);
        this.x = ( this.x<0 ? this.x+width : this.x);
        this.y = ( this.y>height ? this.y-height : this.y);
        this.y = ( this.y<0 ? this.y+height : this.y);
    }

}