(() => {
  const STORAGE_KEY = 'taveloop-labs-demo-requests-v1';
  const serviceNames = {
    cv: 'CV and cover letter',
    typing: 'Typing and formatting',
    design: 'Posters and logos',
    guidance: 'Government application guidance'
  };
  const statusNames = {
    new: 'New',
    triaged: 'Triaged',
    'needs-info': 'Needs information',
    quoted: 'Quoted',
    accepted: 'Accepted',
    'in-progress': 'In progress',
    completed: 'Completed',
    declined: 'Declined',
    closed: 'Closed'
  };
  const statuses = Object.keys(statusNames);
  const form = document.querySelector('#request-form');
  const serviceSelect = document.querySelector('#service');
  const guidanceFields = document.querySelector('#guidance-fields');
  const applicationType = document.querySelector('#application-type');
  const confirmation = document.querySelector('#form-confirmation');
  const dialog = document.querySelector('#desk-dialog');
  const requestList = document.querySelector('#request-list');
  const statusFilter = document.querySelector('#status-filter');
  const requestCount = document.querySelector('#request-count');

  document.querySelector('#current-year').textContent = String(new Date().getFullYear());

  function readRequests() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(data) ? data.filter(item => item && typeof item === 'object') : [];
    } catch {
      return [];
    }
  }

  function saveRequests(requests) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
      return true;
    } catch {
      return false;
    }
  }

  function makeReference() {
    const random = Math.random().toString(36).slice(2, 7).toUpperCase();
    const date = new Date().toISOString().slice(2, 10).replaceAll('-', '');
    return `TL-${date}-${random}`;
  }

  function setGuidanceFields() {
    const isGuidance = serviceSelect.value === 'guidance';
    guidanceFields.hidden = !isGuidance;
    applicationType.required = false;
    if (!isGuidance) applicationType.value = '';
  }

  serviceSelect.addEventListener('change', setGuidanceFields);

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const request = {
      id: makeReference(),
      createdAt: new Date().toISOString(),
      name: String(values.get('name') || '').trim(),
      email: String(values.get('email') || '').trim(),
      phone: String(values.get('phone') || '').trim(),
      service: String(values.get('service') || ''),
      applicationType: String(values.get('applicationType') || '').trim(),
      location: String(values.get('location') || '').trim(),
      summary: String(values.get('summary') || '').trim(),
      status: 'new',
      internalNote: '',
      updatedAt: new Date().toISOString()
    };
    const requests = readRequests();
    requests.unshift(request);
    if (!saveRequests(requests)) {
      window.alert('This browser could not save the demo request. Check local storage availability and try again.');
      return;
    }
    form.hidden = true;
    confirmation.hidden = false;
    const safeService = serviceNames[request.service] || 'your request';
    confirmation.replaceChildren();
    const mark = document.createElement('div');
    mark.className = 'ref';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = '✓';
    const title = document.createElement('h3');
    title.textContent = 'Your demo request is saved.';
    const body = document.createElement('p');
    body.textContent = `We’ve saved your request for ${safeService} in this browser. It has not been sent to Taveloop Labs.`;
    const ref = document.createElement('div');
    ref.className = 'ref';
    ref.textContent = request.id;
    const detail = document.createElement('p');
    detail.textContent = request.service === 'guidance'
      ? 'Remember: keep control of your official account and submission. Do not share passwords, PINs, or one-time codes. Any official charge is separate, and the authority decides the outcome.'
      : 'This reference is only for the local prototype. It will be visible in the request desk in this browser.';
    const reset = document.createElement('button');
    reset.className = 'btn ghost';
    reset.type = 'button';
    reset.textContent = 'Create another demo request';
    reset.addEventListener('click', resetForm);
    confirmation.append(mark, title, body, ref, detail, reset);
    title.focus?.();
  });

  function resetForm() {
    form.reset();
    form.hidden = false;
    confirmation.hidden = true;
    setGuidanceFields();
    document.querySelector('#full-name').focus();
  }

  function dateLabel(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 'Date unavailable' : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }

  function renderRequests() {
    const all = readRequests();
    const selected = statusFilter.value;
    const visible = all.filter(request => selected === 'all' || request.status === selected);
    requestCount.textContent = `${all.length} ${all.length === 1 ? 'request' : 'requests'}`;
    requestList.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-requests';
      empty.textContent = all.length ? 'No requests in this status yet.' : 'No demo requests yet. Submit the form to see one here.';
      requestList.append(empty);
      return;
    }
    visible.forEach(request => requestList.append(createRequestCard(request)));
  }

  function createRequestCard(request) {
    const card = document.createElement('article');
    card.className = 'request-item';
    const head = document.createElement('div');
    head.className = 'request-item-head';
    const titleGroup = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = `${request.name || 'Unnamed'} · ${serviceNames[request.service] || 'Service not set'}`;
    const meta = document.createElement('div');
    meta.className = 'request-meta';
    meta.textContent = `${request.id || 'No reference'} · ${dateLabel(request.createdAt)} · ${request.email || 'No email'}`;
    titleGroup.append(title, meta);
    head.append(titleGroup);
    const summary = document.createElement('p');
    summary.className = 'request-summary';
    const extra = request.service === 'guidance' && request.applicationType ? `Application type: ${request.applicationType}\n` : '';
    summary.textContent = `${extra}${request.summary || ''}`;
    const controls = document.createElement('div');
    controls.className = 'request-controls';

    const statusLabel = document.createElement('label');
    statusLabel.textContent = 'Request status';
    const statusSelect = document.createElement('select');
    statusSelect.setAttribute('aria-label', `Status for ${request.id || 'request'}`);
    statuses.forEach(status => {
      const option = document.createElement('option');
      option.value = status;
      option.textContent = statusNames[status];
      statusSelect.append(option);
    });
    statusSelect.value = statuses.includes(request.status) ? request.status : 'new';
    statusSelect.addEventListener('change', () => updateRequest(request.id, 'status', statusSelect.value));
    statusLabel.append(statusSelect);

    const noteLabel = document.createElement('label');
    noteLabel.textContent = 'Internal note · local only';
    const noteInput = document.createElement('input');
    noteInput.type = 'text';
    noteInput.maxLength = 240;
    noteInput.value = typeof request.internalNote === 'string' ? request.internalNote : '';
    noteInput.placeholder = 'Add a private prototype note';
    noteInput.setAttribute('aria-label', `Internal note for ${request.id || 'request'}`);
    noteInput.addEventListener('change', () => updateRequest(request.id, 'internalNote', noteInput.value));
    noteLabel.append(noteInput);
    controls.append(statusLabel, noteLabel);
    card.append(head, summary, controls);
    return card;
  }

  function updateRequest(id, key, value) {
    const requests = readRequests();
    const request = requests.find(item => item.id === id);
    if (!request) return;
    request[key] = value;
    request.updatedAt = new Date().toISOString();
    if (saveRequests(requests)) renderRequests();
  }

  document.querySelector('#open-desk').addEventListener('click', () => {
    renderRequests();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  });
  document.querySelector('#close-desk').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  statusFilter.addEventListener('change', renderRequests);

  document.querySelector('#export-requests').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(readRequests(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `taveloop-demo-requests-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });


  const $=id=>document.getElementById(id),all=q=>document.querySelectorAll(q),root=document.documentElement;
  function theme(t,save){t==='system'?root.removeAttribute('data-theme'):root.setAttribute('data-theme',t);all('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));if(save)try{localStorage.setItem('tl-theme',t)}catch(e){}}
  let t='system';try{t=localStorage.getItem('tl-theme')||'system'}catch(e){}
  if(t==='system')all('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));else theme(t);
  all('[data-t]').forEach(b=>b.onclick=()=>theme(b.dataset.t,true));
  const menu=$('menu'),bg=$('burger');
  function toggle(o){menu.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)}
  bg.onclick=()=>toggle(!menu.classList.contains('open'));
  all('nav a').forEach(a=>a.addEventListener('click',()=>toggle(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
  const S=[["M6 3h9l4 4v14H6zM15 3v4h4M9 13h7M9 17h5","CV and cover letter","Built around the job you want","docs","cv"],["M4 7V5h16v2M12 5v14M9 19h6","Typing and formatting","Messy pages turned into clean documents","docs","typing"],["M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h0","Posters and logos","Designs for your business or event","docs","design"],["M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18","Application guidance","eCitizen, KRA, HELB and NTSA steps explained","gov","guidance"]];
  function show(f){const g=$('grid');g.innerHTML='';S.filter(s=>f==='all'||s[3]===f).forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='svc';b.style.animationDelay=i*60+'ms';b.innerHTML=`<span class="ic"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${s[0]}"/></svg></span><b>${s[1]}</b><small>${s[2]}</small><span class="go">Request →</span>`;b.onclick=()=>{if(!$('form-confirmation').hidden)resetForm();$('service').value=s[4];setGuidanceFields();$('request').scrollIntoView();$('full-name').focus({preventScroll:true})};g.appendChild(b)})}
  all('[data-f]').forEach(b=>b.onclick=()=>{all('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));show(b.dataset.f)});show('all');
  $('tf').onsubmit=e=>{e.preventDefault();const c=$('code').value.trim().toUpperCase(),r=readRequests().find(x=>x.id===c);$('res').textContent=r?`${r.id}: ${statusNames[r.status]||'New'}`:'No request with that reference in this browser.'};
  const M=["We have your details.","Your CV is being written.","Ready to download."];let n=0;
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{n=(n+1)%3;[...$('demo').children].forEach((s,i)=>s.classList.toggle('on',i<=n));$('msg').textContent=M[n]},2200);
  const cv=$('net'),cx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,P=[];
  function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);P=Array.from({length:Math.min(70,Math.round(W*H/16000))},()=>({x:Math.random()*W,y:Math.random()*H,u:(Math.random()-.5)*.35,v:(Math.random()-.5)*.35}))}
  function draw(){cx.clearRect(0,0,W,H);cx.fillStyle=cx.strokeStyle='#3b82f6';P.forEach((a,i)=>{if(!still){a.x=(a.x+a.u+W)%W;a.y=(a.y+a.v+H)%H}cx.globalAlpha=.45;cx.beginPath();cx.arc(a.x,a.y,1.8,0,7);cx.fill();for(let j=i+1;j<P.length;j++){const b=P[j],q=Math.hypot(a.x-b.x,a.y-b.y);if(q<130){cx.globalAlpha=.22*(1-q/130);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}});if(!still)requestAnimationFrame(draw)}
  size();draw();let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw||still){lw=innerWidth;size();if(still)draw()}else size()});
})();
