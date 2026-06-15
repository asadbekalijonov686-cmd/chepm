function setReminder(){

alert(
"⏰ O'yin boshlanishidan 10 daqiqa oldin eslatma beriladi!"
);

}

function enableDarkMode(){

document.body.classList.add("dark");

}

function enableLightMode(){

document.body.classList.remove("dark");

}

function searchClub(){

let input =
document
.getElementById("searchInput")
.value
.toLowerCase();

let clubs =
document
.querySelectorAll(".club-card");

clubs.forEach(club=>{

let text =
club.innerText
.toLowerCase();

if(text.includes(input)){

club.style.display="block";

}
else{

club.style.display="none";

}

});

}