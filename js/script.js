window.onload = () => {

setTimeout(() => {

document.getElementById("loader").style.display = "none";

document.getElementById("mainContent").style.opacity = "1";

},2500);

};

/* NAVBAR */

window.addEventListener("scroll",()=>{

document.getElementById("navbar")
.classList.toggle("scroll-nav",window.scrollY > 50);

});

/* PRODUCTOS ANIMADOS */

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".card").forEach(card => {

observer.observe(card);

});

/* CARRITO */

let total = 0;

function addToCart(producto){

const lista = document.getElementById("cartItems");

const item = document.createElement("li");

item.textContent = producto;

lista.appendChild(item);

total++;

document.getElementById("contador").textContent = total;

}

function toggleCart(){

document.getElementById("cart")
.classList.toggle("active");

}