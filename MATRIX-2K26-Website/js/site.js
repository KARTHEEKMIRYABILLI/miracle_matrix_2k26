(() => {
  const culturalEvents = [
    { id: 'campus-celebrations', name: 'Campus Celebrations', category: 'cultural', subCategory: 'cultural', teamSize: 'Open to all', price: 'Details to be announced', description: 'Join the campus celebrations, including the Flash Mob and Banner Launch.', registrationLink: '#', day: '28' },
    { id: 'flash-mob', name: 'Flash Mob', category: 'cultural', subCategory: 'cultural', teamSize: 'Details to be announced', price: 'Details to be announced', description: 'A campus-wide dance performance during Traditional Day.', registrationLink: '#', day: '28' },
    { id: 'banner-launch', name: 'Banner Launch', category: 'cultural', subCategory: 'cultural', teamSize: 'Open to all', price: 'Details to be announced', description: 'The festival banner launch on the opening day.', registrationLink: '#', day: '28' },
    { id: 'live-music-concert', name: 'Live Music Concert', category: 'cultural', subCategory: 'cultural', teamSize: 'Open to all', price: 'Details to be announced', description: 'Live music at Miracle City on 29 December, 4:30–7:00 PM. Artist details have not been announced.', registrationLink: '#', day: '29' },
    { id: 'classical-performance', name: 'Classical Performance', category: 'cultural', subCategory: 'cultural', teamSize: 'Details to be announced', price: '₹100 solo / ₹200 group', description: 'Inter-college classical performance on Cultural Day.', registrationLink: '#', day: '30' },
    { id: 'stage-performances', name: 'Stage Performances', category: 'cultural', subCategory: 'cultural', teamSize: 'Details to be announced', price: '₹100 solo / ₹200 group', description: 'Inter-college stage performances on Cultural Day.', registrationLink: '#', day: '30' },
    { id: 'singing', name: 'Singing', category: 'cultural', subCategory: 'cultural', teamSize: 'Solo or group', price: '₹100 solo / ₹200 group', description: 'Inter-college singing event on Cultural Day.', registrationLink: '#', day: '30' },
    { id: 'skits', name: 'Skits', category: 'cultural', subCategory: 'cultural', teamSize: 'Solo or group', price: '₹100 solo / ₹200 group', description: 'Inter-college skit performances on Cultural Day.', registrationLink: '#', day: '30' }
  ];

  const dayForEvent = (event) => {
    if (event.day) return String(event.day);
    if (event.category === 'technical') return '29';
    if (event.category === 'sports') return 'tba';
    return 'tba';
  };
  const allEvents = [...eventsData, ...culturalEvents];
  const cardText = (text) => String(text || '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const eventGrid = document.querySelector('#event-grid');

  if (eventGrid) {
    const tabs = [...document.querySelectorAll('.category-tab')];
    const dayFilter = document.querySelector('#day-filter');
    const deptFilter = document.querySelector('#dept-filter');
    const search = document.querySelector('#event-search');
    let category = document.body.dataset.category || 'all';
    const renderEvents = () => {
      const query = search.value.trim().toLowerCase();
      const visible = allEvents.filter((event) => {
        const dept = String(event.subCategory || 'general').toLowerCase();
        const matchesDept = deptFilter.value === 'all' || dept === deptFilter.value || (deptFilter.value === 'general' && !['boys', 'girls', 'open'].includes(dept)) || (deptFilter.value === 'sports' && event.category === 'sports') || (deptFilter.value === 'cultural' && event.category === 'cultural');
        const haystack = `${event.name} ${event.description} ${event.eligibleBranches || ''}`.toLowerCase();
        return (category === 'all' || event.category === category) && (dayFilter.value === 'all' || dayForEvent(event) === dayFilter.value) && matchesDept && haystack.includes(query);
      });
      eventGrid.innerHTML = visible.map((event) => {
        const eventDay = dayForEvent(event);
        const dayLabel = eventDay === 'tba' ? 'DAY TBA' : `${eventDay} DEC`;
        const dept = event.eligibleBranches || (event.category === 'sports' ? `Sports · ${event.subCategory || 'Open'}` : event.category === 'cultural' ? 'Cultural' : 'All branches');
        return `<article class="event-card" tabindex="0" role="button" data-event-id="${cardText(event.id)}" aria-label="View details for ${cardText(event.name)}"><div class="event-card-top"><span>${cardText(event.category)}</span><span>${dayLabel}</span></div><h3>${cardText(event.name)}</h3><p class="event-card-description">${cardText(event.description)}</p><div class="event-card-bottom"><span>${cardText(event.teamSize || event.participation || 'Details TBA')}</span><b>${cardText(event.price || 'Fee details TBA')}</b></div><span class="event-open" aria-hidden="true">↗</span><span class="sr-only">${cardText(dept)}</span></article>`;
      }).join('');
      document.querySelector('#event-count').textContent = `${visible.length} ${visible.length === 1 ? 'event' : 'events'} listed`;
      document.querySelector('#event-empty').hidden = visible.length > 0;
    };
    tabs.forEach((tab) => tab.addEventListener('click', () => {
      category = tab.dataset.category;
      tabs.forEach((item) => { const selected = item === tab; item.classList.toggle('is-active', selected); item.setAttribute('aria-selected', String(selected)); });
      renderEvents();
    }));
    tabs.forEach((tab) => { const selected = tab.dataset.category === category; tab.classList.toggle('is-active', selected); tab.setAttribute('aria-selected', String(selected)); });
    [dayFilter, deptFilter].forEach((select) => select.addEventListener('change', renderEvents));
    search.addEventListener('input', renderEvents);

    const dialog = document.querySelector('#event-dialog');
    const openEvent = (id) => {
      const event = allEvents.find((item) => String(item.id) === id);
      if (!event) return;
      document.querySelector('#dialog-category').textContent = `${event.category} · ${dayForEvent(event) === 'tba' ? 'Schedule to be announced' : `${dayForEvent(event)} December 2026`}`;
      document.querySelector('#dialog-title').textContent = event.name;
      document.querySelector('#dialog-description').textContent = event.description;
      const facts = [
        ['Team / format', event.teamSize || event.participation || 'See event details'],
        ['Fee', event.price || 'Details to be announced'],
        ['Eligibility', event.eligibleBranches || (event.category === 'sports' ? `Sports · ${event.subCategory || 'Open'}` : event.category === 'cultural' ? 'Cultural' : 'All branches')],
        ['Day', dayForEvent(event) === 'tba' ? 'To be announced' : `${dayForEvent(event)} December`]
      ];
      document.querySelector('#dialog-facts').innerHTML = facts.map(([term, value]) => `<div><dt>${cardText(term)}</dt><dd>${cardText(value)}</dd></div>`).join('');
      const actions = document.querySelector('#dialog-actions');
      if (event.registrationLink && event.registrationLink !== '#') {
        actions.innerHTML = `<a class="button button-gold" href="${cardText(event.registrationLink)}" target="_blank" rel="noopener noreferrer">${cardText(event.buttonText || 'Register')} <span aria-hidden="true">↗</span></a>`;
      } else {
        actions.innerHTML = '<span class="dialog-unavailable">Registration details will be shared by the organisers.</span>';
      }
      dialog.showModal();
    };
    eventGrid.addEventListener('click', (event) => {
      const card = event.target.closest('[data-event-id]');
      if (card) openEvent(card.dataset.eventId);
    });
    eventGrid.addEventListener('keydown', (event) => {
      const card = event.target.closest('[data-event-id]');
      if (card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openEvent(card.dataset.eventId); }
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    renderEvents();
  }

  const schedule = {
    '28': [
      ['10:30 AM', 'Moto Expo', 'Traditional Day'],
      ['12:30 PM', 'Lunch', ''],
      ['02:30 PM', 'Flash Mob', ''],
      ['03:30 PM', 'Banner Launch', '']
    ],
    '29': [
      ['09:30 AM', 'Inauguration', 'Technical Day'],
      ['10:30 AM–12:00 PM', 'Technical events & tech talks · Phase 1', ''],
      ['12:00 PM', 'Lunch', ''],
      ['01:00–04:30 PM', 'Technical events & tech talks · Phase 2', ''],
      ['04:30–07:00 PM', 'Live Music Concert', 'Artist details to be announced']
    ],
    '30': [
      ['Morning', 'Reel shows', 'Cultural Day'],
      ['12:00 PM', 'Lunch', ''],
      ['02:00–07:00 PM', 'Cultural performances', 'Classical performance, stage performances, singing and skits']
    ]
  };
  const timeline = document.querySelector('#timeline');
  if (timeline) {
    const scheduleTabs = [...document.querySelectorAll('.schedule-tab')];
    const festNow = new Date();
    const festStart = new Date(2026, 11, 28);
    const festEnd = new Date(2026, 11, 31);
    const today = festNow >= festStart && festNow < festEnd ? String(festNow.getDate()) : '';
    const renderDay = (day) => {
      timeline.innerHTML = schedule[day].map(([time, title, note]) => `<div class="timeline-row"><time>${time}</time><p>${title}${note ? `<span>${note}</span>` : ''}</p></div>`).join('');
      timeline.insertAdjacentHTML('beforeend', '<p class="schedule-note">Times and programme information shown from the current fest schedule.</p>');
      scheduleTabs.forEach((tab) => { const selected = tab.dataset.schedule === day; tab.classList.toggle('is-active', selected); tab.setAttribute('aria-selected', String(selected)); });
    };
    scheduleTabs.forEach((tab) => tab.addEventListener('click', () => renderDay(tab.dataset.schedule)));
    renderDay(today && schedule[today] ? today : '28');
  }

  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  if (header && hero && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => header.classList.toggle('is-sticky', !entry.isIntersecting), { threshold: 0 });
    observer.observe(hero);
  }
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) { menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open navigation'); nav.classList.remove('is-open'); }
    });
  }
  const meter = document.querySelector('.scroll-meter span');
  if (meter) {
    let ticking = false;
    const updateMeter = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      meter.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateMeter); ticking = true; } }, { passive: true });
    updateMeter();
  }
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    reveals.forEach((element) => revealObserver.observe(element));
  } else reveals.forEach((element) => element.classList.add('is-visible'));

  const countdowns = document.querySelectorAll('[data-countdown]');
  if (countdowns.length) {
    const start = new Date('2026-12-28T10:30:00+05:30').getTime();
    const updateCountdown = () => {
      const remaining = Math.max(0, start - Date.now());
      const values = {
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining % 86400000) / 3600000),
        minutes: Math.floor((remaining % 3600000) / 60000),
        seconds: Math.floor((remaining % 60000) / 1000)
      };
      countdowns.forEach((clock) => Object.entries(values).forEach(([key, value]) => {
        const part = clock.querySelector(`[data-${key}]`);
        if (part) part.textContent = String(value).padStart(key === 'days' ? 1 : 2, '0');
      }));
    };
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }
})();
