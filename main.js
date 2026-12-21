(function(){var pile=document.getElementById('pile'),cards=document.getElementById('cards'),back=document.getElementById('restack');
var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches,wait=calm?0:420;
pile.addEventListener('click',function(){pile.classList.add('fan');pile.setAttribute('aria-expanded','true');
setTimeout(function(){pile.hidden=true;cards.hidden=false;cards.classList.remove('in');void cards.offsetWidth;cards.classList.add('in');cards.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});},wait);});
back.addEventListener('click',function(){cards.hidden=true;pile.hidden=false;pile.classList.remove('fan');pile.setAttribute('aria-expanded','false');pile.focus();pile.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});});
})();
