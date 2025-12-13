class Particle{
    constructor(rateX, rateY, offset){
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.noiseScale = 0.006;
        this.time = 0;
        this.yTime = 0;
        this.scale = 1500;

        this.rateX = rateX;
        this.rateY = rateY;
        this.offset = offset;
    }

    update(){
        //increment time
        this.time++;
        
        this.setPos();
        this.drawSphere();

    }

    setPos(){

        //yOfseat increase and decrease
        if(this.time%3000 < 1500){
            this.yTime += 1;
        }
        else{
            this.yTime -= 1;
        }

        print(this.yTime);
        //generate position from noise
        this.x = this.scale * (noise((this.time - this.offset) * this.noiseScale * this.rateX, (this.yTime - this.offset) * this.noiseScale * this.rateY) - 0.5);

        this.y = this.scale * (noise((this.time - this.offset + 400) * this.noiseScale * this.rateX, (this.yTime - this.offset) * this.noiseScale * this.rateY) - 0.5);

        this.z = this.scale * (noise((this.time - this.offset + 800) * this.noiseScale * this.rateX, (this.yTime - this.offset) * this.noiseScale * this.rateY) - 0.5);
    }

    drawSphere(){
        //draw sphere
        push();  
        fill(0);    
        stroke(100, 0, 255)         
        translate(this.x, this.y, this.z);
        sphere(30);
        pop();
    }
}