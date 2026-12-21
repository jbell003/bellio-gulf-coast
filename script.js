(function(){
  var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
  if(btn && menu){
    function setOpen(o){menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu');}
    btn.addEventListener('click',function(){setOpen(!menu.classList.contains('open'));});
    menu.addEventListener('click',function(e){if(e.target.tagName==='A')setOpen(false);});
  }
})();

(function(){
  // Preselect a package on the inquiry form when ?package= is in the URL.
  var sel=document.getElementById('interest');
  if(sel){
    var pkg=(new URLSearchParams(window.location.search).get('package')||'').toLowerCase();
    if(pkg){
      var opts=sel.querySelectorAll('option[data-package]');
      for(var i=0;i<opts.length;i++){
        if(opts[i].getAttribute('data-package')===pkg){sel.value=opts[i].value;break;}
      }
    }
  }
})();

(function(){
  // Sample demo tabs
  var tabs=[].slice.call(document.querySelectorAll('.demo-tab'));
  if(!tabs.length) return;
  function activate(t,focus){
    tabs.forEach(function(x){
      var on=x===t;
      x.setAttribute('aria-selected',on?'true':'false');
      x.tabIndex=on?0:-1;
      var p=document.getElementById(x.getAttribute('aria-controls'));
      if(p) p.hidden=!on;
    });
    if(focus) t.focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){activate(t,false);});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight') n=tabs[(i+1)%tabs.length];
      if(e.key==='ArrowLeft') n=tabs[(i-1+tabs.length)%tabs.length];
      if(e.key==='Home') n=tabs[0];
      if(e.key==='End') n=tabs[tabs.length-1];
      if(n){e.preventDefault();activate(n,true);}
    });
  });
})();
