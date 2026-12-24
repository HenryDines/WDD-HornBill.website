let images = [
    "images/banner.jpg",
    "images/karate.jpg",
    "images/muaythai.png",
    "images/judo.png",
    "images/jiujitsu.png"
];

let currentImage = 0;

function nextImage(){
    currentImage ++;

    if(currentImage == images.length){
        currentImage = 0;
    }

    document.getElementById("banner-img").src = images[currentImage];

    updateDots();
}

function previousImage(){
    currentImage--;

    if(currentImage < 0){
        currentImage = images.length - 1;
    }

    document.getElementById("banner-img").src = images[currentImage];

    updateDots();
}

function updateDots(){
    for(let i = 0; i < images.length; i++){
        document.getElementById("dot" + i).className = "dot";
    }
    document.getElementById("dot" + currentImage).className = "dot active";
}

function toggleMenu(){
    let menu = document.getElementById("nav-menu");

    if(menu.style.display == "block"){
        menu.style.display = "none";
    }
    else{
        menu.style.display = "block";
    }
}

function submitForm(event){
    event.preventDefault();

    alert("Free trial registration successful!");
}

function submitContactForm(event){
    event.preventDefault();
    alert("Message submitted successfully!");
}
