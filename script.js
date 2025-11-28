const lvlT = document.getElementById('level');
const yeuthichPo = document.getElementById('yeuthichP')
const yeuthichCa = document.getElementById('yeuthichC')

let level=0, yeuthichP=0, maxlvl=5, tienhoa=false;
let yeuthichC=[5,6,7,8,9];
lvlT.innerHTML = (`${level}`);
yeuthichPo.innerHTML = (`${yeuthichP}`)
yeuthichPo.innerHTML = (`${yeuthichP}/${yeuthichC[level]}`);
function interact(hd){
  if (!tienhoa){
   yeuthichP++;
    if (yeuthichP==yeuthichC[level]) lencap();
    if (level==maxlvl) tienhoa=true;
      yeuthichPo.innerHTML = (`${yeuthichP}/${yeuthichC[level]}`);
    if (tienhoa==true) {
      yeuthichPo.innerHTML = (`${yeuthichC[4]}/${yeuthichC[4]}`);
    }
}
}
function lencap() {
  yeuthichP=0;
  level++;
  lvlT.innerHTML = (`${level}`);
}
