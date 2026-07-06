// Popup
window.onload = function () {
  document.getElementById("popup").style.display = "flex";
};

// ปิด Popup
document.querySelector(".close").onclick = function () {
  document.getElementById("popup").style.display = "none";
};

let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n){
  showSlides(slideIndex += n);
}

function currentSlide(n){
  showSlides(slideIndex = n);
}

function showSlides(n){
  let i;
  let slides = document.getElementsByClassName("slides");
  let dots = document.getElementsByClassName("dot");

  if(n > slides.length){slideIndex = 1;}
  if(n < 1){slideIndex = slides.length;}

  for(i=0;i<slides.length;i++){
    slides[i].style.display="none";
  }

  for(i=0;i<dots.length;i++){
    dots[i].className=dots[i].className.replace(" active","");
  }

  slides[slideIndex-1].style.display="block";
  dots[slideIndex-1].className+=" active";
}

// เลื่อนอัตโนมัติทุก 4 วินาที
setInterval(function(){
  plusSlides(1);
},4000);
/* =======================================================
   Executive Information Center
======================================================= */

// เปิด Popup
function openExecutive(){

    document.getElementById("executivePopup").style.display="flex";

}

// ปิด Popup
function closeExecutive(){

    document.getElementById("executivePopup").style.display="none";

}

// เปลี่ยนแท็บ
function showExecutive(event,id){

    // ซ่อนทุกเนื้อหา
    let contents=document.querySelectorAll(".tab-content");

    contents.forEach(function(item){

        item.classList.remove("active");

    });

    // เอา active ออกจากทุกปุ่ม
    let tabs=document.querySelectorAll(".tab-btn");

    tabs.forEach(function(item){

        item.classList.remove("active");

    });

    // แสดงแท็บที่เลือก
    document.getElementById(id).classList.add("active");

    // เปลี่ยนสีปุ่ม
    event.currentTarget.classList.add("active");

}

// คลิกพื้นหลังเพื่อปิด Popup
window.addEventListener("click",function(e){

    let popup=document.getElementById("executivePopup");

    if(e.target===popup){

        closeExecutive();

    }

});

// กดปุ่ม ESC เพื่อปิด Popup
document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        closeExecutive();

    }

});
/* ================= SEARCH ================= */

function openSearch(){

document.getElementById("searchPopup").style.display="flex";

document.getElementById("searchInput").focus();

}

function closeSearch(){

document.getElementById("searchPopup").style.display="none";

}

const pages=[

"หน้าหลัก",

"ข่าวประชาสัมพันธ์",

"ผลงานวิจัย",

"อบรม",

"ดาวน์โหลด",

"ติดต่อเรา",

"R2R",

"CQI",

"HA",

"Innovation",

"วิจัย"

];

document.getElementById("searchInput").addEventListener("keyup",function(){

let keyword=this.value.toLowerCase();

let html="";

pages.forEach(function(item){

if(item.toLowerCase().includes(keyword)){

html+=`<div class="result-item">${item}</div>`;

}

});

document.getElementById("searchResult").innerHTML=html;

});

window.onclick=function(e){

let popup=document.getElementById("searchPopup");

if(e.target==popup){

closeSearch();

}

}
// แสดง Popup เมื่อเปิดเว็บ
window.onload = function(){

    document.getElementById("newsPopup").style.display = "flex";

}

// ปิด Popup
function closeNews(){

    document.getElementById("newsPopup").style.display = "none";

}
function openNewsPopup(){

    document.getElementById("newsPopup").style.display="flex";

}

function closeNews(){

    document.getElementById("newsPopup").style.display="none";

}

window.onload=function(){

    openNewsPopup();

}