const envelope = document.getElementById('envelopeBtn');
const modal = document.getElementById('modal');
const close = document.getElementById('closeBtn');

function openCard(){
  modal.classList.add('show');
  envelope.setAttribute('aria-pressed','true');
  document.body.style.overflow = 'hidden';
}
function closeCard(){
  modal.classList.remove('show');
  envelope.setAttribute('aria-pressed','false');
  document.body.style.overflow = '';
}

envelope.addEventListener('click', openCard);
envelope.addEventListener('keydown', (e)=>{
  if(e.key==='Enter' || e.key===' ') openCard();
});
close.addEventListener('click', closeCard);
modal.addEventListener('click', (e)=>{
  if(e.target===modal) closeCard();
});

document.addEventListener('keydown', (e)=>{
  if(e.key==='Escape') closeCard();
});



const music = new Audio('those eyes.mp3');
music.loop = true;

envelope.addEventListener('click', () => {
  music.play();
  openCard();
});
