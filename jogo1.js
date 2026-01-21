const mario = document.querySelector(".mario"); 
const pipe = document.querySelector(".pipe"); 

const jump = () => { 
  mario.classList.add("jump");

  setTimeout(() => { 
    mario.classList.remove("jump");
  }, 500);
};

const loop = setInterval(() => { 
  const marioposicao = Number(window.getComputedStyle(mario).bottom.replace('px', ''))
  const posicaotubo = pipe.offsetLeft; 
  const posicaomario = +window
    .getComputedStyle(mario)
    .bottom.replace("px", "");

  if (posicaotubo <= 120 && posicaotubo > 0 && posicaomario < 80 && marioposicao < 70) {

    pipe.style.animation = "none"; 
    pipe.style.left = `${posicaotubo}px`; 

    clearInterval(loop);

   mario.src = './imagem/game-over.png'
   mario.style.width = '75px'
   mario.style.marginLeft = "50px"
  }

}, 10);

document.addEventListener("keydown", jump);
