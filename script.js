
let balance=1000;
let bet=50;
let jackpot=10000;
const symbols=['🍒','🍋','💎','⭐','🔔'];

function save(){
localStorage.setItem('casinoTabs',JSON.stringify({balance,bet,jackpot,history:historyList.innerHTML}));
}
function load(){
const d=JSON.parse(localStorage.getItem('casinoTabs'));
if(!d) return;
balance=d.balance; bet=d.bet; jackpot=d.jackpot;
historyList.innerHTML=d.history;
update();
}
function update(){
balanceEl.innerText='Баланс: '+balance+' 💰';
betInput.value=bet;
jackpotValue.innerText=jackpot+' 💰';
}
function setBet(){ bet=Math.max(10,betInput.value|0); update(); save(); }

function spin(){
if(balance<bet){alert('Нет денег');return;}
balance-=bet; jackpot+=Math.floor(bet*0.1);

const res=[];
['r1','r2','r3'].forEach(id=>{
const s=symbols[Math.floor(Math.random()*symbols.length)];
document.getElementById(id).innerText=s;
res.push(s);
});

let win=res.every(v=>v===res[0]);
if(win){
balance+=bet*5;
status.innerText='🎉 WIN!';
}else status.innerText='LOSE';

const li=document.createElement('li');
li.innerText=res.join(' ')+' '+(win?'WIN':'LOSE');
historyList.prepend(li);

update(); save();
}

function openTab(id){
document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

const balanceEl=document.getElementById('balance');
const betInput=document.getElementById('betInput');
const historyList=document.getElementById('historyList');
const jackpotValue=document.getElementById('jackpotValue');
const status=document.getElementById('status');

load(); update();
