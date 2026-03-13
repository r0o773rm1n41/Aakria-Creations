/* MOBILE MENU */

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {

menu.classList.toggle("active")

if(menu.classList.contains("active")){
menuBtn.innerHTML="✕"
}else{
menuBtn.innerHTML="☰"
}

})

/* close menu when link clicked */

document.querySelectorAll("#menu a").forEach(link=>{
link.addEventListener("click",()=>{
menu.classList.remove("active")
menuBtn.innerHTML="☰"
})
})


/* HERO SLIDER */

const images = [
"images/art1.jpg",
"images/art2.jpg",
"images/art3.jpg",
"images/art4.jpg",
"images/art5.jpg",
"images/art6.jpg",
"images/art7.jpg",
"images/art8.jpg",

]

let index = 0

const hero = document.getElementById("heroImage")
const dotsContainer = document.getElementById("dots")

images.forEach((_,i)=>{

const d=document.createElement("div")
d.classList.add("dot")

if(i===0) d.classList.add("active")

d.onclick=()=>showSlide(i)

dotsContainer.appendChild(d)

})

const dots=document.querySelectorAll(".dot")


function showSlide(i){

hero.style.opacity=0

setTimeout(()=>{

index=i
hero.src=images[index]

dots.forEach(d=>d.classList.remove("active"))
dots[index].classList.add("active")

hero.style.opacity=1
hero.classList.add("zoom")

setTimeout(()=>hero.classList.remove("zoom"),6000)

},400)

}

document.getElementById("next").onclick=()=>{

index=(index+1)%images.length
showSlide(index)

}

document.getElementById("prev").onclick=()=>{

index=(index-1+images.length)%images.length
showSlide(index)

}

setInterval(()=>{

index=(index+1)%images.length
showSlide(index)

},5000)


/* SCROLL REVEAL */

function reveal(){

const elements=document.querySelectorAll(".reveal")

elements.forEach(el=>{

const windowHeight=window.innerHeight
const elementTop=el.getBoundingClientRect().top

if(elementTop < windowHeight-100){

el.classList.add("active")

}

})

}

window.addEventListener("scroll",reveal)
reveal()