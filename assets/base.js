(function(){
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  // split text into word masks
  document.querySelectorAll('[data-split]').forEach(function(el){
    var i=0;
    (function walk(node){
      Array.from(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(t){
            if(!t)return;
            if(/^\s+$/.test(t)){frag.appendChild(document.createTextNode(' '));return}
            var w=document.createElement('span');w.className='w';
            var s=document.createElement('span');s.textContent=t;s.style.setProperty('--i',i++);
            w.appendChild(s);frag.appendChild(w);
          });
          node.replaceChild(frag,n);
        }else if(n.nodeType===1&&!n.classList.contains('w')){walk(n)}
      });
    })(el);
  });
  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.hasAttribute('data-count'))count(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.rv,[data-split],[data-count],[data-draw]').forEach(function(el){io.observe(el)});
  // count up
  function count(el){
    var to=parseFloat(el.dataset.count),dec=(el.dataset.dec|0),pre=el.dataset.pre||'',suf=el.dataset.suf||'';
    if(rm){el.textContent=pre+to.toFixed(dec)+suf;return}
    var t0=performance.now(),d=1600;
    (function f(t){var p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,4);el.textContent=pre+(to*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)})(t0);
  }
  // progress
  var pr=document.getElementById('prog');
  function onScroll(){if(pr){var h=document.documentElement.scrollHeight-innerHeight;pr.style.transform='scaleX('+(h>0?scrollY/h:0)+')'}}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  // cursor
  if(matchMedia('(pointer:fine)').matches&&!rm){
    var c=document.createElement('div');c.className='cur';c.innerHTML='<b></b><i></i>';document.body.appendChild(c);
    var x=0,y=0,rx=0,ry=0;
    addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;c.querySelector('i').style.transform='translate('+x+'px,'+y+'px)'});
    (function loop(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;c.querySelector('b').style.transform='translate('+rx+'px,'+ry+'px) scale('+(c.classList.contains('hot')?1.9:1)+')';requestAnimationFrame(loop)})();
    document.addEventListener('mouseover',function(e){c.classList.toggle('hot',!!e.target.closest('a,button,[data-tilt],input,.hov'))});
  }
  // magnetic
  if(!rm)document.querySelectorAll('[data-mag]').forEach(function(el){
    el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});
    el.addEventListener('mouseleave',function(){el.style.transform=''});
  });
  // tilt + spotlight
  if(!rm)document.querySelectorAll('[data-tilt]').forEach(function(el){
    el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      el.style.transform='perspective(900px) rotateY('+((px-.5)*8)+'deg) rotateX('+((.5-py)*8)+'deg) translateY(-4px)';
      el.style.setProperty('--mx',px*100+'%');el.style.setProperty('--my',py*100+'%')});
    el.addEventListener('mouseleave',function(){el.style.transform=''});
  });
  window.TJ={count:count};
})();
