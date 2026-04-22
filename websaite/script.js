function searchApps(){

let input =
document.getElementById("search")
.value
.toLowerCase();

let apps =
document.querySelectorAll(".app");

apps.forEach(app=>{

let text=
app.innerText.toLowerCase();

if(text.includes(input)){
app.style.display="block";
}else{
app.style.display="none";
}

});

}
