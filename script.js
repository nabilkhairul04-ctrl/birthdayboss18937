const message = `

Initializing Love.exe...

Loading Memories...

Compiling Happiness...

Sending Love...

Imelda,

today is your birthday,

so I made you this computer program.

XOXO ❤️

`;

let i = 0;

function typeWriter(){

if(i < message.length){

document.getElementById("typingText").innerHTML += message.charAt(i);

i++;

setTimeout(typeWriter,60);

}

}

typeWriter();


// Love Counter

const loveDate = new Date("2023-09-08");

function updateLoveCounter(){

const now = new Date();

const diff = now - loveDate;

const days =
Math.floor(diff/(1000*60*60*24));

const hours =
Math.floor(diff/(1000*60*60));

const minutes =
Math.floor(diff/(1000*60));

document.getElementById("days")
.innerHTML = days + " Days ❤️";

document.getElementById("hours")
.innerHTML = hours.toLocaleString() + " Hours ❤️";

document.getElementById("minutes")
.innerHTML = minutes.toLocaleString() + " Minutes ❤️";

}

updateLoveCounter();

setInterval(updateLoveCounter,1000);


// Relationship Counter

const startDate = new Date("2023-09-08");

const today = new Date();

const diffDays =
Math.floor(
(today-startDate)/(1000*60*60*24)
);

document.getElementById("daysCounter")
.innerHTML =
diffDays + " Days ❤️";


// Secret Letter

document
.getElementById("secretBtn")
.addEventListener("click",()=>{

document
.getElementById("popup")
.style.display="block";

});

function closePopup(){

document
.getElementById("popup")
.style.display="none";

}


// Cake Fireworks

document
.getElementById("cake")
.addEventListener("click",()=>{

for(let i=0;i<100;i++){

const heart =
document.createElement("div");

heart.innerHTML =
["💖","❤️","✨","🎉"]
[Math.floor(Math.random()*4)];

heart.style.position="fixed";

heart.style.left=
Math.random()*100+"vw";

heart.style.top=
Math.random()*100+"vh";

heart.style.fontSize=
(Math.random()*30+20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},3000);

}

});


// Gift Button

document
.getElementById("giftBtn")
.addEventListener("click",()=>{

document
.getElementById("giftMessage")
.style.display="block";

document
.getElementById("bgMusic")
.play();

});


// Easter Egg

let secret = "";

document.addEventListener("keydown",(e)=>{

secret += e.key.toUpperCase();

if(secret.length > 3){

secret = secret.slice(-3);

}

if(secret === "ILY"){

alert("❤️ I LOVE YOU IMELDA ❤️");

}

});


// Slideshow

const photos = [

"Photos/photo1.jpeg",
"Photos/photo2.jpeg",
"Photos/photo3.jpeg",
"Photos/photo4.jpeg",
"Photos/photo5.jpeg",
"Photos/photo6.jpeg",
"Photos/photo7.jpeg",
"Photos/photo8.jpeg",
"Photos/photo9.jpeg",
"Photos/photo10.jpeg",
"Photos/photo11.jpeg",
"Photos/photo12.jpeg",
"Photos/photo13.jpeg",
"Photos/photo14.jpeg"

];

let current = 0;

setInterval(()=>{

current++;

if(current >= photos.length){

current = 0;

}

document
.getElementById("slideImage")
.src = photos[current];

},3000);


// Password Screen

function unlockSite(){

const pass =
document.getElementById("password").value;

if(pass === "080923"){

document
.getElementById("lockScreen")
.style.display = "none";

document
.getElementById("websiteContent")
.style.display = "block";

}else{

alert("Wrong password ❤️");

}

}

document
.getElementById("password")
.addEventListener("keypress", function(event){

if(event.key === "Enter"){

unlockSite();

}

});