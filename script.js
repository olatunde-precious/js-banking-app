document.getElementById("learn").addEventListener("click", function(){
    alert("learn more about our services!");
});







var sidemenu = document.getElementById("sidemenu");
function openmenu(){
    sidemenu.style.right = "0"
}
function closemenu(){
    sidemenu.style.right = "-200px"
}
 <i class="fas fa-times" onclick="closemenu"></i> 
<i class="fas fa-bars" onclick="openmenu"></i>
