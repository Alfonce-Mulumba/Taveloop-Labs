(() => {
  const STORAGE_KEY = 'taveloop-labs-demo-requests-v1';
  const serviceNames = {
    web: 'Websites & digital presence',
    tools: 'Custom business tools',
    automation: 'Workflow automation',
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
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('#primary-nav');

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
  document.querySelectorAll('[data-service]').forEach(button => {
    button.addEventListener('click', () => {
      serviceSelect.value = button.dataset.service;
      setGuidanceFields();
      document.querySelector('#request').scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => serviceSelect.focus({ preventScroll: true }), 400);
    });
  });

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
    mark.className = 'confirmation-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = '✓';
    const title = document.createElement('h3');
    title.textContent = 'Your demo request is saved.';
    const body = document.createElement('p');
    body.textContent = `We’ve saved your ${safeService.toLowerCase()} request in this browser. It has not been sent to Taveloop Labs.`;
    const ref = document.createElement('div');
    ref.className = 'reference-chip';
    ref.textContent = request.id;
    const detail = document.createElement('p');
    detail.textContent = request.service === 'guidance'
      ? 'Remember: keep control of your official account and submission. Do not share passwords, PINs, or one-time codes. Any official charge is separate, and the authority decides the outcome.'
      : 'This reference is only for the local prototype. It will be visible in the request desk in this browser.';
    const reset = document.createElement('button');
    reset.className = 'reset-form';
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

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    primaryNav.classList.toggle('is-open', !isOpen);
  });
  primaryNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    primaryNav.classList.remove('is-open');
  }));
})();

