(() => {
  "use strict";
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const familyLabels = {
    fresh:"Свежий / морской", floral:"Цветочный", amber:"Амбровый / восточный",
    woody:"Древесный", gourmand:"Гурманский / сладкий", fruity:"Фруктовый", leather:"Кожаный / шипровый"
  };
  const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const search = $("#searchInput");

  // Подсказки поиска по реальному каталогу, без дублирования списка ароматов.
  if (search && Array.isArray(window.allProducts) === false) {
    // allProducts объявлен как глобальная lexical const в script.js и доступен этому классическому скрипту.
  }
  const products = typeof allProducts !== "undefined" ? allProducts : [];
  if (search && products.length) {
    const wrap = search.closest(".search");
    const suggestions = document.createElement("div");
    suggestions.className = "eri-search-suggestions";
    suggestions.setAttribute("role","listbox");
    wrap.appendChild(suggestions);
    const closeSuggestions = () => suggestions.classList.remove("is-open");
    const showSuggestions = () => {
      const q = search.value.trim().toLocaleLowerCase("ru");
      if (!q) { closeSuggestions(); return; }
      const matches = products.filter(p => (p.brand+" "+p.name).toLocaleLowerCase("ru").includes(q)).slice(0,6);
      if (!matches.length) { closeSuggestions(); return; }
      suggestions.innerHTML = matches.map(p => '<button type="button" class="eri-search-suggestion" role="option" data-brand="'+safe(p.brand)+'" data-name="'+safe(p.name)+'"><strong>'+safe(p.name)+'</strong><small>'+safe(p.brand)+' · '+safe(p.category)+'</small></button>').join("");
      suggestions.classList.add("is-open");
    };
    search.addEventListener("input",showSuggestions);
    search.addEventListener("focus",showSuggestions);
    suggestions.addEventListener("click",e => {
      const option=e.target.closest(".eri-search-suggestion");
      if(!option)return;
      search.value=option.dataset.name;
      closeSuggestions();
      search.dispatchEvent(new Event("input",{bubbles:true}));
      $("#catalog")?.scrollIntoView({behavior:"smooth",block:"start"});
    });
    document.addEventListener("click",e => { if(!wrap.contains(e.target))closeSuggestions(); });
    search.addEventListener("keydown",e => { if(e.key==="Escape")closeSuggestions(); });
  }

  // Интерактивный подборщик: использует только существующие позиции каталога.
  const finder=$("#scentFinder");
  const finderToggle=$("#finderToggle");
  const finderCollapse=$("#finderPanelContent");
  if(finderToggle && finderCollapse) {
    finderToggle.addEventListener("click",()=>{
      const expanded=finderToggle.getAttribute("aria-expanded")==="true";
      finderToggle.setAttribute("aria-expanded",String(!expanded));
      finderToggle.setAttribute("aria-label",expanded?"Открыть опрос":"Свернуть опрос");
      const toggleLabel=finderToggle.querySelector(".finder-toggle-label");
      if(toggleLabel)toggleLabel.textContent=expanded?"Открыть опрос":"Свернуть опрос";
      finderCollapse.classList.toggle("is-open",!expanded);
      finderCollapse.inert=expanded;
    });
  }
  if(finder && products.length) {
    const answers={gender:"Все",profile:"any",intensity:"any",occasion:"any"};
    const updateProgress=()=>{
      const count=Object.entries(answers).filter(([k,v])=>v!=="any" && !(k==="gender"&&v==="Все")).length;
      $("#finderProgress").style.width=Math.max(25,count*25)+"%";
    };
    finder.addEventListener("click",e=>{
      const option=e.target.closest(".finder-option");
      if(!option)return;
      const group=option.closest("[data-question]");
      if(!group)return;
      answers[group.dataset.question]=option.dataset.value;
      $$(".finder-option",group).forEach(btn=>btn.classList.toggle("is-selected",btn===option));
      updateProgress();
    });
    const scoreProduct=p=>{
      let score=0;
      if(answers.gender==="Все" || p.category===answers.gender)score+=5; else return -100;
      const f=p.family;
      if(answers.profile==="fresh" && f==="fresh")score+=5;
      if(answers.profile==="sweet" && ["gourmand","amber","fruity"].includes(f))score+=5;
      if(answers.profile==="woody" && ["woody","leather","amber"].includes(f))score+=5;
      if(answers.profile==="floral" && ["floral","fruity"].includes(f))score+=5;
      if(answers.intensity==="light" && ["fresh","floral","fruity"].includes(f))score+=3;
      if(answers.intensity==="rich" && ["amber","gourmand","leather","woody"].includes(f))score+=3;
      if(answers.occasion==="day" && ["fresh","floral","woody"].includes(f))score+=2;
      if(answers.occasion==="evening" && ["amber","gourmand","leather","fruity"].includes(f))score+=2;
      return score;
    };
    $("#findMyScent").addEventListener("click",()=>{
      const ranked=products.map((p,i)=>({...p,_score:scoreProduct(p),_i:i}))
        .filter(p=>p._score>=0).sort((a,b)=>b._score-a._score || a._i-b._i).slice(0,3);
      $("#finderResultGrid").innerHTML=ranked.map(p=>'<article class="finder-result"><span class="result-family">'+safe(familyLabels[p.family]||"Аромат")+'</span><h4>'+safe(p.name)+'</h4><span class="result-brand">'+safe(p.brand)+' · '+safe(p.category)+'</span><p>'+safe(p.notes||"Аромат из каталога EGI.RAI.")+'</p><button type="button" data-finder-brand="'+safe(p.brand)+'" data-finder-name="'+safe(p.name)+'">Найти в каталоге</button></article>').join("");
      $("#finderResults").hidden=false;
      $("#finderResults").scrollIntoView({behavior:"smooth",block:"nearest"});
    });
    $("#finderResultGrid").addEventListener("click",e=>{
      const btn=e.target.closest("[data-finder-name]");
      if(!btn)return;
      const searchInput=$("#searchInput");
      // Сбрасываем фильтры, чтобы выбранный аромат гарантированно оказался виден.
      ["genderFilter","brandFilter","familyFilter"].forEach(id=>{
        const el=$("#"+id);
        const reset=$$(".custom-select-option",el||document).find(o=>o.dataset.value==="Все");
        if(reset)reset.click();
      });
      if(searchInput){searchInput.value=btn.dataset.finderName;searchInput.dispatchEvent(new Event("input",{bubbles:true}));}
      $("#catalog")?.scrollIntoView({behavior:"smooth",block:"start"});
    });
    $("#finderReset").addEventListener("click",()=>{
      Object.assign(answers,{gender:"Все",profile:"any",intensity:"any",occasion:"any"});
      $$(".finder-option",finder).forEach(b=>b.classList.toggle("is-selected",b.dataset.value===({gender:"Все",profile:"any",intensity:"any",occasion:"any"}[b.closest("[data-question]")?.dataset.question])));
      $("#finderResults").hidden=true;updateProgress();
      finder.scrollIntoView({behavior:"smooth",block:"start"});
    });
  }

  // Корзина с количеством: группируем одинаковые позиции, цена остаётся по действующей формуле сайта.
  if(typeof cart!=="undefined" && $("#cartItemsList")) {
    const list=$("#cartItemsList");
    const empty=$("#cartEmptyMsg");
    const form=$("#cartFormWrapper");
    const totalBox=$("#cartTotal");
    const totalSum=$("#cartTotalSum");
    const count=$("#cartCount");
    window.updateCartUI=function(){
      if(count)count.textContent=cart.length;
      if(!cart.length){
        if(empty)empty.style.display="block";
        if(form)form.style.display="none";
        list.innerHTML="";
        if(totalBox)totalBox.style.display="none";
        return;
      }
      if(empty)empty.style.display="none";
      if(form)form.style.display="block";
      if(typeof syncOrderButtonState==="function")syncOrderButtonState();
      const groups=new Map();
      cart.forEach(item=>{
        const key=[item.brand,item.name,item.volume].join("||");
        if(!groups.has(key))groups.set(key,{...item,qty:0});
        groups.get(key).qty++;
      });
      list.innerHTML=[...groups.values()].map(item=>{
        const price=Number.parseInt(item.volume,10)*100;
        return '<div class="cart-item"><div class="cart-item-info"><h5>'+safe(item.name)+'</h5><span>'+safe(item.brand)+' · '+safe(item.volume)+' мл — '+(price*item.qty).toLocaleString("ru-RU")+' ₽</span><div class="eri-cart-controls"><button type="button" class="eri-cart-qty" data-action="minus" data-brand="'+safe(item.brand)+'" data-name="'+safe(item.name)+'" data-volume="'+safe(item.volume)+'" aria-label="Уменьшить количество">−</button><span>'+item.qty+'</span><button type="button" class="eri-cart-qty" data-action="plus" data-brand="'+safe(item.brand)+'" data-name="'+safe(item.name)+'" data-volume="'+safe(item.volume)+'" aria-label="Увеличить количество">+</button></div></div><button class="cart-item-remove" type="button" data-action="remove" data-brand="'+safe(item.brand)+'" data-name="'+safe(item.name)+'" data-volume="'+safe(item.volume)+'" title="Удалить">✕</button></div>';
      }).join("");
      const total=cart.reduce((sum,item)=>sum+Number.parseInt(item.volume,10)*100,0);
      if(totalBox&&totalSum){totalSum.textContent=total.toLocaleString("ru-RU")+" ₽";totalBox.style.display="flex";}
    };
    list.addEventListener("click",e=>{
      const btn=e.target.closest("[data-action]");
      if(!btn)return;
      const match=item=>item.brand===btn.dataset.brand&&item.name===btn.dataset.name&&String(item.volume)===String(btn.dataset.volume);
      if(btn.dataset.action==="plus")cart.push({brand:btn.dataset.brand,name:btn.dataset.name,volume:btn.dataset.volume});
      if(btn.dataset.action==="minus"){
        const index=cart.findLastIndex ? cart.findLastIndex(match) : (()=>{for(let i=cart.length-1;i>=0;i--)if(match(cart[i]))return i;return -1;})();
        if(index>=0)cart.splice(index,1);
      }
      if(btn.dataset.action==="remove")cart=cart.filter(item=>!match(item));
      localStorage.setItem("egi_cart",JSON.stringify(cart));
      updateCartUI();
    });
    updateCartUI();
  }

  // Демонстрационный 3D-режим большого флакона на главной странице.
  const heroArt=$(".hero-art");
  const hero3dToggle=$("#hero3dToggle");
  const desktopHero=window.matchMedia("(min-width: 721px)");
  if(heroArt && hero3dToggle) {
    const setHero3d=enabled=>{
      const active=Boolean(enabled && desktopHero.matches);
      heroArt.classList.toggle("is-3d",active);
      hero3dToggle.setAttribute("aria-pressed",String(active));
      hero3dToggle.textContent=active?"Вернуть обычный вид":"Попробовать 3D";
    };
    hero3dToggle.addEventListener("click",()=>setHero3d(!heroArt.classList.contains("is-3d")));
    const syncHero3dAvailability=()=>{ if(!desktopHero.matches)setHero3d(false); };
    if(desktopHero.addEventListener)desktopHero.addEventListener("change",syncHero3dAvailability);
    else desktopHero.addListener(syncHero3dAvailability);
  }

  // Небольшие улучшения доступности карточек и интерактивных элементов.
  $$(".product-card button").forEach(button=>button.setAttribute("aria-label",button.getAttribute("title")||button.textContent.trim()||"Действие с ароматом"));
})();
