(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  function reveal(){
    var els=$$(".r");
    if(reduce||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)} });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    els.forEach(function(e){io.observe(e)});
  }

  function header(){
    var h=$(".hd");
    if(!h) return;
    var on=function(){h.classList.toggle("scrolled",window.scrollY>20)};
    on(); addEventListener("scroll",on,{passive:true});
  }

  function menu(){
    var b=$(".bg"), m=$(".mnav");
    if(!b||!m) return;
    b.addEventListener("click",function(){
      var open=m.classList.toggle("on");
      b.setAttribute("aria-expanded",open?"true":"false");
      document.body.style.overflow=open?"hidden":"";
    });
    $$("a",m).forEach(function(a){a.addEventListener("click",function(){m.classList.remove("on");document.body.style.overflow=""})});
  }

  function forms(){
    $$("form[data-wa]").forEach(function(f){
      f.addEventListener("submit",function(e){
        e.preventDefault();
        var num=f.getAttribute("data-wa");
        var val=function(n){var el=f.querySelector("[name="+n+"]");return el?String(el.value||"").trim():""};
        var lines=["Заявка с сайта — Растманки, антикор"];
        if(val("name")) lines.push("Имя: "+val("name"));
        if(val("phone")) lines.push("Телефон: "+val("phone"));
        if(val("service")) lines.push("Услуга: "+val("service"));
        if(val("car")) lines.push("Авто: "+val("car"));
        if(val("msg")) lines.push("Комментарий: "+val("msg"));
        var url="https://wa.me/"+num+"?text="+encodeURIComponent(lines.join("\n"));
        window.open(url,"_blank","noopener");
        var ok=$(".form__ok",f); if(ok) ok.classList.add("on");
      });
    });
  }


  function zones(){
    var btns=$$(".zone-btn"), t=$("#zTitle"), d=$("#zText"), l=$("#zList");
    if(!btns.length||!t) return;
    var data={
      bottom:{t:"Днище",x:"Пескоструйная и механическая зачистка, обезжиривание, нанесение защитного состава по всей площади днища.",l:["Обработка сварных швов","Защита лонжеронов","Антигравий на уязвимых участках"]},
      arches:{t:"Колёсные арки",x:"Снимаем подкрылки, чистим и обрабатываем арки — место, где коррозия начинается раньше всего.",l:["Зачистка кромок","Шумо- и антигравийная защита","Обработка креплений"]},
      sills:{t:"Пороги",x:"Пороги получают удары от камней и реагентов. Обрабатываем снаружи и изнутри, включая скрытые полости.",l:["Наружная обработка","Внутренние полости","Защита дренажа"]},
      hidden:{t:"Скрытые полости",x:"Двери, стойки, лонжероны и капот изнутри — туда не достанет ни мойка, ни взгляд. Работаем через технологические отверстия.",l:["Двери и стойки","Лонжероны","Капот и крылья"]},
      suspension:{t:"Подвеска и консервация",x:"Консервация подвески: рычаги, пружины, крепёж и балка. Отдельная услуга из прайса — от 980 р.",l:["Разборка и очистка","Нанесение консерванта","Сборка и проверка"]}
    };
    var set=function(k){
      var o=data[k]; if(!o) return;
      t.textContent=o.t; d.textContent=o.x;
      l.innerHTML=o.l.map(function(i){return "<li>"+i+"</li>"}).join("");
      btns.forEach(function(b){b.classList.toggle("on", b.getAttribute("data-z")===k)});
    };
    btns.forEach(function(b){b.addEventListener("click",function(){set(b.getAttribute("data-z"))})});
    set("bottom");
  }

  function anchors(){
    $$('a[href^="#"]').forEach(function(a){
      a.addEventListener("click",function(e){
        var id=a.getAttribute("href");
        if(id.length<2) return;
        var t=document.getElementById(id.slice(1));
        if(!t) return;
        e.preventDefault();
        t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
      });
    });
  }

  function nav(){
    var here=location.pathname.split("/").pop()||"index.html";
    $$(".nav a").forEach(function(a){
      var href=a.getAttribute("href");
      if(href===here) a.classList.add("on");
    });
  }

  document.addEventListener("DOMContentLoaded",function(){
    reveal();header();menu();forms();anchors();nav();zones();
  });
})();
