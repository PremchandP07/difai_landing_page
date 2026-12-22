/* =========================================================
   DifAi — Interactive Workflows, Drafting Studio & UI State
   A Product by Sirah Digitals
   ========================================================= */

(() => {
  'use strict';

  /* ---------- Legal Draft Templates ---------- */
  const DRAFTS = {
    bail: {
      file: 'bail_app_ramesh_kumar_v2.dif',
      court: 'IN THE HIGH COURT OF JUDICATURE AT MADRAS',
      jurisdiction: '(Criminal Original Jurisdiction)',
      caseNo: 'Crl. O.P. No. _____ of 2026',
      petitioner: 'Ramesh Kumar',
      petitionerRole: '… Petitioner / Accused',
      respondent: 'State of Tamil Nadu',
      respondentRole: '… Respondent (Rep. by Inspector of Police)',
      headingLegacy: 'APPLICATION FOR ANTICIPATORY BAIL UNDER SECTION 438 OF THE CODE OF CRIMINAL PROCEDURE, 1973',
      headingEq: '(Corresponding to Section 482, Bharatiya Nagarik Suraksha Sanhita, 2023)',
      citation: 'REF: AIR 2024 SC 1142 · STATUTORY CHECK PASSED',
      paragraphs: [
        '1. That the Petitioner respectfully submits that he is a law-abiding citizen residing permanently at Chennai and has been falsely implicated in the present First Information Report arising out of a purely civil contractual dispute.',
        '2. That the Petitioner has deep roots in society, holds no prior criminal antecedents, and undertakes to cooperate fully with the investigating officer as and when directed by this Hon’ble Court.',
        '3. That custodial interrogation is neither warranted nor necessary as the material documents relied upon by the complainant are already in the possession of the Respondent agency.'
      ]
    },
    writ: {
      file: 'writ_petition_srinivasan_226.dif',
      court: 'IN THE HIGH COURT OF JUDICATURE AT MADRAS',
      jurisdiction: '(Special Original Jurisdiction · Division Bench)',
      caseNo: 'W.P. No. 14892 of 2026',
      petitioner: 'K. Srinivasan',
      petitionerRole: '… Petitioner',
      respondent: 'The State of Tamil Nadu & Ors.',
      respondentRole: '… Respondents',
      headingLegacy: 'WRIT PETITION UNDER ARTICLE 226 OF THE CONSTITUTION OF INDIA',
      headingEq: '(Seeking a Writ of Certiorarified Mandamus · Calling for records)',
      citation: 'REF: CONSTITUTION OF INDIA, ART. 226 · NATURAL JUSTICE REVIEW',
      paragraphs: [
        '1. That the Petitioner invokes the extraordinary writ jurisdiction of this Hon’ble Court assailing the impugned order passed without issuing prior show-cause notice or affording an opportunity of personal hearing.',
        '2. That the impugned action is arbitrary, ultra vires the parent statute, and violative of Articles 14 and 19(1)(g) of the Constitution of India.',
        '3. That the Petitioner has no equally efficacious alternative statutory remedy available in the peculiar facts and circumstances of the present case.'
      ]
    },
    motion: {
      file: 'notice_of_motion_sterling_infra.dif',
      court: 'IN THE COMMERCIAL COURT NO. 4',
      jurisdiction: '(Commercial Division · Interim Relief)',
      caseNo: 'Comm. Suit No. 304 of 2026',
      petitioner: 'M/S Sterling Infra Pvt. Ltd.',
      petitionerRole: '… Plaintiff / Applicant',
      respondent: 'Union of India & Anr.',
      respondentRole: '… Defendants / Respondents',
      headingLegacy: 'NOTICE OF MOTION FOR AD-INTERIM RELIEF UNDER ORDER XXXIX RULES 1 & 2 CPC',
      headingEq: '(Read with Section 151 CPC & Commercial Courts Act, 2015)',
      citation: 'REF: ORDER XXXIX R.1 & 2 CPC · BALANCE OF CONVENIENCE SET',
      paragraphs: [
        '1. TAKE NOTICE that the Plaintiff above named will move this Hon’ble Court for an urgent order restraining the Respondents from invoking the performance bank guarantee pending adjudication of the underlying dispute.',
        '2. The Plaintiff has established a strong prima facie case on record through contemporaneous project completion certificates and undisputed milestone correspondence.',
        '3. The balance of convenience lies wholly in favour of granting interim protection; refusal thereof would occasion irreparable commercial injury.'
      ]
    },
    notice: {
      file: 'legal_notice_sec138_ni_act.dif',
      court: 'ADVOCATE CHAMBER · STATUTORY DEMAND NOTICE',
      jurisdiction: '(By Registered Post A.D. & Email)',
      caseNo: 'Ref: DIF / LN / 2026 / 0419',
      petitioner: 'Our Client (Payee)',
      petitionerRole: '… Through Counsel',
      respondent: 'The Authorized Signatory (Drawer)',
      respondentRole: '… Addressee',
      headingLegacy: 'STATUTORY DEMAND NOTICE UNDER SECTION 138(b) OF THE NEGOTIABLE INSTRUMENTS ACT, 1881',
      headingEq: '(15-Day Statutory Payment Period from Date of Receipt)',
      citation: 'REF: SEC. 138 & 141 NI ACT, 1881 · LIMITATION TRACKED',
      paragraphs: [
        '1. Under instructions from our Client, we hereby issue this statutory demand notice regarding the dishonour of the cheque issued toward discharge of a legally enforceable debt and liability.',
        '2. The said instrument was returned unpaid by the banker with the memo endorsing insufficient funds, which fact was intimated within the statutory presentation window.',
        '3. You are hereby called upon to remit the cheque amount in full within fifteen (15) days from the receipt of this notice, failing which appropriate criminal proceedings shall be initiated.'
      ]
    }
  };

  const CLAUSES = {
    jurisdiction: 'Jurisdiction: That the cause of action arose substantially within the territorial jurisdiction of this Hon’ble Court, and therefore this Hon’ble Court is competent to entertain and adjudicate the present proceeding.',
    limitation: 'Limitation: That the present application / petition is filed well within the statutory period of limitation prescribed under law, and no unexplained delay is attributable to the Applicant.',
    prayer: 'Interim Prayer: Pending final disposal of the main proceeding, it is humbly prayed that this Hon’ble Court be pleased to grant an ad-interim order protecting the status quo in the interest of justice.',
    verification: 'Verification: Verified at Chennai on this 22nd day of December, 2026 that the contents of paragraphs 1 to 3 above are true to my knowledge and legal advice believed to be true.'
  };

  /* ---------- Cause List & Cases Data ---------- */
  const CASES = [
    {
      docket: 'CRL.OP 8821/26',
      title: 'State vs. Ramesh Kumar',
      subtitle: 'Anticipatory Bail · Sec 438 CrPC / §482 BNSS',
      forum: 'High Court',
      courtName: 'High Court of Madras',
      nextDate: '24 Dec 2026',
      stage: 'Draft #2 Ready',
      bench: 'Single Bench · Court Hall 09',
      counsel: 'Adv. K. Meenakshi',
      note: 'Final citation cross-check completed (AIR 2024 SC 1142). Awaiting signed vakalatnama scan from client before e-filing.'
    },
    {
      docket: 'WP 14892/26',
      title: 'K. Srinivasan vs. State of Tamil Nadu',
      subtitle: 'Civil Writ Petition · Article 226',
      forum: 'High Court',
      courtName: 'Madras High Court',
      nextDate: '29 Dec 2026',
      stage: 'Admission List',
      bench: 'Division Bench · Court Hall 02',
      counsel: 'Adv. S. Arvind',
      note: 'Impugned order annexed as P-3. Prepare brief 2-page note on violation of audi alteram partem for admission hearing.'
    },
    {
      docket: 'COMM 304/26',
      title: 'M/S Sterling Infra vs. Union of India',
      subtitle: 'Notice of Motion · Interim Relief',
      forum: 'Commercial',
      courtName: 'Commercial Court No. 4',
      nextDate: '06 Jan 2027',
      stage: 'Urgent Motion',
      bench: 'Commercial Division',
      counsel: 'Adv. K. Meenakshi',
      note: 'Bank guarantee correspondence compiled chronologically. Confirm caveats filed by respondent ministry before mention.'
    },
    {
      docket: 'SLP(C) 2210/26',
      title: 'Arunachalam Exports vs. Asst. Commissioner',
      subtitle: 'Special Leave Petition · Article 136',
      forum: 'Supreme Court',
      courtName: 'Supreme Court of India',
      nextDate: '12 Jan 2027',
      stage: 'Notice Issued',
      bench: 'Bench II · New Delhi',
      counsel: 'AoR V. Raghavan',
      note: 'Counter-affidavit awaited within four weeks. Coordinate with briefing counsel in Chennai for convenience compilation.'
    },
    {
      docket: 'CS(COMM) 91/26',
      title: 'Deccan Logistics vs. Port Logistics Ltd.',
      subtitle: 'Arbitral Award Challenge · Sec 34',
      forum: 'Commercial',
      courtName: 'Bombay High Court (Comm.)',
      nextDate: '18 Jan 2027',
      stage: 'Arguments',
      bench: 'Single Bench · Court Hall 14',
      counsel: 'Adv. N. Deshmukh',
      note: 'Written submissions capped at 10 pages per direction dated 04.12.2026. Finalize interest computation table.'
    }
  ];

  /* ---------- Utility Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* ---------- Header Scroll & Active Nav Pill ---------- */
  const siteHeader = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.pill-nav .nav-link'));
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0.1, 0.3, 0.6] }
    );
    sections.forEach(sec => spy.observe(sec));
  }

  /* ---------- Scroll Reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(el => revealObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- Mobile Menu ---------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* ---------- Subtle Scales of Justice Blueprint Balance ---------- */
  const heroSection = document.getElementById('home');
  const scalesGroup = document.getElementById('scalesGroup');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroSection && scalesGroup && !prefersReduced) {
    heroSection.addEventListener('mousemove', e => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const tilt = (nx * 1.4).toFixed(2);
      scalesGroup.style.transform = `rotate(${tilt}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      scalesGroup.style.transform = 'rotate(0deg)';
    });
  }

  /* ---------- Drafting Studio Renderer ---------- */
  let currentDraftKey = 'bail';
  let statuteMode = 'both';
  const activeClauses = new Set();

  const editorFileName = document.getElementById('editorFileName');
  const draftCourt = document.getElementById('draftCourt');
  const draftJurisdiction = document.getElementById('draftJurisdiction');
  const draftCaseNo = document.getElementById('draftCaseNo');
  const draftPetitioner = document.getElementById('draftPetitioner');
  const draftRespondent = document.getElementById('draftRespondent');
  const draftHeading = document.getElementById('draftHeading');
  const draftBody = document.getElementById('draftBody');
  const draftCitationRef = document.getElementById('draftCitationRef');
  const insertedClausesEl = document.getElementById('insertedClauses');

  function renderDraft(key) {
    const draft = DRAFTS[key];
    if (!draft || !draftBody) return;
    currentDraftKey = key;

    editorFileName.textContent = draft.file;
    draftCourt.textContent = draft.court;
    draftJurisdiction.textContent = draft.jurisdiction;
    draftCaseNo.textContent = draft.caseNo;
    draftPetitioner.textContent = draft.petitioner;
    draftRespondent.textContent = draft.respondent;
    draftCitationRef.textContent = draft.citation;

    draftHeading.textContent = draft.headingLegacy;
    if (statuteMode === 'both') {
      const eq = document.createElement('span');
      eq.className = 'statute-eq';
      eq.textContent = draft.headingEq;
      draftHeading.appendChild(eq);
    }

    draftBody.innerHTML = '';
    draft.paragraphs.forEach(text => {
      const p = document.createElement('p');
      p.textContent = text;
      draftBody.appendChild(p);
    });

    document.querySelectorAll('.template-item').forEach(btn => {
      const isMatch = btn.dataset.template === key;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    document.querySelectorAll('.doc-card').forEach(card => {
      card.classList.toggle('is-active', card.dataset.draftKey === key);
    });

    renderClauses();
  }

  function renderClauses() {
    if (!insertedClausesEl) return;
    insertedClausesEl.innerHTML = '';
    activeClauses.forEach(key => {
      const div = document.createElement('div');
      div.className = 'inserted-clause';
      div.textContent = CLAUSES[key];
      insertedClausesEl.appendChild(div);
    });

    document.querySelectorAll('.clause-chip').forEach(chip => {
      chip.classList.toggle('inserted', activeClauses.has(chip.dataset.clause));
    });
  }

  document.querySelectorAll('.template-item').forEach(btn => {
    btn.addEventListener('click', () => renderDraft(btn.dataset.template));
  });

  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      statuteMode = btn.dataset.statute;
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderDraft(currentDraftKey);
    });
  });

  document.querySelectorAll('.clause-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.dataset.clause;
      if (activeClauses.has(key)) {
        activeClauses.delete(key);
        showToast('CLAUSE REMOVED');
      } else {
        activeClauses.add(key);
        showToast('CLAUSE INSERTED INTO DRAFT');
      }
      renderClauses();
    });
  });

  /* Hero Floating Case Cards & Drafting Assistant Tooltip Actions */
  document.querySelectorAll('.doc-card').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.draftKey;
      renderDraft(key);
      // On touch/narrow screens toggle Drafting Assistant for Bail card
      if (card.classList.contains('doc-card-bail') && window.innerWidth < 1180) {
        card.closest('.slot-top-left')?.classList.toggle('is-open');
        return;
      }
      document.getElementById('drafting')?.scrollIntoView({ behavior: 'smooth' });
      showToast('OPENED IN DRAFTING STUDIO');
    });

    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        renderDraft(card.dataset.draftKey);
        document.getElementById('drafting')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  document.querySelectorAll('[data-card-action]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const action = btn.dataset.cardAction;
      const key = btn.dataset.draftKey || 'bail';
      renderDraft(key);

      if (action === 'export') {
        showToast('PREPARING FILING-READY PDF…');
        setTimeout(() => window.print(), 320);
        return;
      }
      if (action === 'citations') {
        document.getElementById('drafting')?.scrollIntoView({ behavior: 'smooth' });
        const badge = document.getElementById('citationBadge');
        if (badge) {
          badge.style.background = '#FFFFFF';
          badge.style.color = '#0A0A0A';
          setTimeout(() => {
            badge.style.background = '';
            badge.style.color = '';
          }, 1600);
        }
        showToast('VERIFIED: AIR 2024 SC · BNSS §482 SYNCED');
        return;
      }
      document.getElementById('drafting')?.scrollIntoView({ behavior: 'smooth' });
      showToast('OPENED SEC 438 CrPC DRAFT IN STUDIO');
    });
  });

  /* Copy & Export Buttons in Studio */
  const copyDraftBtn = document.getElementById('copyDraftBtn');
  if (copyDraftBtn) {
    copyDraftBtn.addEventListener('click', async () => {
      const draft = DRAFTS[currentDraftKey];
      const extra = Array.from(activeClauses).map(k => CLAUSES[k]).join('\n\n');
      const fullText = [
        draft.court,
        draft.jurisdiction,
        draft.caseNo,
        `${draft.petitioner} vs. ${draft.respondent}`,
        '',
        draft.headingLegacy,
        statuteMode === 'both' ? draft.headingEq : '',
        '',
        ...draft.paragraphs,
        extra
      ].filter(Boolean).join('\n');

      try {
        await navigator.clipboard.writeText(fullText);
        showToast('PLEADING COPIED TO CLIPBOARD');
      } catch {
        showToast('COPY READY · SELECT TEXT TO COPY');
      }
    });
  }

  const exportPdfBtn = document.getElementById('exportPdfBtn');
  if (exportPdfBtn) {
    exportPdfBtn.addEventListener('click', () => {
      showToast('OPENING PRINT / PDF EXPORT');
      setTimeout(() => window.print(), 280);
    });
  }

  /* ---------- Cases & Cause List Table + Inspector ---------- */
  const tableBody = document.getElementById('casesTableBody');
  const inspector = document.getElementById('caseInspector');
  const caseSearch = document.getElementById('caseSearch');
  let activeForum = 'all';
  let selectedDocket = CASES[0].docket;

  function renderInspector(c) {
    if (!inspector) return;
    if (!c) {
      inspector.innerHTML = '<div class="empty-state">Select a matter to view its brief summary.</div>';
      return;
    }
    inspector.innerHTML = `
      <div class="inspector-eyebrow mono">${c.docket}</div>
      <h3 class="inspector-title">${c.title}</h3>
      <div class="inspector-kv">
        <div class="kv-row"><span>Court</span><span>${c.courtName}</span></div>
        <div class="kv-row"><span>Bench</span><span>${c.bench}</span></div>
        <div class="kv-row"><span>Next Hearing</span><span class="mono">${c.nextDate}</span></div>
        <div class="kv-row"><span>Stage</span><span class="mono">${c.stage}</span></div>
        <div class="kv-row"><span>Counsel</span><span>${c.counsel}</span></div>
      </div>
      <p class="inspector-note">${c.note}</p>
      <button type="button" class="btn-outline btn-full" id="inspectorOpenDraft">Open Matter Draft</button>
    `;

    inspector.querySelector('#inspectorOpenDraft')?.addEventListener('click', () => {
      const targetKey = c.docket.startsWith('CRL') ? 'bail'
        : c.docket.startsWith('WP') ? 'writ'
        : 'motion';
      renderDraft(targetKey);
      document.getElementById('drafting')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`LOADED ${c.docket} IN STUDIO`);
    });
  }

  function renderCases() {
    if (!tableBody) return;
    const query = (caseSearch?.value || '').trim().toLowerCase();
    const filtered = CASES.filter(c => {
      const matchesForum = activeForum === 'all' || c.forum === activeForum;
      const matchesQuery = !query || [c.docket, c.title, c.subtitle, c.courtName, c.stage]
        .join(' ')
        .toLowerCase()
        .includes(query);
      return matchesForum && matchesQuery;
    });

    if (!filtered.length) {
      tableBody.innerHTML = '<tr><td colspan="5" class="empty-state">No matters match this filter.</td></tr>';
      renderInspector(null);
      return;
    }

    if (!filtered.some(c => c.docket === selectedDocket)) {
      selectedDocket = filtered[0].docket;
    }

    tableBody.innerHTML = filtered.map(c => `
      <tr class="${c.docket === selectedDocket ? 'selected' : ''}" data-docket="${c.docket}">
        <td class="mono" style="font-size: 11px; color: #CFCFCF; white-space: nowrap;">${c.docket}</td>
        <td>
          <span class="matter-cell-title">${c.title}</span>
          <span class="matter-cell-sub">${c.subtitle}</span>
        </td>
        <td>${c.courtName}</td>
        <td class="mono" style="font-size: 11.5px; white-space: nowrap;">${c.nextDate}</td>
        <td><span class="stage-pill">${c.stage}</span></td>
      </tr>
    `).join('');

    tableBody.querySelectorAll('tr[data-docket]').forEach(row => {
      row.addEventListener('click', () => {
        selectedDocket = row.dataset.docket;
        renderCases();
      });
    });

    renderInspector(filtered.find(c => c.docket === selectedDocket));
  }

  caseSearch?.addEventListener('input', renderCases);
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      activeForum = pill.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === pill));
      renderCases();
    });
  });

  /* ---------- Pricing Billing Toggle ---------- */
  document.querySelectorAll('.bill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing;
      document.querySelectorAll('.bill-btn').forEach(b => b.classList.toggle('active', b === btn));

      document.querySelectorAll('.price-card .amount').forEach(el => {
        el.textContent = mode === 'annual' ? el.dataset.annual : el.dataset.monthly;
      });

      document.querySelectorAll('.price-note').forEach(note => {
        if (!note.dataset.defaultText) note.dataset.defaultText = note.textContent;
        note.textContent = mode === 'annual' && note.dataset.annualNote
          ? note.dataset.annualNote
          : note.dataset.defaultText;
      });
    });
  });

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-question');
    const a = item.querySelector('.faq-answer');
    if (!q || !a) return;

    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        const otherAns = other.querySelector('.faq-answer');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
        a.style.maxHeight = `${a.scrollHeight}px`;
      }
    });
  });

  /* ---------- Modal System (Sign in / Get Started / Demo) ---------- */
  const backdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalSub = document.getElementById('modalSub');
  const modalForm = document.getElementById('modalForm');
  const modalSubmit = document.getElementById('modalSubmit');
  const modalSuccess = document.getElementById('modalSuccess');
  const successHeading = document.getElementById('successHeading');
  const successMessage = document.getElementById('successMessage');
  const modalDoneBtn = document.getElementById('modalDoneBtn');

  const nameField = document.getElementById('nameField');
  const courtField = document.getElementById('courtField');
  const passwordField = document.getElementById('passwordField');
  const planField = document.getElementById('planField');
  const inputPlan = document.getElementById('inputPlan');
  const inputEmail = document.getElementById('inputEmail');

  let currentModalMode = 'getstarted';

  function openModal(mode, planLabel) {
    if (!backdrop) return;
    currentModalMode = mode;
    modalForm.hidden = false;
    modalSuccess.hidden = true;
    modalForm.reset();

    if (mode === 'signin') {
      modalEyebrow.textContent = 'RETURNING ADVOCATE';
      modalTitle.textContent = 'Sign in to DifAi';
      modalSub.textContent = 'Access your encrypted chamber briefs and cause list.';
      nameField.hidden = true;
      courtField.hidden = true;
      planField.hidden = true;
      passwordField.hidden = false;
      modalSubmit.textContent = 'Sign in';
    } else if (mode === 'demo') {
      modalEyebrow.textContent = 'CHAMBER WALKTHROUGH';
      modalTitle.textContent = 'Book a Live Demo';
      modalSub.textContent = 'A 20-minute walkthrough tailored to your court and drafting templates.';
      nameField.hidden = false;
      courtField.hidden = false;
      planField.hidden = true;
      passwordField.hidden = true;
      modalSubmit.textContent = 'Schedule Demo';
    } else {
      modalEyebrow.textContent = '14-DAY FREE TRIAL · NO CARD';
      modalTitle.textContent = 'Get Started with DifAi';
      modalSub.textContent = 'Set up your Indian advocate workspace in under two minutes.';
      nameField.hidden = false;
      courtField.hidden = false;
      planField.hidden = false;
      passwordField.hidden = true;
      inputPlan.value = planLabel || 'Solo Advocate — ₹699/mo + GST';
      modalSubmit.textContent = 'Start Free Trial';
    }

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => inputEmail?.focus(), 60);
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      openModal(trigger.dataset.openModal, trigger.dataset.plan);
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalDoneBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', e => {
    if (e.target === backdrop) closeModal();
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop && !backdrop.hidden) closeModal();
  });

  modalForm?.addEventListener('submit', e => {
    e.preventDefault();
    const email = inputEmail?.value.trim() || 'your email';

    modalForm.hidden = true;
    modalSuccess.hidden = false;

    if (currentModalMode === 'signin') {
      successHeading.textContent = 'Sign-in link dispatched.';
      successMessage.textContent = `This static preview does not connect to a live auth server yet. A real workspace would authenticate ${email}.`;
    } else if (currentModalMode === 'demo') {
      successHeading.textContent = 'Demo request logged.';
      successMessage.textContent = `Thank you — our Sirah Digitals team will reach out to ${email} to confirm your chamber walkthrough.`;
    } else {
      successHeading.textContent = 'Chamber workspace reserved.';
      successMessage.textContent = `Onboarding details for ${inputPlan.value} will be sent to ${email} once connected to your backend.`;
    }
  });

  /* ---------- Initial Hydration ---------- */
  renderDraft('bail');
  renderCases();
})();
