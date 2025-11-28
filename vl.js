

const taskList = document.getElementById('taskList');
const pokemon = document.getElementById('pokemon');
const affectionFill = document.getElementById('affectionFill');
const affectionPointsText = document.getElementById('affectionPoints');
const affectionNeededText = document.getElementById('affectionNeeded');
const levelText = document.getElementById('level');
const message = document.getElementById('message');
const container = document.querySelector('.pokemon-container');

let level=0, affectionPoints=0, maxLevel=5, evolved=false;
const affectionRequired=[10,12,14,16,18];


  function showTasks() {
    taskList.style.display = 'block';
  }

  function closeTasks() {
    taskList.style.display = 'none';
  }
function interact(action){
  pokemon.classList.add('interact');
  setTimeout(()=> pokemon.classList.remove('interact'),500);

  switch(action){
    case 'pat': showOverlay('🛌'); pokemon.style.transform='translateY(20px) rotate(-10deg)'; break;
    case 'cuddle': showOverlay('✋'); pokemon.style.transform='translateY(-5px) rotate(2deg)'; break;
    case 'hug': showOverlay('🍖'); pokemon.style.transform='translateY(0px)'; break;
    case 'feed': showOverlay('👐'); pokemon.style.transform='scale(1.1)'; break;
    case 'poke': showOverlay('🪶'); pokemon.style.transform='translateY(-30px)'; break;
  }
setTimeout(()=> pokemon.style.transform='translateY(0) rotate(0deg) scale(1)',500);

  // tăng điểm tương tác, thanh yêu thích giữ 100% nếu đã tiến hóa
  if(!evolved){
    affectionPoints++;
    if(affectionPoints>affectionRequired[level]) affectionPoints=affectionRequired[level];
  } else {
    affectionPoints=affectionRequired[maxLevel-1];
  }
  affectionPointsText.innerText=affectionPoints;
  affectionFill.style.width=(affectionPoints/affectionRequired[maxLevel-1]*100)+'%';
  message.innerText=`Bạn ${action} Eevee!`;

  if(!evolved && affectionPoints>=affectionRequired[level]) levelUp();
}

function showOverlay(char){
  const overlay=document.createElement('div'); overlay.className='overlay'; overlay.innerText=char;
  container.appendChild(overlay);
  setTimeout(()=> container.removeChild(overlay),1000);
}

function levelUp(){
  affectionPoints=0; level++;
  if(level<maxLevel){
    message.innerText=`Eevee đạt Level Yêu Thích ${level}!`;
    affectionNeededText.innerText=affectionRequired[level];
    affectionFill.style.width='0%';
    levelText.innerText=`Level Yêu Thích: ${level}`;
  } else evolveEevee();
}