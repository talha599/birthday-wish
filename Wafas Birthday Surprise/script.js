let current=0;
const pages=[...document.querySelectorAll('.page')], dots=[...document.querySelectorAll('.dot')];
function go(n){current=Math.max(0,Math.min(4,n));pages.forEach((p,i)=>p.classList.toggle('active',i===current));dots.forEach((d,i)=>d.classList.toggle('active',i===current));window.scrollTo({top:0,behavior:'smooth'});}
function next(){if(current<4)go(current+1);}
function blow(){document.getElementById('flame').classList.add('off');document.getElementById('cakeNote').textContent='Wish made! May it come true, Wafa. ♡';document.getElementById('blowBtn').textContent='Your wish is sent ✨';document.getElementById('blowBtn').disabled=true;}
function openLetter(){document.getElementById('letter').classList.add('show');document.getElementById('envelopeHint').textContent='A little message, just for you ♡';}
function sayYes(){document.getElementById('yesReply').classList.add('show');document.getElementById('dateYes').textContent='She said yes! ♡';document.getElementById('dateYes').disabled=true;document.getElementById('dateNo').disabled=true;}
function confirmNo(){if(window.confirm('Are you sure? Click OK to confirm that you agree to go on a date with me ♡')){sayYes();}}
const vid=document.getElementById('birthdayVideo'), fallback=document.getElementById('videoFallback');
vid.addEventListener('loadeddata',()=>fallback.style.display='none');
vid.addEventListener('error',()=>fallback.style.display='block');

function replaySurprise(){ window.location.assign(window.location.href); }
