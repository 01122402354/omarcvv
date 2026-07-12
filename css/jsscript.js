/*=========================
    Loader
=========================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    },500);

});


/*=========================
    Dark Mode
=========================*/

const darkBtn = document.getElementById("darkMode");

darkBtn.onclick = () =>{

    document.body.classList.toggle("light");

}


/*=========================
    Scroll Top
=========================*/

const scrollBtn = document.querySelector(".scrollTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        scrollBtn.style.display="block";

    }else{

        scrollBtn.style.display="none";

    }

})

scrollBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    })

}


/*=========================
    Typing Effect
=========================*/

const typing = document.querySelector(".typing");

const words = [

"Front-End Developer",

"HTML Developer",

"CSS Expert",

"JavaScript Developer"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function type(){

    const current = words[wordIndex];

    if(!deleting){

        typing.textContent = current.substring(0,charIndex++);

        if(charIndex > current.length){

            deleting=true;

            setTimeout(type,1500);

            return;

        }

    }else{

        typing.textContent=current.substring(0,charIndex--);

        if(charIndex==0){

            deleting=false;

            wordIndex++;

            if(wordIndex>=words.length){

                wordIndex=0;

            }

        }

    }

    setTimeout(type,deleting?40:100);

}

type();



/*=========================
Theme Color
=========================*/

const colors=document.querySelectorAll(".color");

colors.forEach(color=>{

color.onclick=()=>{

document.documentElement.style.setProperty("--main",color.dataset.color);

}

})
const hiddenElements=document.querySelectorAll("section");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

})

})

hiddenElements.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

})
const downloadBtn = document.querySelector(".btn");

downloadBtn.onclick = () => {

    window.print();

};