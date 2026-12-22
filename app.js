/* ==========================================================================
   DifAi — Interactive Showcase & Chamber Trial Logic
   Zero dependencies • Accessible keyboard & ARIA support
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Legal Draft Templates (Indian-format showcase data)
     ------------------------------------------------------------------------ */
  const TEMPLATES = {
    bail: {
      tabId: 'tab-bail',
      courtHeader: 'IN THE HIGH COURT OF JUDICATURE AT MADRAS\n(Criminal Miscellaneous Jurisdiction)',
      caseNo: 'Crl. O.P. No. 14288 of 2026',
      petitioner: 'Ramesh Kumar, S/o V. Subramanian',
      respondent: 'State, rep. by The Inspector of Police, Central Crime Branch',
      subject: 'Application for Anticipatory Bail under Section 482 BNSS (Sec. 438 CrPC)',
      citationPill: 'Verified: AIR 2024 SC 1142',
      tags: ['BNSS §482', 'CrPC §438', 'High Court'],
      readiness: 98,
      statusText: '98% Ready • Auto-Drafting Complete',
      forum: 'High Court',
      statute: 'BNSS §482 / CrPC §438',
      body:
        '1. The Petitioner respectfully submits that he is innocent of the offences alleged in Crime No. 214 of 2026 and has been falsely implicated following a commercial dispute that is predominantly civil in nature.\n\n' +
        '2. The Petitioner holds deep roots in society, is a permanent resident within the jurisdiction of this Hon’ble Court, and has fully cooperated with prior notices issued by the investigating agency. No custodial interrogation is warranted as the relevant documents are already in the custody of the Respondent.\n\n' +
        '3. Reliance is placed on the settled principles governing pre-arrest bail (AIR 2024 SC 1142), affirming that personal liberty shall not be curtailed where the Applicant undertakes to abide by conditions imposed under law.',
      citations: [
        {
          ref: 'AIR 2024 SC 1142',
          caseName: 'Principles on Anticipatory Bail & Personal Liberty',
          court: 'Supreme Court of India • Sample Verified Citation',
          ratio: 'Reiterates that arrest should be the exception where documentary evidence is secured and the applicant cooperates with investigation.'
        },
        {
          ref: 'BNSS §482 / CrPC §438',
          caseName: 'Direction for Grant of Bail to Person Apprehending Arrest',
          court: 'Central Statute Mapping • Parallel Provision',
          ratio: 'Maps legacy Section 438 of the Code of Criminal Procedure, 1973 to Section 482 of the Bharatiya Nagarik Suraksha Sanhita, 2023.'
        },
        {
          ref: 'Constitution Art. 21',
          caseName: 'Protection of Life and Personal Liberty',
          court: 'Constitutional Mandate',
          ratio: 'Anchors procedural fairness and proportionality in matters impacting pre-trial deprivation of liberty.'
        }
      ]
    },
    writ: {
      tabId: 'tab-writ',
      courtHeader: 'IN THE HIGH COURT OF JUDICATURE AT MADRAS\n(Special Original Jurisdiction)',
      caseNo: 'W.P. No. 28904 of 2026',
      petitioner: 'K. Srinivasan, Proprietor — Cauvery Exports',
      respondent: 'State of Tamil Nadu & The Commissioner of Commercial Taxes',
      subject: 'Writ Petition under Article 226 of the Constitution of India for Mandamus',
      citationPill: 'Verified: (2023) 14 SCC 421',
      tags: ['Article 226', 'CGST Act §54', 'High Court'],
      readiness: 96,
      statusText: '96% Ready • Auto-Drafting Complete',
      forum: 'High Court',
      statute: 'Constitution Art. 226',
      body:
        '1. The Petitioner invokes the extraordinary jurisdiction of this Hon’ble Court under Article 226 seeking a Writ of Mandamus directing the Respondents to process the uncontested statutory refund claim pending beyond the prescribed timeline.\n\n' +
        '2. Despite repeated written representations accompanied by audited reconciliation statements and GSTR-2B filings, no reasoned order has been passed, resulting in severe working-capital prejudice to the Petitioner.\n\n' +
        '3. Where statutory authorities fail to act within the mandatory timeframe, judicial review is maintainable notwithstanding an alternate remedy, consistent with settled constitutional precedent.',
      citations: [
        {
          ref: '(2023) 14 SCC 421',
          caseName: 'Maintainability of Writ for Statutory Refund Delays',
          court: 'Supreme Court of India • Sample Verified Citation',
          ratio: 'Confirms writ jurisdiction is exercisable where statutory authorities withhold reasoned adjudication beyond prescribed periods.'
        },
        {
          ref: 'Constitution Art. 226',
          caseName: 'Power of High Courts to Issue Certain Writs',
          court: 'Constitutional Provision',
          ratio: 'Empowers High Courts to enforce fundamental and legal rights through mandamus, certiorari, or prohibition.'
        },
        {
          ref: 'CGST Act §54(7)',
          caseName: 'Time Limit for Issuance of Refund Order',
          court: 'Central Goods & Services Tax Act, 2017',
          ratio: 'Requires the proper officer to pass an order within sixty days from receipt of a complete refund application.'
        }
      ]
    },
    motion: {
      tabId: 'tab-motion',
      courtHeader: 'IN THE HIGH COURT OF JUDICATURE AT BOMBAY\n(Ordinary Original Civil Jurisdiction)',
      caseNo: 'Notice of Motion (L) No. 9812 of 2026 in Comm. Suit No. 412 of 2026',
      petitioner: 'Sterling Infra Developers Pvt. Ltd.',
      respondent: 'Union of India & Anr.',
      subject: 'Notice of Motion for Urgent Ad-Interim Injunctive Relief',
      citationPill: 'Verified: 2024 SCC OnLine Bom 1892',
      tags: ['CPC Order XXXIX', 'Interim Relief', 'Commercial Div.'],
      readiness: 99,
      statusText: '99% Ready • Auto-Drafting Complete',
      forum: 'High Court (Commercial)',
      statute: 'CPC Order XXXIX R.1 & 2',
      body:
        'TAKE NOTICE that this Hon’ble Court will be moved on the 24th day of December 2026 at 10:30 a.m. in the forenoon or so soon thereafter as Counsel may be heard for an order of ad-interim injunction.\n\n' +
        '1. Pending the hearing and final disposal of the Commercial Suit, the Defendants be restrained from invoking Performance Bank Guarantee No. PBG/2025/8841 without completing the joint measurement protocol recorded in the contract.\n\n' +
        '2. The Applicant establishes a strong prima facie case, balance of convenience in its favour, and irreparable financial harm incapable of adequate compensation unless urgent status quo is preserved.',
      citations: [
        {
          ref: '2024 SCC OnLine Bom 1892',
          caseName: 'Special Equities & Bank Guarantee Injunctions',
          court: 'Bombay High Court • Sample Verified Citation',
          ratio: 'Outlines the threshold for interim restraint where special equities and irretrievable injustice are prima facie demonstrated.'
        },
        {
          ref: 'CPC Order XXXIX Rules 1 & 2',
          caseName: 'Temporary Injunctions and Interlocutory Orders',
          court: 'Code of Civil Procedure, 1908',
          ratio: 'Establishes the tripartite test: prima facie case, balance of convenience, and irreparable injury.'
        },
        {
          ref: 'Commercial Courts Act §12A',
          caseName: 'Urgent Interim Relief Exemption',
          court: 'Commercial Courts Act, 2015',
          ratio: 'Exempts suits contemplating urgent interim relief from mandatory pre-institution mediation.'
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. State & Helpers
     ------------------------------------------------------------------------ */
  let activeKey = 'bail';
  let isEditing = false;
  let lastFocusedEl = null;
  let toastTimer = null;

  const draftTexts = {
    bail: TEMPLATES.bail.body,
    writ: TEMPLATES.writ.body,
    motion: TEMPLATES.motion.body
  };

  const draftTimestamps = {
    bail: 'Just now',
    writ: 'Just now',
    motion: 'Just now'
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function countWords(text) {
    const trimmed = text.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     3. Header Scroll State, Active Nav Highlight & Mobile Menu
     ------------------------------------------------------------------------ */
  const siteHeader = $('#siteHeader');
  const mobileMenuBtn = $('#mobileMenuBtn');
  const mobileNav = $('#mobileNav');
  const navLinks = $$('.pill-nav .nav-link');
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function updateHeaderState() {
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', window.scrollY > 12);
    }
    const scrollPos = window.scrollY + 150;
    let currentId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === currentId);
    });
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileNav) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });
  }

  $$('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* Hero "Try Sample Draft" smooth-scroll + focus interactive preview */
  const trySampleDraftBtn = $('#trySampleDraftBtn');
  const showcaseShell = $('#showcaseShell');
  if (trySampleDraftBtn && showcaseShell) {
    trySampleDraftBtn.addEventListener('click', (e) => {
      const target = document.getElementById('drafting');
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const activeTab = document.querySelector('.showcase-tab.active');
        if (activeTab) activeTab.focus({ preventScroll: true });
        else showcaseShell.focus({ preventScroll: true });
      }, 420);
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Drafting Showcase
     ------------------------------------------------------------------------ */
  const showcaseTabs = $$('.showcase-tab');
  const draftPanel = $('#draftPanel');
  const docTags = $('#docTags');
  const docCitationText = $('#docCitationText');
  const docCourtHeader = $('#docCourtHeader');
  const docCaseNo = $('#docCaseNo');
  const docParties = $('#docParties');
  const docSubject = $('#docSubject');
  const docBodyView = $('#docBodyView');
  const docEditorWrap = $('#docEditorWrap');
  const docEditorTextarea = $('#docEditorTextarea');
  const editorWordCount = $('#editorWordCount');
  const readinessValue = $('#readinessValue');
  const readinessBar = $('#readinessBar');
  const readinessFill = $('#readinessFill');
  const statusSubtext = $('#statusSubtext');
  const metaForum = $('#metaForum');
  const metaStatute = $('#metaStatute');
  const metaCitationCount = $('#metaCitationCount');
  const metaUpdated = $('#metaUpdated');
  const editDraftBtn = $('#editDraftBtn');
  const saveDraftBtn = $('#saveDraftBtn');
  const resetDraftBtn = $('#resetDraftBtn');

  function setEditMode(editing) {
    isEditing = editing;
    if (!docBodyView || !docEditorWrap || !editDraftBtn) return;

    if (editing) {
      docEditorTextarea.value = draftTexts[activeKey];
      editorWordCount.textContent = `${countWords(docEditorTextarea.value)} words`;
      docBodyView.hidden = true;
      docEditorWrap.hidden = false;
      editDraftBtn.textContent = 'Close Editor';
      docEditorTextarea.focus();
    } else {
      docBodyView.hidden = false;
      docEditorWrap.hidden = true;
      editDraftBtn.textContent = 'Edit Draft';
    }
  }

  function renderTemplate(key, animate = false) {
    const data = TEMPLATES[key];
    if (!data) return;

    const apply = () => {
      activeKey = key;

      showcaseTabs.forEach((tab) => {
        const selected = tab.dataset.template === key;
        tab.classList.toggle('active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });

      draftPanel.setAttribute('aria-labelledby', data.tabId);

      docTags.innerHTML = data.tags
        .map((tag) => `<span class="doc-tag">${escapeHtml(tag)}</span>`)
        .join('');

      docCitationText.textContent = data.citationPill;
      docCourtHeader.innerHTML = escapeHtml(data.courtHeader).replace(/\n/g, '<br />');
      docCaseNo.textContent = data.caseNo;
      docParties.innerHTML = `<span><strong>Petitioner:</strong> ${escapeHtml(data.petitioner)}</span><span><strong>Respondent:</strong> ${escapeHtml(data.respondent)}</span>`;
      docSubject.textContent = data.subject;
      docBodyView.textContent = draftTexts[key];

      readinessValue.textContent = `${data.readiness}%`;
      readinessBar.setAttribute('aria-valuenow', String(data.readiness));
      readinessFill.style.width = `${data.readiness}%`;
      statusSubtext.textContent = data.statusText;
      metaForum.textContent = data.forum;
      metaStatute.textContent = data.statute;
      metaCitationCount.textContent = `${data.citations.length} verified`;
      metaUpdated.textContent = draftTimestamps[key];

      setEditMode(false);
    };

    if (animate && draftPanel) {
      draftPanel.classList.add('switching');
      setTimeout(() => {
        apply();
        draftPanel.classList.remove('switching');
      }, 110);
    } else {
      apply();
    }
  }

  showcaseTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.template;
      if (key !== activeKey) {
        renderTemplate(key, true);
      }
    });

    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (index + 1) % showcaseTabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (index - 1 + showcaseTabs.length) % showcaseTabs.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = showcaseTabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        const nextTab = showcaseTabs[nextIdx];
        nextTab.focus();
        renderTemplate(nextTab.dataset.template, true);
      }
    });
  });

  if (editDraftBtn) {
    editDraftBtn.addEventListener('click', () => {
      setEditMode(!isEditing);
    });
  }

  if (docEditorTextarea) {
    docEditorTextarea.addEventListener('input', () => {
      editorWordCount.textContent = `${countWords(docEditorTextarea.value)} words`;
    });
  }

  if (saveDraftBtn) {
    saveDraftBtn.addEventListener('click', () => {
      const updated = docEditorTextarea.value.trim();
      if (!updated) {
        showToast('Draft text cannot be empty.');
        return;
      }
      draftTexts[activeKey] = updated;
      draftTimestamps[activeKey] = 'Saved just now';
      docBodyView.textContent = updated;
      metaUpdated.textContent = draftTimestamps[activeKey];
      setEditMode(false);
      showToast('Draft updated in preview.');
    });
  }

  if (resetDraftBtn) {
    resetDraftBtn.addEventListener('click', () => {
      draftTexts[activeKey] = TEMPLATES[activeKey].body;
      draftTimestamps[activeKey] = 'Just now';
      docEditorTextarea.value = draftTexts[activeKey];
      docBodyView.textContent = draftTexts[activeKey];
      metaUpdated.textContent = 'Just now';
      editorWordCount.textContent = `${countWords(docEditorTextarea.value)} words`;
      showToast('Draft restored to template.');
    });
  }

  renderTemplate('bail', false);

  /* ------------------------------------------------------------------------
     5. Citation Drawer
     ------------------------------------------------------------------------ */
  const citationBackdrop = $('#citationBackdrop');
  const citationDrawerBody = $('#citationDrawerBody');
  const viewCitationsBtn = $('#viewCitationsBtn');
  const closeCitationDrawerBtn = $('#closeCitationDrawer');

  function openCitationsDrawer() {
    const data = TEMPLATES[activeKey];
    if (!data || !citationBackdrop || !citationDrawerBody) return;

    lastFocusedEl = document.activeElement;
    citationDrawerBody.innerHTML = data.citations
      .map(
        (c, idx) => `
        <article class="citation-item">
          <div class="citation-item-top">
            <span class="citation-ref mono">${escapeHtml(c.ref)}</span>
            <button type="button" class="copy-btn" data-copy-idx="${idx}">Copy</button>
          </div>
          <h4 class="citation-case">${escapeHtml(c.caseName)}</h4>
          <p class="citation-court">${escapeHtml(c.court)}</p>
          <p class="citation-ratio">${escapeHtml(c.ratio)}</p>
        </article>`
      )
      .join('');

    citationDrawerBody.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = data.citations[Number(btn.dataset.copyIdx)];
        if (!item) return;
        const text = `${item.ref} — ${item.caseName} (${item.court})`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1600);
        showToast(`Copied ${item.ref}`);
      });
    });

    citationBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    closeCitationDrawerBtn.focus();
  }

  function closeCitationsDrawer() {
    if (!citationBackdrop || citationBackdrop.hidden) return;
    citationBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  if (viewCitationsBtn) viewCitationsBtn.addEventListener('click', openCitationsDrawer);
  if (closeCitationDrawerBtn) closeCitationDrawerBtn.addEventListener('click', closeCitationsDrawer);
  if (citationBackdrop) {
    citationBackdrop.addEventListener('click', (e) => {
      if (e.target === citationBackdrop) closeCitationsDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     6. Export PDF Preview Modal & Download
     ------------------------------------------------------------------------ */
  const pdfBackdrop = $('#pdfBackdrop');
  const pdfPreviewSheet = $('#pdfPreviewSheet');
  const exportPdfBtn = $('#exportPdfBtn');
  const closePdfModalBtn = $('#closePdfModal');
  const printPdfBtn = $('#printPdfBtn');
  const downloadDraftTxtBtn = $('#downloadDraftTxtBtn');

  function openPdfPreview() {
    const data = TEMPLATES[activeKey];
    if (!data || !pdfBackdrop || !pdfPreviewSheet) return;

    lastFocusedEl = document.activeElement;
    pdfPreviewSheet.innerHTML = `
      <h4>${escapeHtml(data.courtHeader).replace(/\n/g, '<br />')}</h4>
      <div class="pdf-case">${escapeHtml(data.caseNo)}</div>
      <div class="pdf-parties">
        <div><strong>Petitioner:</strong> ${escapeHtml(data.petitioner)}</div>
        <div><strong>Respondent:</strong> ${escapeHtml(data.respondent)}</div>
      </div>
      <p class="pdf-subject">${escapeHtml(data.subject)}</p>
      <div class="pdf-body">${escapeHtml(draftTexts[activeKey])}</div>
      <div class="pdf-cite">${escapeHtml(data.citationPill)} • Prepared with DifAi by Sirah Digitals</div>
    `;

    pdfBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    closePdfModalBtn.focus();
    showToast('PDF print preview ready.');
  }

  function closePdfPreview() {
    if (!pdfBackdrop || pdfBackdrop.hidden) return;
    pdfBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  if (exportPdfBtn) exportPdfBtn.addEventListener('click', openPdfPreview);
  if (closePdfModalBtn) closePdfModalBtn.addEventListener('click', closePdfPreview);
  if (pdfBackdrop) {
    pdfBackdrop.addEventListener('click', (e) => {
      if (e.target === pdfBackdrop) closePdfPreview();
    });
  }

  if (printPdfBtn) {
    printPdfBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (downloadDraftTxtBtn) {
    downloadDraftTxtBtn.addEventListener('click', () => {
      const data = TEMPLATES[activeKey];
      const content = [
        data.courtHeader,
        data.caseNo,
        '',
        `Petitioner: ${data.petitioner}`,
        `Respondent: ${data.respondent}`,
        '',
        data.subject.toUpperCase(),
        '',
        draftTexts[activeKey],
        '',
        `${data.citationPill} | Generated with DifAi by Sirah Digitals`
      ].join('\n');

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `difai-${activeKey}-draft.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Draft downloaded as .txt');
    });
  }

  /* ------------------------------------------------------------------------
     7. Accessible FAQ Accordion
     ------------------------------------------------------------------------ */
  $$('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const content = trigger.nextElementSibling;
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (content) content.hidden = expanded;
    });
  });

  /* ------------------------------------------------------------------------
     8. Chamber Trial & Sign-in Modals
     ------------------------------------------------------------------------ */
  const authBackdrop = $('#authBackdrop');
  const authModalEyebrow = $('#authModalEyebrow');
  const authModalTitle = $('#authModalTitle');
  const authModalSub = $('#authModalSub');
  const authForm = $('#authForm');
  const authSuccess = $('#authSuccess');
  const authSuccessTitle = $('#authSuccessTitle');
  const authSuccessCopy = $('#authSuccessCopy');
  const authSubmitBtn = $('#authSubmitBtn');
  const closeAuthModalBtn = $('#closeAuthModal');
  const authDoneBtn = $('#authDoneBtn');
  const nameFieldGroup = $('#nameFieldGroup');
  const courtFieldGroup = $('#courtFieldGroup');
  const advocateEmail = $('#advocateEmail');

  const MODAL_COPY = {
    signin: {
      eyebrow: 'DIFAI CHAMBER',
      title: 'Sign in',
      sub: 'Access your active matters, drafts, and cause lists.',
      submit: 'Send Sign-in Link',
      showName: false,
      showCourt: false,
      successTitle: 'Sign-in link dispatched.',
      successCopy: 'Check your inbox for a one-time access link to your DifAi chamber.'
    },
    trial: {
      eyebrow: 'CHAMBER TRIAL',
      title: 'Start Chamber Trial',
      sub: '14-day chamber trial • ₹699/month + GST after trial • No card required.',
      submit: 'Start 14-Day Trial',
      showName: true,
      showCourt: true,
      successTitle: 'Chamber trial ready.',
      successCopy: 'Your 14-day DifAi chamber workspace is provisioned. Check your email to enter.'
    }
  };

  let currentModalMode = 'trial';

  function openAuthModal(mode) {
    const cfg = MODAL_COPY[mode] || MODAL_COPY.trial;
    currentModalMode = mode;
    lastFocusedEl = document.activeElement;
    setMobileMenu(false);

    authModalEyebrow.textContent = cfg.eyebrow;
    authModalTitle.textContent = cfg.title;
    authModalSub.textContent = cfg.sub;
    authSubmitBtn.textContent = cfg.submit;
    nameFieldGroup.hidden = !cfg.showName;
    courtFieldGroup.hidden = !cfg.showCourt;

    authForm.hidden = false;
    authSuccess.hidden = true;
    authForm.reset();

    authBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    advocateEmail.focus();
  }

  function closeAuthModal() {
    if (!authBackdrop || authBackdrop.hidden) return;
    authBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  $$('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openAuthModal(btn.dataset.openModal);
    });
  });

  if (closeAuthModalBtn) closeAuthModalBtn.addEventListener('click', closeAuthModal);
  if (authDoneBtn) authDoneBtn.addEventListener('click', closeAuthModal);
  if (authBackdrop) {
    authBackdrop.addEventListener('click', (e) => {
      if (e.target === authBackdrop) closeAuthModal();
    });
  }

  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cfg = MODAL_COPY[currentModalMode];
      authSuccessTitle.textContent = cfg.successTitle;
      authSuccessCopy.textContent = cfg.successCopy;
      authForm.hidden = true;
      authSuccess.hidden = false;
      showToast(cfg.successTitle);
    });
  }

  /* Global Escape key dismissal */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (citationBackdrop && !citationBackdrop.hidden) closeCitationsDrawer();
    else if (pdfBackdrop && !pdfBackdrop.hidden) closePdfPreview();
    else if (authBackdrop && !authBackdrop.hidden) closeAuthModal();
    else if (mobileMenuBtn && mobileMenuBtn.getAttribute('aria-expanded') === 'true') setMobileMenu(false);
  });
})();
