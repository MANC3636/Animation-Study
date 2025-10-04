const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

//helper variables
const CANVAS_WIDTH = canvas.width = 778;
const CANVAS_HEIGHT = canvas.height = 625;

const spriteWidth = 1038; 
const spriteHeight = 833;
let gameFrame = 0;



let index = 3;




const myImg = document.getElementById('myImg');




function animate(){
    if(gameFrame<4){
        
        //ctx.clearRect(0 , 0, CANVAS_WIDTH, CANVAS_HEIGHT); //clears screen
      
        let frameX = spriteWidth * gameFrame;//this and the next line get the image
        let frameY = spriteHeight * 0;
        

        ctx.drawImage(myImg,frameX,frameY,spriteWidth,spriteHeight,
            0,0,CANVAS_WIDTH,CANVAS_HEIGHT);//here we draw the image
        gameFrame++; //here we move to the next image
    }else{gameFrame=0;}//line 33 re-sets the "loop"
   
    
    requestAnimationFrame(animate);
}
animate();

