let btn1=document.getElementById("btn1");
let Going=document.getElementById("Going");
let going=document.getElementById("going-out");
going.style.display="none";
function display(){
    Going.style.display="none"
    going.style.display="block";
}
let btn2=document.getElementById("btn2");
function undisable(){
    Going.style.display="block"
    going.style.display="none";
}
let btn5=document.getElementById("btn5");
let btn6=document.getElementById("btn6");
let home=document.getElementById("home");
let homeclothes=document.getElementById("homeclothes");
home.style.display="none";
function show(){
    home.style.display="block";
    homeclothes.style.display="none";
}
function unshow(){
    homeclothes.style.display="block";
    home.style.display="none";
}

// validation



function validation(){
    let fullname=document.getElementById("fullname").value;
    let email=document.getElementById("email").value;
    let country=document.getElementById("country").value;
    let nameerror=document.getElementById("nameerror");
    let emailerror=document.getElementById("emailerror");
    let countryerror=document.getElementById("countryerror");

    if(fullname==="" && email==="" && country===""){
        nameerror.innerText="please enter your name!"
        emailerror.innerText="please enter your email!"
        countryerror.innerText="please enter your country!"
    }
}