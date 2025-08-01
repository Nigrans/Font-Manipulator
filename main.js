rightWristX=0;
leftWristX=0;
difference=0;
function preload(){}
function setup(){
    canvas=createCanvas(550,400);
    canvas.position(650,200);
    video=createCapture(VIDEO);
    video.size(550,500)

    poseNet=ml5.poseNet(video,modelLoaded);
    poseNet.on("pose",gotPoses);
}
function modelLoaded(){
    console.log("poseNet is initialized");
}
function gotPoses(results){
    if (results.length>0){
        leftWristX=results[0].pose.leftWrist.x;
        rightWristX=results[0].pose.rightWrist.x;
        difference=floor(leftWristX=rightWristX);
        console.log("leftWristx= " +leftWristX+ "rightWristx= " +rightWristX+ "difference= " +difference);

    }
}
function draw(){
    document.getElementById("font_size").innerHTML="The width and height of your font is: "+difference+"px";
    background("cyan");
    text("Benjamin",30,200);
    textSize(difference);
    
}