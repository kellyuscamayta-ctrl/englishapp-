/* Reusable course shell and the first complete four-stage model lesson. */
const Premium = (() => {
  const key = 'englishapp:subject-pronouns:v2';
  const rewardKey = 'englishapp:Subject Pronouns'; // Keep the existing reward identity.
  const stages = ['Discover', 'Learn', 'Practice', 'Challenge'];
  const hints = [
    ['Look at the people. Which pronoun can replace both pilots?', 'Observa a las personas. ¿Qué pronombre puede reemplazar a ambos pilotos?'],
    ['A pronoun takes the place of a subject. Notice who is speaking.', 'Un pronombre reemplaza al sujeto. Fíjate en quién habla.'],
    ['Read the whole sentence before choosing. You can try again.', 'Lee toda la oración antes de elegir. Puedes intentarlo otra vez.'],
    ['Take your time. Think about the subject in each situation.', 'Tómate tu tiempo. Piensa en el sujeto de cada situación.']
  ];
  let active = false, stage = 0, practiceIndex = 0, challengeIndex = 0, challengeAnswers = [];
  const read = () => { try { const d = JSON.parse(localStorage.getItem(key) || '{}'); return {done: Array.isArray(d.done) ? d.done.filter(n => Number.isInteger(n) && n >= 0 && n < 4) : [], best: Number(d.best) || 0}; } catch { return {done: [], best: 0}; } };
  let state = read();
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch { const out = document.querySelector('#lessonFeedback'); if (out) out.textContent = 'El navegador no permite guardar el progreso.'; } };
  const iconPaths = {
    book:'M3 4h6a4 4 0 0 1 3 2 4 4 0 0 1 3-2h6v15h-6a4 4 0 0 0-3 2 4 4 0 0 0-3-2H3z M12 6v15 M6 8h3 M15 8h3',
    target:'M21 11a9 9 0 1 1-8-8 M21 3l-9 9 M16 3h5v5 M16 11a4 4 0 1 1-4-3',
    game:'M7 7h10a4 4 0 0 1 4 3l1 7a2 2 0 0 1-3 2l-3-3H8l-3 3a2 2 0 0 1-3-2l1-7a4 4 0 0 1 4-3z M6 11v4 M4 13h4 M17 11h.01 M19 14h.01',
    chart:'M4 20V11h4v9z M10 20V4h4v16z M16 20V8h4v12z',
    plane:'M22 2 9 15 M22 2l-7 20-4-9-9-4z',
    mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 11v1a7 7 0 0 0 14 0v-1 M12 19v3 M8 22h8',
    headphones:'M3 14v-3a9 9 0 0 1 18 0v3 M3 12h4v9H3z M17 12h4v9h-4z',
    pen:'m4 16-1 5 5-1L21 7l-5-5z M13 5l5 5',
    trophy:'M7 3h10v6a5 5 0 0 1-10 0z M7 5H3v3a4 4 0 0 0 4 4 M17 5h4v3a4 4 0 0 1-4 4 M12 14v7 M7 21h10',
    sound:'M3 9h4l5-5v16l-5-5H3z M16 8a6 6 0 0 1 0 8 M19 5a10 10 0 0 1 0 14',
    home:'m3 10 9-8 9 8 M5 9v12h5v-7h4v7h5V9',
    layers:'m2 8 10-6 10 6-10 6z M2 13l10 6 10-6 M2 18l10 6 10-6',
    card:'M3 5h18v14H3z M7 9h5 M7 13h9',
    arrow:'M5 12h14 M13 6l6 6-6 6',
    check:'m5 12 4 4L19 6',
    bulb:'M8 17c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8z M8 20h8 M10 23h4',
    menu:'M3 6h18 M3 12h18 M3 18h18',
    sparkle:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
    chevron:'m9 5 7 7-7 7'
  };
  const icon = name => `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconPaths[name] || iconPaths.book}"/></svg>`;
  const speak = text => {
    if (!('speechSynthesis' in window)) { status('El audio no está disponible en este navegador. Lee el texto de la actividad.'); return; }
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .84;
    u.onerror = () => status('No se pudo reproducir el audio. El texto sigue disponible.'); speechSynthesis.speak(u);
  };
  const status = text => { const el = document.querySelector('#audioStatus'); if (el) el.textContent = text; };
  const done = n => { if (!state.done.includes(n)) state.done.push(n); let awarded=false; if(state.done.length===4){awarded=poAward(rewardKey);try{const legacy=JSON.parse(localStorage.getItem(rewardKey)||'[]');localStorage.setItem(rewardKey,JSON.stringify([...new Set([...(Array.isArray(legacy)?legacy:[]),0,1,2,3,4,5])]))}catch{}}save();sync();return awarded; };
  const primary = (label, id) => `<button class="p-button p-primary" id="${id}">${label}${icon('arrow')}</button>`;
  const feedback = () => '<p class="p-feedback" id="lessonFeedback" role="status" aria-live="polite"></p>';
  const photo = () => `<figure class="context-photo"><img src="assets/images/activities/two-pilots.webp" alt="Dos pilotos con auriculares sentados en la cabina de un avión" width="1400" height="2100"><figcaption><span>IN THE COCKPIT</span><b>Two pilots are preparing for a flight.</b><button class="photo-audio" type="button" data-say="Two pilots are preparing for a flight." aria-label="Escuchar la oración sobre los pilotos">${icon('sound')}</button></figcaption></figure>`;
  const questions = [
    {type:'choice',title:'Choose the pronoun',prompt:'Emma is a pilot. ___ is ready to fly.',options:['He','She','They'],answer:'She',explain:'Emma is one woman. We use she. / Emma es una mujer; usamos she.'},
    {type:'match',title:'Match people and pronouns',prompt:'Relaciona cada sujeto con su pronombre.',pairs:[['Emma','She'],['Tom and I','We'],['The aircraft','It']],explain:'She = Emma; we = Tom and I; it = the aircraft.'},
    {type:'fill',title:'Complete the sentence',prompt:'Tom and I are students. ___ learn English together.',answer:'We',explain:'Tom and I includes the speaker, so use we. / Incluye a quien habla: we.'},
    {type:'replace',title:'Replace the subject',prompt:'Replace “the two pilots”: The two pilots are in the cockpit.',answer:'They are in the cockpit.',explain:'Two pilots is plural: They are in the cockpit. / Dos pilotos: they.'},
    {type:'listen',title:'Listen and identify',prompt:'Escucha la oración e identifica el pronombre que oyes.',audio:'They are ready for the flight.',options:['We','They','He'],answer:'They',explain:'You heard “They are ready for the flight.” They refers to more than one person. / They se refiere a más de una persona.'},
    {type:'build',title:'Build a sentence',prompt:'Ordena las palabras para decir: “Somos pilotos”.',words:['pilots.','are','We'],answer:'We are pilots.',explain:'Subject + verb + complement: We are pilots. / Sujeto + verbo + complemento.'}
  ];
  const challenge = [
    {prompt:'The two pilots check their instruments. ___ are ready.',options:['He','They','It'],answer:'They',explain:'Two pilots = more than one person, so they. / Dos pilotos: más de una persona, usamos they.'},
    {prompt:'I am Emma. Tom is my colleague. Tom and I work together. ___ are pilots.',options:['They','We','You'],answer:'We',explain:'Tom and I includes the speaker: we. / Tom y yo incluye a quien habla: we.'},
    {prompt:'The aircraft is at the gate. ___ is ready for boarding.',options:['It','He','They'],answer:'It',explain:'One aircraft is a thing: it. / Un avión es una cosa: it.'},
    {prompt:'You are talking directly to two passengers: “___ can sit here.”',options:['We','They','You'],answer:'You',explain:'You addresses one person or several people directly. / You se usa al dirigirse a una o varias personas.'}
  ];
  function layout() {
    const nav = [['Grammar','grammar','book'],['Vocabulary','vocabulary','card'],['Listening','listening','headphones'],['Speaking','speaking','mic'],['Reading','reading','book'],['Writing','writing','pen'],['Pronunciation','pronunciation','sound'],['Use of English','use-of-english','layers']];
    const extra = [['Phrasal Verbs','phrasal-verbs','layers'],['Aviation Mode','aviation','plane'],['Real Situations','description','card'],['Stories','stories','book'],['Flashcards','flashcards','card'],['My Cat · Po','po','sparkle']];
    document.querySelector('#courseSidebar').innerHTML = `<label class="level-selector"><span class="level-badge" id="levelBadge">A1</span><select id="levelSelect" aria-label="Nivel de inglés">${[['A1','Beginner'],['A2','Elementary'],['B1','Intermediate'],['B2','Upper Intermediate'],['C1','Advanced'],['C2','Proficiency']].map(([l,n])=>`<option value="${l}">${l} · ${n}</option>`).join('')}</select></label><nav aria-label="Habilidades">${nav.map(([n,h,i])=>`<a href="#${h}" data-course-link="${h}">${icon(i)}<span>${n}</span></a>`).join('')}<div class="nav-divider">Explore</div>${extra.map(([n,h,i])=>`<a href="#${h}" data-course-link="${h}">${icon(i)}<span>${n}</span></a>`).join('')}</nav><a class="sidebar-foot" href="#lesson-grammar-0-0">YOUR NEXT DESTINATION<strong>Subject Pronouns ${icon('arrow')}</strong></a>`;
    document.querySelector('.skip-link').onclick=e=>{e.preventDefault();document.querySelector('#app').focus()};
    document.querySelector('#levelSelect').onchange = e => { location.hash = 'grammar-' + e.target.value; };
    document.querySelector('#menuToggle').onclick = () => { const open = document.body.classList.toggle('menu-open'); document.querySelector('#menuToggle').setAttribute('aria-expanded', String(open)); };
    document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
  }
  function sync() {
    const h = location.hash.slice(1) || 'home';
    let floating=false;try{floating=localStorage.getItem('englishapp:poFloating')==='yes'}catch{}document.body.classList.toggle('show-po-companion',floating);if(floating&&typeof poCompanion==='function')poCompanion();
    document.querySelector('#walletCount').textContent = poLoad().coins.toLocaleString();
    const category = /grammar|lesson-grammar/.test(h) ? 'grammar' : /vocabulary|lesson-vocabulary/.test(h) ? 'vocabulary' : h.startsWith('stor') ? 'stories' : h.startsWith('aviation') ? 'aviation' : h;
    document.querySelectorAll('[data-course-link]').forEach(el => { const yes = el.dataset.courseLink === category; el.classList.toggle('is-active', yes); if(yes)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current'); });
    document.querySelectorAll('.top-navigation a').forEach(el => { const yes = el.hash === '#' + h || (el.hash === '#home' && !['practice','play','progress'].includes(h)); el.classList.toggle('is-active',yes); if(yes)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current'); });
    document.querySelector('#levelSelect').value = (typeof Grammar!=='undefined'&&Grammar.context()?.level)||(/^level-/.test(h) ? h.slice(6) : 'A1');
    document.querySelector('#levelBadge').textContent = document.querySelector('#levelSelect').value;document.querySelector('[data-course-link="grammar"]').href='#grammar-'+document.querySelector('#levelSelect').value;
    const rail = document.querySelector('#courseRail');
    const count = state.done.length;
    rail.innerHTML = `<section class="rail-card progress-panel"><h2>${active ? 'Lesson progress' : 'Your next lesson'}</h2><div class="progress-content"><div class="progress-ring" style="--progress:${count*25}%"><span>${count}<small>/ 4</small></span></div><ol>${stages.map((s,i)=>`<li class="${state.done.includes(i)?'is-done':''}"><span>${state.done.includes(i)?icon('check'):''}</span>${s}</li>`).join('')}</ol></div>${!active?'<a class="text-link" href="#lesson-grammar-0-0">Subject Pronouns →</a>':''}</section><section class="rail-card guide-panel"><h2>${icon('sparkle')} Po’s Guide</h2><div class="po-guide-body"><a class="po-portrait-slot" href="#po" aria-label="Visitar a Po"><span>Po</span><small>YOUR COMPANION</small></a><p id="poGuideText">${active?hints[stage][0]:'Small steps. Real progress. Ready for your next destination?'}</p></div><div class="guide-actions"><button id="poHint" class="icon-text">${icon('bulb')} Pista en español</button><button id="poGuideAudio" class="icon-button" aria-label="Escuchar la guía de Po">${icon('sound')}</button></div><button id="poCompanionMode" class="text-link po-mode-toggle">${floating?'Ocultar compañero flotante':'Mostrar compañero flotante'}</button></section><section class="rail-card real-panel"><h2>Real use ${icon('plane')}</h2><img src="assets/images/aviation/aircraft-arrival.webp" alt="Avión comercial en aproximación al aeropuerto al atardecer" width="1000" height="667"><p><b>It</b> is arriving at the airport.</p><button id="realUseAudio" class="text-link">${icon('sound')} Listen in context</button></section><p id="audioStatus" class="audio-status" role="status" aria-live="polite"></p>`;
    document.querySelector('#poCompanionMode').onclick=()=>{try{localStorage.setItem('englishapp:poFloating',floating?'no':'yes')}catch{}sync()};
    document.querySelector('#poHint').onclick = () => { document.querySelector('#poGuideText').textContent = active?hints[stage][1]:'Paso a paso. Progreso real. ¿Listo para tu próxima lección?'; };
    document.querySelector('#poGuideAudio').onclick = () => speak(active?hints[stage][0]:'Small steps. Real progress. Ready for your next destination?');
    document.querySelector('#realUseAudio').onclick = () => speak('It is arriving at the airport.');
    document.body.classList.toggle('model-lesson',active);
    document.body.classList.remove('menu-open'); document.querySelector('#menuToggle').setAttribute('aria-expanded','false');if(typeof Grammar!=='undefined'&&Grammar.context())Grammar.rail(rail);
  }
  function home() {
    app.innerHTML = `<div class="home-intro"><span class="eyebrow">YOUR ENGLISH. YOUR HORIZON.</span><h1>A new perspective<br>on learning English.</h1><p>Aprende con situaciones reales, descubre palabras nuevas y construye confianza. Un paso a la vez.</p></div><a class="destination-card" href="#lesson-grammar-0-0"><img src="assets/images/lessons/airport-dusk.avif" alt="Avión junto a la terminal del aeropuerto"><div><span class="p-tag">A1 · GRAMMAR · UNIT 1</span><h2>Every journey starts<br>with a subject.</h2><p>Subject Pronouns · Discover, learn, practice & challenge.</p><span class="p-button p-primary">Start your lesson ${icon('arrow')}</span></div></a><div class="section-title"><h2>Choose your destination</h2><span>ENGLISH A1—C2</span></div><div class="level-grid">${[['A1','Beginner'],['A2','Elementary'],['B1','Intermediate'],['B2','Upper Intermediate'],['C1','Advanced'],['C2','Proficiency']].map(([l,n])=>`<a class="level-tile" href="#${l==='A1'?'a1':'level-'+l}"><b>${l}</b><span>${n}</span><small>${l==='A1'?'Explore lessons →':'Grammar disponible →'}</small></a>`).join('')}</div>`;
  }
  function pending(name, description) { app.innerHTML = `<div class="pending-page"><span class="eyebrow">YOUR NEXT DESTINATIONS</span><h1>${esc(name)}</h1><p>${esc(description)}</p><a class="p-button p-primary" href="#lesson-grammar-0-0">Explorar la lección modelo ${icon('arrow')}</a><a class="text-link" href="#home">Volver a Learn</a></div>`; }
  function route(h) {
    const pendingPages = {'phrasal-verbs':['Phrasal Verbs','Esta sección está en preparación. Su contenido aún no está disponible.'],'description':['Description / Real Situations','La sección de descripciones y situaciones reales está en preparación. No hay actividades publicadas aquí todavía.']};
    if (pendingPages[h]) { pending(...pendingPages[h]); return true; }
    if (/^level-(A2|B1|B2|C1|C2)$/.test(h)) { pending(h.slice(6)+' · En preparación','Este curso todavía no está disponible. Puedes seguir aprendiendo en A1 o explorar las historias existentes.'); return true; }
    if (h==='play') { app.innerHTML=`<div class="home-intro"><span class="eyebrow">PLAY WITH PURPOSE</span><h1>A little practice.<br>A little discovery.</h1><p>Practica sin presión con tarjetas y situaciones de la lección.</p></div><div class="grid"><a class="play-card" href="#flashcards">${icon('card')}<h2>Pronoun flashcards</h2><p>Descubre el significado, un ejemplo y su pronunciación.</p><span>Explore →</span></a><a class="play-card" href="#lesson-grammar-0-0">${icon('target')}<h2>A flight into English</h2><p>Seis actividades y un reto contextual de Subject Pronouns.</p><span>Start →</span></a></div>`; return true; }
    if (h==='flashcards') { flashcards(); return true; }
    return false;
  }
  function lesson() {
    active=true; state=read(); stage=0; practiceIndex=0;
    app.innerHTML=`<div class="lesson-breadcrumb"><a href="#home" aria-label="Inicio">${icon('home')}</a><span>›</span><a href="#a1">A1</a><span>›</span><a href="#grammar">Grammar</a><span>›</span><strong>Unit 1</strong><small>01 / 08</small><a href="#lesson-grammar-0-1" class="unit-next" aria-label="Siguiente lección: Verb to be">${icon('chevron')}</a></div><header class="lesson-cover"><img src="assets/images/lessons/airport-dusk.avif" alt="Avión en la terminal al atardecer" width="2000" height="2500"><div><span class="p-tag">Unit 1</span><h1>Subject Pronouns</h1><p>Learn how to replace people or things in a sentence.</p></div></header><nav class="lesson-stages" aria-label="Etapas de la lección">${stages.map((s,i)=>`<button type="button" data-premium-stage="${i}" aria-controls="premiumStage">${icon(['target','book','pen','trophy'][i])}<span><b>${s}</b><small>${['See it in context','Understand the rule','Apply what you learned','Test your knowledge'][i]}</small></span></button>`).join('')}</nav><section id="premiumStage" class="premium-stage" aria-label="Contenido de la etapa"></section>`;
    document.querySelectorAll('[data-premium-stage]').forEach(b=>b.onclick=()=>showStage(Number(b.dataset.premiumStage)));
    showStage(0);
  }
  function showStage(n) {
    stage=n; document.querySelectorAll('[data-premium-stage]').forEach((b,i)=>{b.classList.toggle('is-active',i===n);b.setAttribute('aria-current',i===n?'step':'false');});
    const out=document.querySelector('#premiumStage'); out.classList.remove('stage-arrive');
    if(n===0) discover(out); if(n===1) learn(out); if(n===2) practice(out); if(n===3) challengeView(out);
    out.classList.add('stage-arrive'); sync(); wireAudio(out);
  }
  function wireAudio(out) { out.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>speak(b.dataset.say)); }
  function discover(out) {
    out.innerHTML=`<div class="discover-grid">${photo()}<section class="paper question-card"><h2>${icon('target')} Answer the question</h2><p>How can we replace <strong>“the two pilots”</strong> in the sentence?</p><div class="sentence-gap"><span id="discoverPronoun">_____</span> are preparing for a flight.</div><div class="answer-options">${['He','She','They'].map(a=>`<button type="button" data-discover="${a}">${a}</button>`).join('')}</div>${feedback()}<button class="p-button p-primary" id="discoverNext" hidden>Continue to Learn ${icon('arrow')}</button></section><section class="paper rule-card"><div><h2>${icon('bulb')} The rule</h2><p>We use <strong>subject pronouns</strong> to replace the subject of a sentence.<small>Usamos pronombres personales para reemplazar al sujeto y evitar repetirlo.</small></p></div><div><span class="example-label">Example</span><button class="inline-audio" data-say="They are preparing for a flight." aria-label="Escuchar el ejemplo">${icon('sound')}</button><p><strong>They</strong> are preparing for a flight.<small>Ellos se están preparando para un vuelo.</small></p></div></section><aside class="paper tip-card"><h2>${icon('card')} Quick tip</h2><p>Use <strong>they</strong> for two or more people.</p><small>They puede referirse a dos o más personas.</small></aside></div>`;
    out.querySelectorAll('[data-discover]').forEach(b=>b.onclick=()=>{const ok=b.dataset.discover==='They';out.querySelectorAll('[data-discover]').forEach(x=>{x.classList.remove('is-correct','is-incorrect');x.setAttribute('aria-pressed',String(x===b));});b.classList.add(ok?'is-correct':'is-incorrect');document.querySelector('#discoverPronoun').textContent=b.dataset.discover;const f=document.querySelector('#lessonFeedback');f.className='p-feedback '+(ok?'correct':'incorrect');f.textContent=ok?'Correct! They replaces both pilots. / They reemplaza a los dos pilotos.':'Try again. He and she refer to one person here. We are talking about two pilots. / Hablamos de dos personas.';document.querySelector('#discoverNext').hidden=!ok;if(ok){done(0);}});
    document.querySelector('#discoverNext').onclick=()=>showStage(1);
  }
  function learn(out) {
    const rows=[['I','yo','I am a student.','Soy estudiante.'],['You','tú / usted / ustedes','You are ready.','Estás listo/a.'],['He','él','He is a pilot.','Él es piloto.'],['She','ella','She is a teacher.','Ella es profesora.'],['It','eso / ello','It is an aircraft.','Es un avión.'],['We','nosotros/as','We are colleagues.','Somos colegas.'],['They','ellos/as','They are in the cockpit.','Están en la cabina.']];
    out.innerHTML=`<section class="paper learn-panel"><div class="panel-heading"><div><span class="eyebrow">LEARN · COMPRENDER</span><h2>A small word. A clear subject.</h2></div><button class="p-button p-secondary" id="babyToggle" aria-expanded="false" aria-controls="babyExplanation">Baby Mode</button></div><p>A subject pronoun tells us <strong>who or what</strong> does the action. It replaces a name, a person, a group or a thing.</p><p class="translation">Un pronombre personal indica <strong>quién o qué</strong> realiza la acción. Reemplaza el nombre de una persona, un grupo o una cosa.</p><div id="babyExplanation" class="baby-inline" hidden><b>Think of a shorter name. / Piensa en un nombre más corto.</b><p>Emma → she. Emma and Tom → they. Tom and I → we.</p><p>Instead of “Emma is a pilot. Emma is ready”, say “Emma is a pilot. <strong>She</strong> is ready”.</p></div><div class="pronoun-table">${rows.map(([p,es,en,tr])=>`<div><strong>${p}</strong><span>${es}</span><p>${en}<small>${tr}</small></p><button class="inline-audio" data-say="${en}" aria-label="Escuchar ${p}">${icon('sound')}</button></div>`).join('')}</div><div class="learn-notes"><section><h3>Remember / Recuerda</h3><p><b>We</b> includes the speaker. <b>They</b> refers to other people. <b>You</b> can be singular or plural. Use <b>it</b> for one thing.</p><p class="translation">We incluye a quien habla; they se refiere a otras personas. You puede ser singular o plural.</p></section><section><h3>Common mistakes / Errores frecuentes</h3><p>Write <b>I</b> with a capital letter. Say <b>She is a pilot</b>, not “Her is a pilot”. English usually needs a subject: <b>It is cold.</b></p><p class="translation">I siempre va en mayúscula. Her no reemplaza a she como sujeto. En inglés normalmente expresamos el sujeto.</p></section></div>${primary('I understand · Practicar','learnNext')}</section>`;
    document.querySelector('#babyToggle').onclick=e=>{const el=document.querySelector('#babyExplanation');el.hidden=!el.hidden;e.currentTarget.setAttribute('aria-expanded',String(!el.hidden));};
    document.querySelector('#learnNext').onclick=()=>{done(1);showStage(2)};
  }
  const normalize = s => s.trim().toLowerCase().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
  function practice(out) {
    const q=questions[practiceIndex];let input='';
    if(q.options)input=`${q.audio?`<button class="p-button p-secondary" data-say="${q.audio}">${icon('sound')} Listen to the sentence</button><details class="audio-transcript"><summary>Read the audio transcript</summary><p>${q.audio}</p></details>`:''}<div class="answer-options">${q.options.map(a=>`<button type="button" data-practice-answer="${a}">${a}</button>`).join('')}</div>`;
    else if(q.type==='match')input=`<div class="matching-grid">${q.pairs.map(([person],i)=>`<label>${person}<select id="match${i}" aria-label="Pronombre para ${person}"><option value="">Choose / Elige</option>${['It','She','We'].map(a=>`<option>${a}</option>`).join('')}</select></label>`).join('')}</div>${primary('Check answers','checkPractice')}`;
    else if(q.type==='build')input=`<div class="word-bank">${q.words.map((a,i)=>`<button type="button" data-word-index="${i}">${a}</button>`).join('')}</div><p class="sentence-gap" id="builtSentence" aria-live="polite">…</p><button class="text-link" id="resetWords">Reset / Reiniciar</button>${primary('Check sentence','checkPractice')}`;
    else input=`<form id="practiceForm"><label class="answer-label" for="practiceInput">${q.type==='replace'?'Write the complete sentence / Escribe la oración completa':'Your pronoun / Tu pronombre'}</label><input id="practiceInput" autocomplete="off" spellcheck="false" placeholder="${q.type==='replace'?'They…':'Pronoun…'}" maxlength="160" required>${primary('Check answer','checkPractice')}</form>`;
    out.innerHTML=`<section class="paper practice-panel"><div class="panel-heading"><span class="eyebrow">PRACTICE · APLICAR</span><span class="p-counter">${practiceIndex+1} / ${questions.length}</span></div><div class="mini-progress"><span style="width:${practiceIndex/questions.length*100}%"></span></div><h2>${q.title}</h2><p>${q.prompt}</p>${input}${feedback()}<button class="p-button p-primary" id="practiceNext" hidden>${practiceIndex===questions.length-1?'Continue to Challenge':'Next activity'} ${icon('arrow')}</button></section>`;
    let built=[];
    const check=value=>{const ok=q.type==='match'?q.pairs.every(([,a],i)=>document.querySelector('#match'+i).value===a):normalize(value)===normalize(q.answer);const f=document.querySelector('#lessonFeedback');f.className='p-feedback '+(ok?'correct':'incorrect');f.textContent=(ok?'Correct! / ¡Correcto! ':'Try again. / Inténtalo de nuevo. ')+q.explain;document.querySelector('#practiceNext').hidden=!ok;return ok;};
    out.querySelectorAll('[data-practice-answer]').forEach(b=>b.onclick=()=>{out.querySelectorAll('[data-practice-answer]').forEach(x=>x.classList.remove('is-correct','is-incorrect'));b.classList.add(check(b.dataset.practiceAnswer)?'is-correct':'is-incorrect')});
    const form=document.querySelector('#practiceForm');if(form)form.onsubmit=e=>{e.preventDefault();check(document.querySelector('#practiceInput').value)};
    if(q.type==='match')document.querySelector('#checkPractice').onclick=()=>check('');
    if(q.type==='build'){out.querySelectorAll('[data-word-index]').forEach(b=>b.onclick=()=>{built.push(q.words[Number(b.dataset.wordIndex)]);b.disabled=true;document.querySelector('#builtSentence').textContent=built.join(' ')});document.querySelector('#resetWords').onclick=()=>{built=[];document.querySelector('#builtSentence').textContent='…';out.querySelectorAll('[data-word-index]').forEach(b=>b.disabled=false)};document.querySelector('#checkPractice').onclick=()=>check(built.join(' '));}
    document.querySelector('#practiceNext').onclick=()=>{if(practiceIndex===questions.length-1){done(2);showStage(3)}else{practiceIndex++;practice(out);wireAudio(out)}};
  }
  function challengeView(out) {
    challengeIndex=0;challengeAnswers=[];
    out.innerHTML=`<section class="paper challenge-intro"><span class="eyebrow">CHALLENGE · EVALUAR</span><h2>Ready for your next takeoff?</h2><p>Four situations. Put your pronouns to work.</p><p class="translation">Cuatro preguntas. Completa el reto con todas las respuestas correctas para terminar la lección. Puedes repetirlo sin perder tu mejor resultado.</p>${primary('Start challenge','startChallenge')}</section>`;
    document.querySelector('#startChallenge').onclick=()=>challengeQuestion(out);
  }
  function challengeQuestion(out) {
    const q=challenge[challengeIndex];
    out.innerHTML=`<section class="paper challenge-panel"><div class="panel-heading"><span class="eyebrow">YOUR FINAL CHALLENGE</span><span class="p-counter">${challengeIndex+1} / ${challenge.length}</span></div><h2>${q.prompt}</h2><div class="answer-options">${q.options.map(a=>`<button type="button" data-challenge-answer="${a}">${a}</button>`).join('')}</div>${feedback()}<button class="p-button p-primary" id="challengeNext" hidden>${challengeIndex===challenge.length-1?'See my result':'Next question'} ${icon('arrow')}</button></section>`;
    out.querySelectorAll('[data-challenge-answer]').forEach(b=>b.onclick=()=>{const ok=b.dataset.challengeAnswer===q.answer;challengeAnswers.push(ok);out.querySelectorAll('[data-challenge-answer]').forEach(x=>{x.disabled=true;if(x.dataset.challengeAnswer===q.answer)x.classList.add('is-correct')});if(!ok)b.classList.add('is-incorrect');const f=document.querySelector('#lessonFeedback');f.className='p-feedback '+(ok?'correct':'incorrect');f.textContent=(ok?'Correct! ':'The correct answer is '+q.answer+'. ')+q.explain;document.querySelector('#challengeNext').hidden=false;});
    document.querySelector('#challengeNext').onclick=()=>{challengeIndex++;if(challengeIndex<challenge.length)challengeQuestion(out);else result(out)};
  }
  function result(out) {
    const score=challengeAnswers.filter(Boolean).length;state.best=Math.max(state.best,score);let awarded=false;
    if(score===challenge.length){awarded=done(3);}save();sync();
    out.innerHTML=`<section class="paper result-panel"><span class="result-icon">${icon('trophy')}</span><span class="eyebrow">CHALLENGE COMPLETE</span><h2>${score===4?'You’re ready to fly.':'A little more practice.'}</h2><div class="result-score">${score}<span>/ 4</span></div><p>${score===4?'You identified the subject in every situation. / Identificaste al sujeto en todas las situaciones.':'Review the explanations and try again. / Revisa las explicaciones e inténtalo otra vez.'}</p><p>${awarded?'+50 coins · Visita a Po para usar tus monedas.':score===4&&state.done.length<4?'Completa también Discover, Learn y Practice para terminar la lección.':'Mejor resultado: '+state.best+' / 4'}</p><div class="result-actions">${primary('Try again','retryChallenge')}<button class="p-button p-secondary" id="reviewLearn">Review the rule</button><a class="text-link" href="#progress">View progress →</a></div></section>`;
    document.querySelector('#retryChallenge').onclick=()=>challengeView(out);document.querySelector('#reviewLearn').onclick=()=>showStage(1);
  }
  function flashcards() {
    let index=0,revealed=false;
    const cards=[['I','yo','I am ready.'],['You','tú / usted / ustedes','You are a pilot.'],['He','él','He is a student.'],['She','ella','She is a teacher.'],['It','eso / ello','It is an aircraft.'],['We','nosotros/as','We are friends.'],['They','ellos/as','They are pilots.']];
    const draw=()=>{const c=cards[index];app.innerHTML=`<section class="flashcard-page"><span class="eyebrow">FLASHCARDS · SUBJECT PRONOUNS</span><h1>A word. A new connection.</h1><p>${index+1} / ${cards.length}</p><button class="study-flashcard paper" id="flipCard" aria-label="${revealed?'Ocultar':'Mostrar'} significado"><strong>${c[0]}</strong>${revealed?`<span>${c[1]}</span><p>${c[2]}</p>`:'<small>Tap to discover / Toca para descubrir</small>'}</button><div class="flashcard-controls"><button class="p-button p-secondary" id="previousCard">← Previous</button><button class="icon-button" id="flashcardAudio" aria-label="Escuchar la tarjeta">${icon('sound')}</button><button class="p-button p-primary" id="nextCard">Next →</button></div></section>`;document.querySelector('#flipCard').onclick=()=>{revealed=!revealed;draw()};document.querySelector('#previousCard').onclick=()=>{index=(index+6)%7;revealed=false;draw()};document.querySelector('#nextCard').onclick=()=>{index=(index+1)%7;revealed=false;draw()};document.querySelector('#flashcardAudio').onclick=()=>speak(c[2]);};draw();
  }
  return {icon,speak,init:layout,sync,home,route,lesson,reset:()=>{active=false},progress:()=>read()};
})();
