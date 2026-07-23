/*==================================================
            GEORGIA PREMIUM WEBSITE
            Parte 1
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

/*=========================================
            LOADER
=========================================*/

const loader=document.createElement("div");

loader.id="loader";

loader.innerHTML=`

<div class="loader-logo">

GEORGIA

</div>

`;

document.body.appendChild(loader);

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.classList.add("hide");

setTimeout(()=>{

loader.remove();

},800);

},1000);

});

/*=========================================
            MENU
=========================================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.classList.add("header-scroll");

}else{

header.classList.remove("header-scroll");

}

});

/*=========================================
        MENU ATIVO
=========================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=window.scrollY;

const offset=section.offsetTop-200;

const height=section.offsetHeight;

if(top>=offset && top<offset+height){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});

/*=========================================
        SCROLL SUAVE
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const destino=document.querySelector(this.getAttribute("href"));

if(destino){

window.scrollTo({

top:destino.offsetTop-80,

behavior:"smooth"

});

}

});

});

/*=========================================
        APARECER AO ROLAR
=========================================*/

const reveal=document.querySelectorAll(

".hero,.card3d,.produto-card,.titulo,.sobre,.depoimento-card,.contato"

);

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{

threshold:.15

});

reveal.forEach(el=>observer.observe(el));

/*=========================================
        PARALLAX HERO
=========================================*/

const video=document.querySelector(".hero video");

window.addEventListener("scroll",()=>{

const value=window.scrollY;

if(video){

video.style.transform=

`translateY(${value*.25}px) scale(1.08)`;

}

});

/*=========================================
        TITULO CINEMA
=========================================*/

const titulo=document.querySelector(".hero h1");

if(titulo){

titulo.style.opacity="0";

titulo.style.transform="translateY(50px)";

setTimeout(()=>{

titulo.style.transition="1.4s";

titulo.style.opacity="1";

titulo.style.transform="translateY(0)";

},800);

}

/*=========================================
        SUBTITULO
=========================================*/

const texto=document.querySelector(".hero p");

if(texto){

texto.style.opacity="0";

texto.style.transform="translateY(40px)";

setTimeout(()=>{

texto.style.transition="1.6s";

texto.style.opacity="1";

texto.style.transform="translateY(0)";

},1200);

}

});
/*======================================================
                CONTAGEM REGRESSIVA evento1
======================================================*/

// Altere para a data do seu evento
const dataEvento = new Date("September 20, 2026 08:00:00").getTime();

function atualizarContador(){

    const agora = new Date().getTime();

    const distancia = dataEvento - agora;

    if(distancia <= 0){

        document.getElementById("dias").innerHTML = "00";
        document.getElementById("horas").innerHTML = "00";
        document.getElementById("minutos").innerHTML = "00";
        document.getElementById("segundos").innerHTML = "00";

        return;

    }

    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));

    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));

    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    document.getElementById("dias").innerHTML = String(dias).padStart(2,"0");
    document.getElementById("horas").innerHTML = String(horas).padStart(2,"0");
    document.getElementById("minutos").innerHTML = String(minutos).padStart(2,"0");
    document.getElementById("segundos").innerHTML = String(segundos).padStart(2,"0");

}

setInterval(atualizarContador,1000);

atualizarContador();

/*======================================================
                FAQ
======================================================*/

const perguntas = document.querySelectorAll(".faq-question");

perguntas.forEach(botao=>{

    botao.addEventListener("click",()=>{

        const item = botao.parentElement;

        document.querySelectorAll(".faq-item").forEach(faq=>{

            if(faq !== item){

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

/*======================================================
                ANIMAÇÃO AO ROLAR
======================================================*/

const elementos = document.querySelectorAll(

".card,.timeline-item,.item,.speaker,.galeria img,.depoimento,.faq-item"

);

const aparecer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.15});

elementos.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(70px)";

el.style.transition=".8s";

aparecer.observe(el);

});

/*======================================================
                PARALLAX HERO
======================================================*/

const hero = document.querySelector(".hero");

window.addEventListener("mousemove",(e)=>{

const x = (window.innerWidth/2 - e.pageX)/45;

const y = (window.innerHeight/2 - e.pageY)/45;

hero.style.backgroundPosition=`${x}px ${y}px`;

});

/*======================================================
                BRILHO BOTÃO
======================================================*/

const botao = document.querySelector(".btn-comprar");

setInterval(()=>{

botao.classList.toggle("pulse");

},1200);

/*======================================================
                PREÇO PULSANDO
======================================================*/

const preco = document.querySelector(".valor span");

setInterval(()=>{

preco.style.transform="scale(1.15)";

setTimeout(()=>{

preco.style.transform="scale(1)";

},250);

},1600);

/*======================================================
                SCROLL SUAVE
======================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const destino=document.querySelector(this.getAttribute("href"));

if(destino){

destino.scrollIntoView({

behavior:"smooth"

});

}

});

});

/*======================================================
                BOTÃO VOLTAR AO TOPO
======================================================*/

const voltar = document.createElement("div");

voltar.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

voltar.style.position="fixed";
voltar.style.bottom="30px";
voltar.style.right="30px";
voltar.style.width="60px";
voltar.style.height="60px";
voltar.style.borderRadius="50%";
voltar.style.display="flex";
voltar.style.alignItems="center";
voltar.style.justifyContent="center";
voltar.style.background="#FFD700";
voltar.style.color="#111";
voltar.style.cursor="pointer";
voltar.style.fontSize="22px";
voltar.style.boxShadow="0 0 25px rgba(255,215,0,.5)";
voltar.style.transition=".4s";
voltar.style.opacity="0";
voltar.style.zIndex="999";

document.body.appendChild(voltar);

window.addEventListener("scroll",()=>{

if(window.scrollY>600){

voltar.style.opacity="1";

}else{

voltar.style.opacity="0";

}

});

voltar.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/*======================================================
                TILT DOS CARDS
======================================================*/

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateX=((y-rect.height/2)/18);

const rotateY=((rect.width/2-x)/18);

card.style.transform=

`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(900px) rotateX(0) rotateY(0)";

});

});

/*======================================================
                LOADER
======================================================*/

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

/*======================================================
                CONSOLE
======================================================*/

console.log("Georgia Experience Premium");
console.log("Sistema iniciado com sucesso.");
