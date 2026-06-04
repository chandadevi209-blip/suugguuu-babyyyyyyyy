const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();

window.addEventListener("resize", resize);

let trunkHeight = 0;
let branchGrowth = 0;
let treeOffset = 0;
let moveTreeLeft = false;

const particles = [];
const heartPoints = [];
const stars = [];
let showMessage = false;
let showButton = false;

let messageText =
"Babyyyyyyyyyy!!! 💖Babyyyy can you remind me what day it is today?\nOops... sorry 😝 I already knoww...\nKhikhikhi 🤭Are you ready to start your birthday celebration? ✨🎉";
let messageIndex = 0;

let displayedMessage = "";

function createStars() {
    stars.length = 0;

    for (let i = 0; i < 600; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            alpha: Math.random()
        });
    }
}

createStars();

function createHeart() {

    heartPoints.length = 0;

    const cx = canvas.width / 2;
    const cy = canvas.height * 0.43;
    const scale =   17;

    for (let i = 0; i < 1000; i++) {

        const t = Math.random() * Math.PI * 2;

        const x =
            16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

        const shrink = Math.sqrt(Math.random(6));

        heartPoints.push({
            x: cx + x * scale * shrink,
            y: cy - y * scale * shrink
        });
    }
}

createHeart();

window.addEventListener("resize", () => {
    createStars();
    createHeart();
});

let pointIndex = 0;

function drawBackground() {

    const g =
        ctx.createLinearGradient(
            0,
            0,
            0,
            canvas.height
        );

    g.addColorStop(0, "#060d44");
    g.addColorStop(0.5, "#0b0f26");
    g.addColorStop(1, "#020308");

    ctx.fillStyle = g;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

function drawStars() {

    stars.forEach(star => {

        star.alpha +=
            (Math.random() - 0.5) * 0.02;

        if (star.alpha > 1)
            star.alpha = 1;

        if (star.alpha < 0.2)
            star.alpha = 0.2;

        ctx.fillStyle =
            `rgba(255,255,255,${star.alpha})`;

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

}

function drawMoon() {

    ctx.save();
    
    const glow = ctx.createRadialGradient(100, 100, 10, 100, 100, 75);
    glow.addColorStop(0, "rgba(255, 254, 230, 0.2)");
    glow.addColorStop(1, "rgba(255, 254, 230, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(100, 100, 75, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fffef2";
    ctx.shadowColor = "#fffef2";
    ctx.shadowBlur = 15;

    ctx.beginPath();

    ctx.arc(
        100,
        100,
        50,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#060d44";

    ctx.beginPath();

    ctx.arc(
        125,
        90,
        50,
        0,
        Math.PI * 2
    );

    ctx.fill();
    ctx.restore();

}

function drawGround() {

    ctx.save();
    ctx.strokeStyle = "rgba(40, 32, 54, 0.4)";

    ctx.lineWidth = 10;

    ctx.beginPath();

    ctx.moveTo(
        40,
        canvas.height - 30
    );

    ctx.lineTo(
        canvas.width - 20,
        canvas.height - 30
    );

    ctx.stroke();
    
    ctx.fillStyle = "#040308";
    ctx.fillRect(0, canvas.height - 30, canvas.width, 30);
    ctx.restore();

}
let seedX = 8;
let seedY = -200;

let seedFalling = true;
let treeStarted = false;
function drawSeed() {

    if (!seedFalling) return;

    seedX = canvas.width / 2;

    const groundY = canvas.height - 30;

    seedY += 7;

    ctx.shadowColor = "#ff0095";
    ctx.shadowBlur = 30;

  const glow =
ctx.createRadialGradient(
    seedX,
    seedY,
    0,
    seedX,
    seedY,
    20
);

glow.addColorStop(0, "#ffffff");
glow.addColorStop(1, "#ff9ccf");

ctx.fillStyle = glow;
    ctx.beginPath();

    ctx.arc(
        seedX,
        seedY,
        12,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.shadowBlur = 0;

    if (seedY >= groundY) {
        seedFalling = false;
        treeStarted = true;
    }
}

function drawTree() {
    if (!treeStarted) return;

  if(moveTreeLeft){

    if(treeOffset < 500){

        treeOffset += 15;

    }else{

        showMessage = true;

    }

}

const x = canvas.width / 2 + treeOffset;
    const y = canvas.height - 30;

    const topY = y - trunkHeight;

    if (trunkHeight < 240) {
        trunkHeight += 1.5;
    }

    ctx.shadowColor = "#ff9ccf";
    ctx.shadowBlur = 20;

    ctx.fillStyle = "#ff9ccf";

    ctx.beginPath();

    ctx.moveTo(x - 40, y);
    ctx.lineTo(x + 40, y);

    ctx.lineTo(x + 8, topY);
    ctx.lineTo(x - 8, topY);

    ctx.closePath();

    ctx.fill();

    if (trunkHeight >= 240) {

        if (branchGrowth < 1) {
            branchGrowth += 0.005;
        }

        ctx.strokeStyle = "#ff9ccf";
        ctx.lineCap = "round";

        // Left Main
        ctx.lineWidth = 10;

        ctx.beginPath();
        ctx.moveTo(x, topY);

        ctx.quadraticCurveTo(
            x - 80,
            topY - 30,
            x - 220 * branchGrowth,
            topY - 140 * branchGrowth
        );

        ctx.stroke();

        // Right Main
        ctx.beginPath();
        ctx.moveTo(x, topY);

        ctx.quadraticCurveTo(
            x + 80,
            topY - 30,
            x + 220 * branchGrowth,
            topY - 140 * branchGrowth
        );

        ctx.stroke();

        // Center
        ctx.beginPath();
        ctx.moveTo(x, topY);

        ctx.quadraticCurveTo(
            x,
            topY - 80 * branchGrowth,
            x,
            topY - 180 * branchGrowth
        );

        ctx.stroke();

        // Left Small
        ctx.lineWidth = 6;

        ctx.beginPath();

        ctx.moveTo(
            x - 90 * branchGrowth,
            topY - 70 * branchGrowth
        );

        ctx.quadraticCurveTo(
            x - 150 * branchGrowth,
            topY - 90 * branchGrowth,
            x - 260 * branchGrowth,
            topY - 90 * branchGrowth
        );

        ctx.stroke();

        // Right Small
        ctx.beginPath();

        ctx.moveTo(
            x + 90 * branchGrowth,
            topY - 70 * branchGrowth
        );

        ctx.quadraticCurveTo(
            x + 150 * branchGrowth,
            topY - 90 * branchGrowth,
            x + 260 * branchGrowth,
            topY - 90 * branchGrowth
        );

        ctx.stroke();
    }

    ctx.shadowBlur = 0;

}

function spawnParticles() {
    if (!treeStarted) return;

    if (branchGrowth < 0.8) return;

    for (let i = 0; i < 80; i++) {

        if(pointIndex>=heartPoints.length){
    moveTreeLeft = true;
    return;
}
        const target =
            heartPoints[pointIndex];

        particles.push({

           x: canvas.width / 2 + treeOffset,
            y: canvas.height - 60 - trunkHeight + 100,
            tx: target.x,
            ty: target.y,

            size:
                Math.random() * 6 + 4,

            color: [
                "#ff69b4",
                "#ff1493",
                "#ffcc00",
                "#ff9966",
                "#ba55d3"
            ][Math.floor(Math.random() * 5)]

        });

        pointIndex++;
    }
}

function updateParticles() {

    particles.forEach(p => {

       p.x += (p.tx - p.x) * 0.70;
p.y += (p.ty - p.y) * 0.70;
    });

}

function drawHeartParticle(x, y, size, color){

    ctx.save();

    ctx.translate(x, y);

    ctx.scale(size / 20, size / 20);

    ctx.fillStyle = color;

    ctx.beginPath();

    ctx.moveTo(0, -5);

    ctx.bezierCurveTo(
        10, -20,
        25, -5,
        0, 20
    );

    ctx.bezierCurveTo(
        -25, -5,
        -10, -20,
        0, -5
    );

    ctx.fill();

    ctx.restore();
}

function drawParticles(){

    particles.forEach(p=>{

        ctx.shadowColor = p.color;
        ctx.shadowBlur = 15;

        let drawX = p.x;

        if(moveTreeLeft){
            drawX += treeOffset;
        }

        drawHeartParticle(
            drawX,
            p.y,
            p.size,
            p.color
        );

    });

    ctx.shadowBlur = 0;
}
function drawMessage(){

    if(!showMessage) return;

    if(messageIndex < messageText.length){

        for(let i=0;i<5;i++){

            if(messageIndex < messageText.length){

                displayedMessage +=
                messageText.charAt(messageIndex);

                messageIndex++;

            }

        }

    }else{

        showButton = true;

    }

    ctx.save();
    ctx.textAlign = "left";

    ctx.fillStyle = "#ffffff";

    ctx.shadowColor = "#ff69b4";
    ctx.shadowBlur = 15;

    ctx.font = "bold 34px 'Poppins', system-ui, sans-serif";

    wrapText(
        displayedMessage,
        60,
        180,
        600,
        55
    );

    ctx.restore();
}
function wrapText(text,x,y,maxWidth,lineHeight){

    const paragraphs = text.split("\n");

    paragraphs.forEach(paragraph=>{

        const words = paragraph.split(" ");

        let line = "";

        for(let n=0;n<words.length;n++){

            const testLine =
            line + words[n] + " ";

            const width =
            ctx.measureText(testLine).width;

            if(width > maxWidth && n > 0){

                ctx.fillText(
                    line,
                    x,
                    y
                );

                line =
                words[n] + " ";

                y += lineHeight;

            }else{

                line = testLine;

            }

        }

        ctx.fillText(
            line,
            x,
            y
        );

        y += lineHeight;

    });

}
function drawRGBButton(){

    if(!showButton) return;

    const x = 140;
    const y = 430;
    const w = 260;
    const h = 60;

    const shift = Date.now() * 0.03;

    ctx.save();

    const gradient =
    ctx.createLinearGradient(
        x,
        y,
        x + w,
        y
    );

    gradient.addColorStop(
        0,
        `hsl(${(shift)%360},100%,60%)`
    );

    gradient.addColorStop(
        0.25,
        `hsl(${(shift+90)%360},100%,60%)`
    );

    gradient.addColorStop(
        0.5,
        `hsl(${(shift+180)%360},100%,60%)`
    );

    gradient.addColorStop(
        0.75,
        `hsl(${(shift+270)%360},100%,60%)`
    );

    gradient.addColorStop(
        1,
        `hsl(${(shift+360)%360},100%,60%)`
    );

    ctx.shadowColor = `hsl(${(shift)%360},100%,60%)`;
    ctx.shadowBlur = 15;
    ctx.fillStyle = gradient;

    ctx.beginPath();

    ctx.roundRect(
        x,
        y,
        w,
        h,
        30
    );

    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "white";

    ctx.font = "bold 20px 'Poppins', system-ui, sans-serif";

    ctx.textAlign = "center";

    ctx.fillText(
        "START ✨",
        x + w/2,
        y + 38
    );
    ctx.restore();

}
canvas.addEventListener("click", function(e){

    if(!showButton) return;

    const x = 140;
    const y = 430;
    const w = 260;
    const h = 60;

    if(
        e.clientX >= x &&
        e.clientX <= x + w &&
        e.clientY >= y &&
        e.clientY <= y + h
    ) {
        window.location.href = "celebration.html";
    }

});
function animate() {

    drawBackground();

    drawStars();
    

    drawMoon();
    

    drawGround();
    

    drawSeed();


    drawTree();

    spawnParticles();

    updateParticles();

    drawParticles();
    drawMessage();

    drawRGBButton();

    requestAnimationFrame(
        animate
    );
}

animate();