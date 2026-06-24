//J.S FOR HEADER

// search-box open close js code
let navbar = document.querySelector(".navbar");
let searchBox = document.querySelector(".search-box .bx-search");
// let searchBoxCancel = document.querySelector(".search-box .bx-x");

searchBox.addEventListener("click", ()=>{
  navbar.classList.toggle("showInput");
  if(navbar.classList.contains("showInput")){
    searchBox.classList.replace("bx-search" ,"bx-x");
  }else {
    searchBox.classList.replace("bx-x" ,"bx-search");
  }
});

// sidebar open close js code
let navLinks = document.querySelector(".nav-links");
let menuOpenBtn = document.querySelector(".navbar .bx-menu");
let menuCloseBtn = document.querySelector(".nav-links .bx-x");
menuOpenBtn.onclick = function() {
navLinks.style.left = "0";
}
menuCloseBtn.onclick = function() {
navLinks.style.left = "-100%";
}


// sidebar submenu open close js code
let htmlcssArrow = document.querySelector(".htmlcss-arrow");
htmlcssArrow.onclick = function() {
 navLinks.classList.toggle("show1");
}
let moreArrow = document.querySelector(".more-arrow");
moreArrow.onclick = function() {
 navLinks.classList.toggle("show2");
}
let jsArrow = document.querySelector(".js-arrow");
jsArrow.onclick = function() {
 navLinks.classList.toggle("show3");
}


//FOR Animated TexT IN J.S

const text = document.querySelector(".sec-text");


const textLoad = () =>{
    setTimeout(()=>{
        text.textContent = "UNSTITCHED";
    },0);

    setTimeout(()=>{
        text.textContent = "LAWN 2023";
    },3000);

    setTimeout(()=>{
        text.textContent = "Pre-Wedding";
    },6000);

    setTimeout(()=>{
        text.textContent = "Gents Fabrics";
    },9500);
}

textLoad();
setInterval(textLoad,12000);  //setinterval laga tar code ko run krna ka lia use hota ha yeh every 16 sec bd textload ko dobara run kr data ha


//For Detail Product Page change the main img when click on small img

var mainImg = document.getElementById("MainImg");
var smallImg = document.getElementsByClassName("small-img");

        smallImg[0].onclick = function (){  //when a small img is click it replace with mainimg [0] represent index
            mainImg.src = smallImg[0].src;
        }
        smallImg[1].onclick = function (){
            mainImg.src = smallImg[1].src;
        }
        smallImg[2].onclick = function (){
            mainImg.src = smallImg[2].src;
        }
        smallImg[3].onclick = function (){
            mainImg.src = smallImg[3].src;
        }