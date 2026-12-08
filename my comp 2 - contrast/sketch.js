let swapped = false;

function setup() {
    createCanvas(800, 800);
}

function draw() {
    background(0);
    noStroke();

//white side of background
    fill(255);
    rect(0, 0, 400, 800 );


if (swapped == false) {

//the circles 
    fill(255);
    circle(400, 200, 400); //top white circle

    fill(0);
    circle(400, 600, 400);//big black circle 

    fill(0);
    circle(480, 200, 100); //small black cirlce 

    fill(255);
    circle(350, 600, 100); //small white cricle 
} else {

    //reversing the colours
    fill(0);
    circle(400, 200, 400);

    fill(255);
    circle(400, 600, 400);

    fill(255);
    circle(340, 200, 100);

    fill(0);
    circle(500, 600, 100);
}

}

function mousePressed() {
    swapped = !swapped;
}

//short explanation: code starts with swapped = false so when swapped is compared to false it runs the origional drawing
//however when you press on the canvas this '!' reverses the swapped value to TRUE meaning the else function will play
//the else function is simply swapping the colours of the cirlces.