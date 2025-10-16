(function(){
  const form = document.getElementById('leadForm');
  const feedback = document.getElementById('feedback');
  const downloadBtn = document.getElementById('downloadLeads');

  function getLeads(){
    try{return JSON.parse(localStorage.getItem('mrg_leads')||'[]')}catch(e){return[]}
  }
  function saveLead(lead){
    const leads = getLeads();
    leads.push(Object.assign({created:new Date().toISOString()},lead));
    localStorage.setItem('mrg_leads',JSON.stringify(leads));
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    const lead = {
      nome:document.getElementById('nome').value.trim(),
      email:document.getElementById('email').value.trim(),
      telefone:document.getElementById('telefone').value.trim(),
      produto:document.getElementById('produto').value,
      mensagem:document.getElementById('mensagem').value.trim()
    };
    if(!lead.nome||!lead.email){
      feedback.textContent = 'Por favor preencha nome e email.';
      return;
    }
    saveLead(lead);
    feedback.textContent = 'Obrigado! Sua solicitação foi salva. Entraremos em contato em breve.';
    form.reset();
  });

  function leadsToCSV(leads){
    if(!leads || !leads.length) return '';
    const keys = Object.keys(leads[0]);
    const lines = [keys.join(',')];
    for(const l of leads){
      lines.push(keys.map(k=>`"${(l[k]||'').toString().replace(/"/g,'""')}"`).join(','));
    }
    return lines.join('\n');
  }

  downloadBtn.addEventListener('click',function(){
    const leads = getLeads();
    if(!leads.length){
      feedback.textContent = 'Nenhum lead disponível para download.';
      return;
    }
    const csv = leadsToCSV(leads);
    const blob = new Blob([csv],{type:'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mrg_leads_${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    feedback.textContent = 'Arquivo CSV gerado.';
  });

  // Simple testimonials slider (no backend)
  const slider = document.querySelector('.slider');
  if(slider){
    const slidesEl = slider.querySelector('.slides');
    const slides = slider.querySelectorAll('.slide');
    const prev = slider.querySelector('.slider-control.prev');
    const next = slider.querySelector('.slider-control.next');
    let index = 0;
    let timer = null;

    function goTo(i){
      index = (i + slides.length) % slides.length;
      slidesEl.style.transform = `translateX(${-index * 100}%)`;
    }

    function nextSlide(){ goTo(index + 1); }
    function prevSlide(){ goTo(index - 1); }

    next.addEventListener('click',function(){
      nextSlide();
      resetTimer();
    });
    prev.addEventListener('click',function(){
      prevSlide();
      resetTimer();
    });

    function startTimer(){ timer = setInterval(nextSlide,4000); }
    function resetTimer(){ clearInterval(timer); startTimer(); }

    startTimer();
    // accessibility: allow arrow keys when slider focused
    slider.addEventListener('keydown',function(e){
      if(e.key === 'ArrowLeft') prevSlide();
      if(e.key === 'ArrowRight') nextSlide();
    });
    slider.tabIndex = 0;
  }

  // UX improvements: phone mask (simple), lead counter and clear leads
  const telefoneEl = document.getElementById('telefone');
  const leadCounter = document.createElement('div');
  leadCounter.id = 'leadCounter';
  leadCounter.style.marginLeft = '12px';
  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'secondary';
  clearBtn.textContent = 'Limpar leads';

  // attach counter and clear button near form actions
  const formActions = document.querySelector('.form-actions');
  if(formActions){
    formActions.appendChild(leadCounter);
    formActions.appendChild(clearBtn);
  }

  function updateCounter(){
    const leads = getLeads();
    leadCounter.textContent = `${leads.length} lead(s) salvo(s)`;
  }
  updateCounter();

  clearBtn.addEventListener('click',function(){
    if(!confirm('Deseja realmente apagar todos os leads salvos no navegador?')) return;
    localStorage.removeItem('mrg_leads');
    updateCounter();
    feedback.textContent = 'Leads apagados localmente.';
  });

  // simple phone mask: (XX) XXXXX-XXXX or (XX) XXXX-XXXX
  function maskPhone(value){
    const digits = value.replace(/\D/g,'');
    if(digits.length <= 2) return `(${digits}`;
    if(digits.length <= 6) return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
    if(digits.length <= 10) return `(${digits.slice(0,2)}) ${digits.slice(2,6)}-${digits.slice(6)}`;
    return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7,11)}`;
  }
  if(telefoneEl){
    telefoneEl.addEventListener('input',function(e){
      const start = telefoneEl.selectionStart;
      telefoneEl.value = maskPhone(telefoneEl.value);
      telefoneEl.setSelectionRange(start, start);
    });
  }

  // update counter when form submitted and after download/clear
  // wrap local saveLead so counter updates on submit
  const __originalSaveLead = saveLead;
  saveLead = function(lead){
    __originalSaveLead(lead);
    updateCounter();
  };

  // Smooth scroll for nav links and CTA
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const href = a.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Back to top button
  const backBtn = document.createElement('button');
  backBtn.id = 'backToTop';
  backBtn.title = 'Voltar ao topo';
  backBtn.innerHTML = '↑';
  document.body.appendChild(backBtn);
  window.addEventListener('scroll',function(){
    if(window.scrollY > 400) backBtn.classList.add('show'); else backBtn.classList.remove('show');
  });
  backBtn.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}) });

  // Product carousel (simple, client-side)
  const pc = document.querySelector('.product-carousel');
  if(pc){
    const track = pc.querySelector('.pc-track');
    const images = Array.from(track.querySelectorAll('img'));
    const prev = pc.querySelector('.pc-prev');
    const next = pc.querySelector('.pc-next');
    let pos = 0;
    function showPos(){
      const width = images[0].clientWidth + 12; // gap
      track.style.transform = `translateX(${-pos * width}px)`;
    }
    window.addEventListener('resize',showPos);
    next.addEventListener('click',function(){ pos = Math.min(pos + 1, images.length - 1); showPos(); });
    prev.addEventListener('click',function(){ pos = Math.max(pos - 1, 0); showPos(); });
  }

  // Produto 360: cenários com foreground
  const sceneWrap = document.querySelector('.scene-wrap');
  if(sceneWrap){
    const scenes = Array.from(sceneWrap.querySelectorAll('.scene'));
    const dotsWrap = document.querySelector('.scene-dots');
    const prevBtn = document.querySelector('.scene-prev');
    const nextBtn = document.querySelector('.scene-next');
    let sIndex = 0; let sTimer = null;

    function renderDots(){
      dotsWrap.innerHTML = '';
      scenes.forEach((s,i)=>{
        const b = document.createElement('button');
        if(i===sIndex) b.classList.add('active');
        b.addEventListener('click',()=>{ goToScene(i); resetSceneTimer(); });
        dotsWrap.appendChild(b);
      });
    }
    function goToScene(i){
      sIndex = (i + scenes.length) % scenes.length;
      scenes.forEach((s,idx)=> s.classList.toggle('visible', idx===sIndex));
      renderDots();
    }
    function nextScene(){ goToScene(sIndex+1); }
    function prevScene(){ goToScene(sIndex-1); }
    nextBtn.addEventListener('click',()=>{ nextScene(); resetSceneTimer(); });
    prevBtn.addEventListener('click',()=>{ prevScene(); resetSceneTimer(); });
    function startSceneTimer(){ sTimer = setInterval(nextScene,4500); }
    function resetSceneTimer(){ clearInterval(sTimer); startSceneTimer(); }
    goToScene(0); startSceneTimer();
    // keyboard support
    sceneWrap.addEventListener('keydown',e=>{ if(e.key==='ArrowLeft') prevScene(); if(e.key==='ArrowRight') nextScene(); });
    sceneWrap.tabIndex = 0;
  }
})();