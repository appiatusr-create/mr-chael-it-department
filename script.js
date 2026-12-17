const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));}
const indicators=[...document.querySelectorAll('.indicator')];let activeIntro=0;function setIntro(i){if(!indicators.length)return;activeIntro=(i+indicators.length)%indicators.length;indicators.forEach((d,n)=>d.classList.toggle('active',n===activeIntro));const count=document.querySelector('.current-count');if(count)count.textContent=String(activeIntro+1).padStart(2,'0');const panel=document.querySelector('.hero-copy-panel');if(panel){const variants=[['WELCOME TO MR CHAEL I.T DEPARTMENT','Technology that<br><em>moves you forward.</em>','A trusted digital partner for people, businesses and organisations ready to move forward.'],['OUR PURPOSE','Ideas deserve<br><em>the right direction.</em>','We listen, understand your goals and help you take practical steps towards meaningful progress.'],['LET US MOVE FORWARD','Your next chapter<br><em>starts with a conversation.</em>','Discover our company, learn what guides us and connect with a team that values your ambitions.']];panel.querySelector('.eyebrow').innerHTML='<span></span> '+variants[activeIntro][0];panel.querySelector('h1').innerHTML=variants[activeIntro][1];panel.querySelector('.hero-lead').textContent=variants[activeIntro][2];}}
document.querySelector('.hero-arrow.prev')?.addEventListener('click',()=>setIntro(activeIntro-1));document.querySelector('.hero-arrow.next')?.addEventListener('click',()=>setIntro(activeIntro+1));indicators.forEach((d,i)=>d.addEventListener('click',()=>setIntro(i)));document.querySelectorAll('.year').forEach(el=>el.textContent=new Date().getFullYear());
const sideLinks=[...document.querySelectorAll('.about-sidebar a')];if(sideLinks.length){sideLinks.forEach(link=>link.addEventListener('click',()=>{sideLinks.forEach(x=>x.classList.remove('selected'));link.classList.add('selected')}));}

// Our Work carousel and client-logo marquee controls
document.addEventListener('DOMContentLoaded',()=>{
  const viewport=document.querySelector('.work-carousel-viewport');
  const track=document.querySelector('.work-carousel-track');
  const cards=track?[...track.children]:[];
  let active=0;
  const fill=document.querySelector('.work-progress-fill');
  function visibleCount(){return window.innerWidth<=600?1:(window.innerWidth<=900?2:3)}
  function update(){
    if(!track||!cards.length)return;
    const count=visibleCount(), max=Math.max(0,cards.length-count);
    active=Math.max(0,Math.min(active,max));
    const card=cards[0], gap=parseFloat(getComputedStyle(track).gap)||18;
    const step=card.getBoundingClientRect().width+gap;
    track.style.transform=`translateX(${-active*step}px)`;
    if(fill)fill.style.width=((active+count)/cards.length*100)+'%';
  }
  document.querySelector('.work-next')?.addEventListener('click',()=>{active++;if(active>Math.max(0,cards.length-visibleCount()))active=0;update()});
  document.querySelector('.work-prev')?.addEventListener('click',()=>{active--;if(active<0)active=Math.max(0,cards.length-visibleCount());update()});
  window.addEventListener('resize',update);update();
  const marquee=document.querySelector('.client-marquee-track');
  document.querySelector('.marquee-left')?.addEventListener('click',()=>{if(marquee)marquee.style.animationDirection='reverse'});
  document.querySelector('.marquee-right')?.addEventListener('click',()=>{if(marquee)marquee.style.animationDirection='normal'});
});

// Homepage service orbit: start automatically, run fast for 7 seconds, then continue slowly.
// The centre logo is decorative and never needs to be clicked.
(() => {
  const rotor = document.getElementById('serviceOrbitRotor');
  if (!rotor) return;
  const orbit = document.getElementById('serviceOrbit');
  if (orbit) orbit.classList.add('orbit-ready');
  rotor.classList.add('orbit-fast-start');
  window.setTimeout(() => {
    rotor.classList.remove('orbit-fast-start');
    rotor.classList.add('orbit-slow-loop');
  }, 7000);
})();

// Contact forms: send enquiry and consultation requests privately to the configured inbox.
document.querySelectorAll('form[data-email-form]').forEach((form) => {
  form.action = 'https://formsubmit.co/ajax/appiatusr@gmail.com';
  form.method = 'POST';
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    const original = button ? button.innerHTML : '';
    if (button) { button.disabled = true; button.textContent = 'Sending your request…'; }
    if (status) { status.textContent = 'Please wait while we submit your request securely.'; status.style.color = '#55718f'; }
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      const result = await response.json();
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'The form service did not accept the submission.');
      }
      if (status) {
        status.textContent = 'Thank you. Your request has been submitted. Our team will contact you soon.';
        status.style.color = '#13834e';
      }
      form.reset();
    } catch (error) {
      if (status) {
        status.textContent = 'We could not submit the form just now. Please try again or contact us on WhatsApp.';
        status.style.color = '#b54735';
      }
    } finally {
      if (button) { button.disabled = false; button.innerHTML = original; }
    }
  });
});

// Prevent customers from selecting a consultation date in the past.
document.querySelectorAll('input[type="date"]').forEach((dateInput) => {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  dateInput.min = localDate;
});





// Site-wide accessibility preferences: 50 font choices, 12–50 px sizing,
// 15 text colours, hide images, link highlighting and four text alignments.
(() => {
  const launcher = document.getElementById('a11yLauncher');
  const panel = document.getElementById('a11yPanel');
  if (!launcher || !panel) return;

  const fontSelect = document.getElementById('a11yFont');
  const sizeSelect = document.getElementById('a11yFontSize');
  const sizeValue = document.getElementById('a11ySizeValue');
  const colourButtons = [...panel.querySelectorAll('.a11y-colour')];
  const alignButtons = [...panel.querySelectorAll('.a11y-align')];
  const hideImages = document.getElementById('a11yHideImages');
  const highlightLinks = document.getElementById('a11yHighlightLinks');
  const storageKey = 'mrchael-accessibility-preferences-v2';
  const defaults = { font: 'Arial, Helvetica, sans-serif', size: 16, colour: null,
    align: 'left', hideImages: false, highlightLinks: false };
  let prefs = { ...defaults };

  for (let n = 12; n <= 50; n++) {
    const option = document.createElement('option');
    option.value = String(n);
    option.textContent = `${n} px`;
    sizeSelect.appendChild(option);
  }

  const textSelector = 'h1,h2,h3,h4,h5,h6,p,a,li,label,button,input,select,textarea,small,strong,b,em,span,blockquote,figcaption,td,th,dt,dd,summary,legend';
  const baseSizes = new WeakMap();
  const baseFonts = new WeakMap();
  function rememberOriginals() {
    document.querySelectorAll(textSelector).forEach(el => {
      if (!baseSizes.has(el)) baseSizes.set(el, parseFloat(getComputedStyle(el).fontSize) || 16);
      if (!baseFonts.has(el)) baseFonts.set(el, getComputedStyle(el).fontFamily);
    });
  }
  rememberOriginals();

  function applyFont(font) {
    document.documentElement.style.setProperty('--a11y-font-family', font);
    document.querySelectorAll('body *').forEach(el => {
      if (!el.closest('.a11y-panel') && !el.closest('.a11y-launcher')) {
        el.style.setProperty('font-family', font, 'important');
      }
    });
  }
  function applyFontSize(px) {
    rememberOriginals();
    document.querySelectorAll(textSelector).forEach(el => {
      if (el.closest('.a11y-panel') || el.closest('.a11y-launcher')) return;
      const original = baseSizes.get(el) || 16;
      el.style.setProperty('font-size', `${(original * Number(px) / 16).toFixed(2)}px`, 'important');
    });
    sizeValue.textContent = `${px} px`;
  }
  function applyColour(colour) {
    document.querySelectorAll('[data-a11y-colour-text="true"]').forEach(el => {
      el.style.removeProperty('color');
      el.removeAttribute('data-a11y-colour-text');
    });
    if (colour) {
      const selector = 'body h1,body h2,body h3,body h4,body h5,body h6,body p,body a,body li,body label,body button,body input,body select,body textarea,body small,body strong,body b,body em,body span,body blockquote,body figcaption,body td,body th,body dt,body dd,body summary,body legend';
      document.querySelectorAll(selector).forEach(el => {
        if (!el.closest('.a11y-panel') && !el.closest('.a11y-launcher')) {
          el.style.setProperty('color', colour, 'important');
          el.setAttribute('data-a11y-colour-text', 'true');
        }
      });
    }
    colourButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.colour === colour)));
  }
  function applyAlignment(align) {
    document.body.classList.remove('a11y-align-left','a11y-align-center','a11y-align-right','a11y-align-justify');
    document.body.classList.add(`a11y-align-${align}`);
    document.querySelectorAll('body h1,body h2,body h3,body h4,body h5,body h6,body p,body li,body blockquote,body figcaption,body td,body th,body dd').forEach(el => {
      if (!el.closest('.a11y-panel')) el.style.setProperty('text-align', align, 'important');
    });
    alignButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.align === align)));
  }
  function applyAll() {
    applyFont(prefs.font);
    applyFontSize(prefs.size);
    applyColour(prefs.colour);
    applyAlignment(prefs.align);
    document.body.classList.toggle('a11y-hide-images', prefs.hideImages);
    document.body.classList.toggle('a11y-highlight-links', prefs.highlightLinks);
    fontSelect.value = prefs.font;
    sizeSelect.value = String(prefs.size);
    hideImages.checked = prefs.hideImages;
    highlightLinks.checked = prefs.highlightLinks;
  }
  function save() { try { localStorage.setItem(storageKey, JSON.stringify(prefs)); } catch (_) {} }
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (stored && typeof stored === 'object') {
      if (typeof stored.font === 'string' && [...fontSelect.options].some(o => o.value === stored.font)) prefs.font = stored.font;
      if (Number.isInteger(stored.size) && stored.size >= 12 && stored.size <= 50) prefs.size = stored.size;
      if (typeof stored.colour === 'string' || stored.colour === null) prefs.colour = stored.colour;
      if (['left','center','right','justify'].includes(stored.align)) prefs.align = stored.align;
      prefs.hideImages = Boolean(stored.hideImages);
      prefs.highlightLinks = Boolean(stored.highlightLinks);
    }
  } catch (_) {}
  applyAll();

  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    launcher.setAttribute('aria-expanded', String(open));
    if (open) fontSelect.focus(); else launcher.focus();
  }
  launcher.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
  document.getElementById('a11yClose').addEventListener('click', () => setOpen(false));
  document.getElementById('a11yDone').addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
  });
  fontSelect.addEventListener('change', () => { prefs.font = fontSelect.value; applyFont(prefs.font); save(); });
  sizeSelect.addEventListener('change', () => { prefs.size = Number(sizeSelect.value); applyFontSize(prefs.size); save(); });
  colourButtons.forEach(btn => btn.addEventListener('click', () => { prefs.colour = btn.dataset.colour; applyColour(prefs.colour); save(); }));
  alignButtons.forEach(btn => btn.addEventListener('click', () => { prefs.align = btn.dataset.align; applyAlignment(prefs.align); save(); }));
  hideImages.addEventListener('change', () => { prefs.hideImages = hideImages.checked; document.body.classList.toggle('a11y-hide-images', prefs.hideImages); save(); });
  highlightLinks.addEventListener('change', () => { prefs.highlightLinks = highlightLinks.checked; document.body.classList.toggle('a11y-highlight-links', prefs.highlightLinks); save(); });

  document.getElementById('a11yReset').addEventListener('click', () => {
    prefs = { ...defaults };
    try { localStorage.removeItem(storageKey); } catch (_) {}
    document.querySelectorAll('body *').forEach(el => {
      if (!el.closest('.a11y-panel') && !el.closest('.a11y-launcher')) {
        el.style.removeProperty('font-family');
        el.style.removeProperty('font-size');
        el.style.removeProperty('color');
        el.style.removeProperty('text-align');
        el.removeAttribute('data-a11y-colour-text');
      }
    });
    document.body.classList.remove('a11y-hide-images','a11y-highlight-links',
      'a11y-align-left','a11y-align-center','a11y-align-right','a11y-align-justify');
    document.documentElement.style.removeProperty('--a11y-font-family');
    document.documentElement.style.removeProperty('--a11y-text-colour');
    applyAll();
  });
})();


/* Mr Chael Assistant: local, company-scoped FAQ assistant (no external AI API). */
(() => {
  const launcher=document.getElementById('mcAssistantLauncher');
  const panel=document.getElementById('mcAssistantPanel');
  if(!launcher||!panel)return;
  const chat=document.getElementById('mcAssistantChat');
  const form=document.getElementById('mcAssistantForm');
  const input=document.getElementById('mcAssistantInput');
  const thinking=document.getElementById('mcAssistantThinking');
  const close=document.getElementById('mcAssistantClose');
  const voice=document.getElementById('mcVoiceInput');
  const pages={
    home:'index.html',services:'services.html',about:'about.html',
    projects:'projects.html',ceo:'ceo.html',contact:'contact.html'
  };
  const services=[
    {name:'Digital & IT Services for Modern Work',keys:['digital','it service','computer','software','website','web development','app development','data bundle','laptop','computer repair','technical support','troubleshoot','digital marketing','training','computer services','it support','software support','website design','web design','web hosting','domain','email setup','data recovery','printer repair','printer installation'],detail:'Digital and IT support for modern work, including website and software-related support, computer and laptop assistance, IT training, digital skills, digital marketing, and related technology services.'},
    {name:'Network Engineering Services',keys:['network','wifi','wi-fi','internet installation','router','lan','wan','cabling','server','network security','network monitoring','internet','network installation','network setup','wireless network','cctv network'],detail:'Network planning, installation, configuration, troubleshooting and performance monitoring.'},
    {name:'Education Services',keys:['education','school','admission','university','study abroad','scholarship','student','exam registration','examination','study and live','international study','application form','school application','university application','admission application','foreign university','study visa','student visa','fees payment','results checking'],detail:'Study and live abroad assistance, local university admission forms, school and programme selection counselling, scholarship applications, international student admission assistance, academic documentation, online examination and registration assistance.'},
    {name:'Administrative & Business Support Services',keys:['administrative','administration','business support','cv','resume','cover letter','application letter','business proposal','business registration','typing','data entry','document','secretariat','spreadsheet','database','company profile','official letter','typing services','document editing','document formatting','office work','powerpoint','excel','word document'],detail:'Employment application preparation, business proposal development, secretariat services, business registration documentation assistance, CV and resume development, application and cover letters, official letters and reports, typing and formatting, data entry, records management, presentation development, company profiles, online form processing, PDF management, spreadsheets and databases.'},
    {name:'Graphic Design, Multimedia & Printing Services',keys:['graphic','design','printing','print','banner','poster','logo','invitation','video editing','video production','audio production','music production','embroidery','t-shirt','dtf','book printing','large format','digital painting','multimedia','photo editing','photo retouching','passport photo','wedding invitation','funeral poster','programme design','flyer design','business card','sticker printing'],detail:'Professional graphic design, video and audio production/editing, printing, embroidery and T-shirt printing, DTF printing, book printing and binding, large-format printing, banners, posters, logos, corporate identity, invitation cards and digital illustration.'},
    {name:'Visa & Legal Documentation Assistance',keys:['visa','immigration','travel insurance','visa appointment','visa application','legal documentation','embassy','travel document','visa documents','visa help','visa guidance','embassy appointment','travel document assistance'],detail:'Visa application guidance, visa documentation support, appointment guidance and related travel documentation assistance. We do not guarantee visa approval or provide false documents.'},
    {name:'Cybersecurity Services',keys:['cyber','security','hacking','ethical hacking','virus','malware','phishing','account security','data protection','privacy','password','security audit','security assessment','website security','network audit','device security'],detail:'Cybersecurity guidance and support to help protect devices, accounts, networks and information. Security testing or access work is only undertaken with proper authorisation.'}
  ];
  const companyInfo='Mr Chael I.T Department is a Ghana-based technology and professional support company based in Afrancho, Kumasi. It supports individuals, businesses and organisations through technology, education, administration, creative services and professional assistance. The company values integrity, professionalism, innovation, customer respect, continuous growth and positive impact.';
  const contactInfo='Office line: +233 2451 55675. Email: info@mrchaelitdepartment.com. CEO email: ceo_mrchaelitdepartment@protonmail.com. Postal address: P.O. Box 2680, Suame, Kumasi. Physical address: Offinso Road, Kronum Afrancho, Kumasi, Ashanti Region. Office operations are Monday to Saturday. The online service agent is available 24/7.';
  const projectsInfo='Completed and published work includes the BECE Grade Checker, Afisap Royal Academy website, Afisap Royal Academy Management Portal, Afisap Parent Portal, BuyCheapData.store, USTED Diploma IT Class 1A Management System and Wezzy Empire Productions website. Other showcased work includes the Afisap Royal Academy Attendance System and USTED Student Work Management Software. Upcoming projects include a USTED Facial Recognition Attendance System and an Afigya Man Hospital website and management system.';
  const ceoInfo='Michael Appiah is the Chief Executive Officer and Founder of Mr Chael I.T Department. His interest in technology began when he was young. He attended Ntonso R/C Junior High School and Dormaa Senior High School, and is continuing his studies in Information Technology at USTED, Kumasi Campus, and the University of the People, USA.';
  const clean=t=>t.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9+@.\s-]/g,' ').replace(/\s+/g,' ').trim();
  const knowledge=window.MC_ASSISTANT_KNOWLEDGE||{personal:[],business:[]};
  const ignored=new Set(['a','an','the','and','or','but','to','of','for','in','on','at','by','with','from','as','is','are','am','was','were','be','been','being','do','does','did','can','could','would','will','should','may','might','i','me','my','mine','we','our','us','you','your','yours','they','them','their','it','its','this','that','these','those','what','which','who','whom','when','where','why','how','about','please','tell','explain','give','show','know','want','like','need','help','think','talk','much','many','some','any','there','here','have','has','had','not','if','then','than','also','just','more','most','one','get','doesn']);
  function terms(value){return clean(value).split(/\s+/).filter(w=>w.length>2&&!ignored.has(w));}
  function findKnowledgeAnswer(question){
    const queryTerms=[...new Set(terms(question))];
    if(!queryTerms.length)return null;
    const q=clean(question);
    let best=null;
    for(const [kind,records] of [['business',knowledge.business],['personal',knowledge.personal]]){
      for(const item of records){
        const searchable=clean([item.question,item.service||'',item.topic||'',item.category||''].join(' '));
        const recordTerms=new Set(terms(searchable));
        let overlap=0;
        for(const word of queryTerms)if(recordTerms.has(word))overlap++;
        const coverage=overlap/queryTerms.length;
        const precision=overlap/Math.max(1,Math.min(recordTerms.size,queryTerms.length+5));
        let score=coverage*.78+precision*.22;
        if(searchable===q)score=1;
        else if(searchable.includes(q)||q.includes(clean(item.question)))score=Math.max(score,.96);
        // Company-specific vocabulary should favour the business knowledge set.
        if(kind==='business'&&/\b(service|company|business|website|network|school|visa|printing|graphic|cyber|price|cost|project|contact|quotation|consultation|application|admission|scholarship|computer|laptop|printer|software|data entry|cv|resume)\b/.test(q))score+=.035;
        if(!best||score>best.score)best={kind,item,score};
      }
    }
    if(!best)return null;
    const minimum=best.kind==='business'?.49:.52;
    if(best.score<minimum||queryTerms.length>2&&best.score<.56)return null;
    return best;
  }
  function escapeKnowledgeHTML(value){return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  function answerFor(question){
    const q=clean(question);
    if(!q)return 'Please type a question about Mr Chael I.T Department or one of our services.';
    if(/\b(how are you|how are|how are you doing|how is your day|how have you been|are you okay|are you fine)\b/.test(q))return 'Thanks for asking. I’m a virtual assistant, so I don’t experience feelings or have a personal day, but I’m available to help. How are you doing today?';
    if(/\b(who are you|what are you|your name|what is your name)\b/.test(q))return 'I’m the Mr Chael virtual assistant, here to welcome visitors and help with questions about our company, services, projects and customer support. What would you like to know?';
    if(/\b(who made you|who created you|who is your owner|who do you work for)\b/.test(q))return 'I was created for Mr Chael I.T Department to help visitors find information and get guidance about the company’s services. The company was founded by Michael Appiah.';
    if(/\b(what can you do|can you help me|what do you do)\b/.test(q))return 'I can explain our IT and digital services, networking, education support, business administration, graphic design and printing, visa documentation assistance, cybersecurity, company projects and how to contact our team.';
    if(/\b(good morning|good afternoon|good evening|good night)\b/.test(q))return 'Good day! You are welcome to Mr Chael I.T Department. I hope you are doing well. What can I help you with today?';
    if(/\b(nice to meet you|pleased to meet you)\b/.test(q))return 'It’s nice to meet you too! Welcome to Mr Chael I.T Department. What brings you here today?';
    if(/\b(i am fine|i'm fine|im fine|doing well|i am good|i'm good|im good)\b/.test(q))return 'That’s good to hear! What would you like to explore today — our services, projects or company information?';
    if(/\b(hello|hi|hey|good morning|good afternoon|good evening|greetings)\b/.test(q))return 'Hello! You are welcome to Mr Chael I.T Department. What service can I help you with today? You can ask about IT, networking, education, business support, graphics and printing, visa documentation or cybersecurity.';
    if(/\b(thank|thanks|thank you)\b/.test(q))return 'You are welcome. Thank you for considering Mr Chael I.T Department. Is there anything else about our company or services you would like to know?';
    if(/\b(who are you|your name|assistant)\b/.test(q))return 'I am the Mr Chael virtual business assistant. I can help with information about our company, services, projects and contact details.';
    if(/\b(contact|phone|telephone|email|address|location|where are you|office|opening hours|working hours|hours)\b/.test(q))return contactInfo+' You can also use the Contact page to send an enquiry or request a free consultation.';
    if(/\b(who is mr chael|about mr chael|ceo|founder|michael appiah)\b/.test(q))return ceoInfo;
    if(/\b(about the company|who are you as a company|what is mr chael|company|mission|vision|values)\b/.test(q))return companyInfo;
    if(/\b(project|portfolio|website you built|work you have done|completed work|upcoming)\b/.test(q))return projectsInfo+' Visit the Our Work page for the project links and details.';
    if(/\b(price|pricing|cost|how much|quotation|quote|fee|charges)\b/.test(q))return 'Pricing depends on the service and the requirements of each customer. Please send an enquiry through our Contact page or call +233 2451 55675 so the team can review your needs and provide relevant information. I should not guess a price.';
    if(/\b(consult|appointment|meeting|book|free discussion)\b/.test(q))return 'You can request a free consultation on our Contact page. Choose your topic, preferred date and time, and meeting method. The team will contact you to confirm availability; submitting the request does not automatically confirm an appointment.';
    if(/\b(whatsapp|chat)\b/.test(q))return 'You can reach the team by phone on +233 2451 55675 or use the WhatsApp contact option on the website. You can also submit an enquiry through the Contact page.';
    const trained=findKnowledgeAnswer(question);
    if(trained){
      const source=trained.kind==='business'?'company information':'general conversation';
      return escapeKnowledgeHTML(trained.item.answer)+'<br><br><small>— Based on our '+source+' training material.</small>';
    }
    const matched=services.filter(s=>s.keys.some(k=>q.includes(k)));
    if(matched.length){
      const unique=[...new Set(matched.map(x=>x.name))];
      return matched.map(s=>'<strong>'+s.name+'</strong><br>'+s.detail).join('<br><br>')+'<br><br>Would you like to know how to request this service? Visit our <a href="'+pages.services+'">Services page</a> or contact the team.';
    }
    if(/\b(service|services|what do you offer|what can you do|help me|assist me)\b/.test(q))return 'We provide seven main service areas: '+services.map(s=>s.name).join('; ')+'. Which one would you like me to explain?';
    return 'I’m glad you asked. I’m the virtual assistant for Mr Chael I.T Department, so my most reliable information is about our company, services, projects and customer support. I don’t want to give you an inaccurate answer on a topic I don’t have verified information about. Could you tell me how your question relates to a service or project you need help with?';
  }
  function openPanel(open){
    panel.classList.toggle('is-open',open);panel.setAttribute('aria-hidden',String(!open));
    launcher.setAttribute('aria-expanded',String(open));
    if(open)input.focus();else launcher.focus();
  }
  launcher.addEventListener('click',()=>openPanel(!panel.classList.contains('is-open')));
  close.addEventListener('click',()=>openPanel(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('is-open'))openPanel(false)});
  const CHAT_KEY='mc_assistant_chat_v1';
  const THREE_DAYS=3*24*60*60*1000;
  const clearButton=document.getElementById('mcClearChat');
  let history=[];
  const stamp=value=>new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:true}).format(new Date(value));
  function saveHistory(){try{localStorage.setItem(CHAT_KEY,JSON.stringify(history));}catch(e){}}
  function pruneHistory(){
    const cutoff=Date.now()-THREE_DAYS;
    history=history.filter(m=>m.time>=cutoff);
    saveHistory();
  }
  function renderMessage(m){
    const row=document.createElement('div');row.className='mc-chat-message '+m.who;
    if(m.who==='bot'){const av=document.createElement('span');av.className='mc-message-avatar';av.textContent='MC';row.appendChild(av);}
    const wrap=document.createElement('div');wrap.className='mc-message-wrap';
    const bubble=document.createElement('div');bubble.className='mc-message-bubble';
    if(m.html)bubble.innerHTML=m.text;else bubble.textContent=m.text;
    const time=document.createElement('time');time.className='mc-message-time';time.dateTime=new Date(m.time).toISOString();time.textContent=stamp(m.time);
    wrap.appendChild(bubble);wrap.appendChild(time);row.appendChild(wrap);const quick=chat.querySelector('.mc-quick-questions');if(quick)chat.insertBefore(row,quick);else chat.appendChild(row);
  }
  function drawHistory(){
    chat.querySelectorAll('.mc-chat-message,.mc-chat-date').forEach(n=>n.remove());
    let previousDay='';
    history.forEach(m=>{
      const day=new Date(m.time).toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'});
      if(day!==previousDay){const label=document.createElement('div');label.className='mc-chat-date';label.textContent=day;chat.insertBefore(label,chat.querySelector('.mc-quick-questions'));previousDay=day;}
      renderMessage(m);
    });
    chat.scrollTop=chat.scrollHeight;
  }
  function addMessage(text,who='bot',html=false){
    const item={text,who,html,time:Date.now()};
    history.push(item);saveHistory();renderMessage(item);chat.scrollTop=chat.scrollHeight;
  }
  function clearConversation(){
    history=[];saveHistory();drawHistory();
    addMessage('Hello and welcome to Mr Chael I.T Department! I’m your virtual assistant. What service can I help you with today?','bot');
  }
  try{history=JSON.parse(localStorage.getItem(CHAT_KEY)||'[]');if(!Array.isArray(history))history=[];}catch(e){history=[];}
  pruneHistory();
  chat.querySelectorAll('.mc-chat-message,.mc-chat-date').forEach(n=>n.remove());
  if(history.length){drawHistory();}
  else{addMessage('Hello and welcome to Mr Chael I.T Department! I’m your virtual assistant. What service can I help you with today?','bot');}
  window.setInterval(()=>{const oldLength=history.length;pruneHistory();if(history.length!==oldLength)drawHistory();},60000);
  if(clearButton)clearButton.addEventListener('click',()=>{
    if(window.confirm('Clear all messages in this chat?'))clearConversation();
  });
  function sendQuestion(q){
    q=(q||'').trim();if(!q)return;
    addMessage(q,'user');input.value='';form.querySelectorAll('button').forEach(b=>b.disabled=true);
    thinking.hidden=false;chat.scrollTop=chat.scrollHeight;
    window.setTimeout(()=>{
      thinking.hidden=true;
      const response=answerFor(q);addMessage(response,'bot',true);
      form.querySelectorAll('button').forEach(b=>b.disabled=false);
      chat.scrollTop=chat.scrollHeight;
    },3000);
  }
  form.addEventListener('submit',e=>{e.preventDefault();sendQuestion(input.value)});
  panel.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>sendQuestion(b.dataset.question)));
  // Speech input is an optional browser feature; typed chat remains available everywhere.
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){voice.disabled=true;voice.title='Voice input is not supported in this browser. You can type your question.';voice.style.opacity='.45';}
  else{
    const recognition=new SpeechRecognition();recognition.lang='en-GH';recognition.interimResults=false;recognition.maxAlternatives=1;
    voice.addEventListener('click',()=>{
      try{recognition.start();voice.classList.add('listening');voice.textContent='●';}catch(_){}
    });
    recognition.addEventListener('result',e=>{const spoken=e.results[0][0].transcript;input.value=spoken;sendQuestion(spoken)});
    recognition.addEventListener('end',()=>{voice.classList.remove('listening');voice.textContent='🎙'});
    recognition.addEventListener('error',()=>{voice.classList.remove('listening');voice.textContent='🎙';});
  }
})();


/* Multilingual selector: restore the working Google Translate combo mechanism,
   while persisting the chosen language across internal page navigation. */
(() => {
  const selector=document.getElementById('siteLanguageSelect');
  if(!selector)return;
  const supported=['en','fr','nl'];
  const COOKIE='googtrans';
  function readSavedLanguage(){
    const cookies=document.cookie.split(';');
    for(const item of cookies){
      const pair=item.trim().split('=');
      if(pair[0]!==COOKIE)continue;
      const value=decodeURIComponent(pair.slice(1).join('='));
      const parts=value.split('/');
      if(parts.length>=3 && supported.includes(parts[2]))return parts[2];
    }
    return 'en';
  }
  function saveLanguage(lang){
    if(!supported.includes(lang))return;
    const expires='; expires=Fri, 31 Dec 2038 23:59:59 GMT; path=/; SameSite=Lax';
    document.cookie=COOKIE+'='+encodeURIComponent('/en/'+lang)+expires;
  }
  function triggerGoogleTranslate(lang){
    const combo=document.querySelector('.goog-te-combo');
    if(!combo)return false;
    combo.value=lang;
    combo.dispatchEvent(new Event('change',{bubbles:true}));
    return true;
  }
  function applyWhenReady(lang){
    let attempts=0;
    const timer=window.setInterval(()=>{
      attempts++;
      if(triggerGoogleTranslate(lang) || attempts>=40)window.clearInterval(timer);
    },250);
  }
  const initial=readSavedLanguage();
  selector.value=initial;
  if(initial!=='en'){
    // Google's own selector remains the translation engine; this simply restores
    // the saved choice after the widget has loaded on the next page.
    window.addEventListener('load',()=>applyWhenReady(initial),{once:true});
  }
  selector.addEventListener('change',()=>{
    const lang=supported.includes(selector.value)?selector.value:'en';
    saveLanguage(lang);
    if(lang==='en'){
      // Ask Google's original widget to restore the original page language.
      applyWhenReady('en');
      // Clear the translation cookie after triggering the widget's reset.
      window.setTimeout(()=>{
        document.cookie=COOKIE+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      },700);
    }else{
      applyWhenReady(lang);
    }
  });
  window.addEventListener('pageshow',()=>{selector.value=readSavedLanguage();});
})();
