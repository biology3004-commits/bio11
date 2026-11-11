// إضافات منصَّة الحادي عشر (تُحمَّل بعد المحرِّك): عدَّادات، زرُّ التثبيت، روابط المحاكيات، المشاركة والروابط المباشرة وربط الدروس بمخطَّطاتها

// عدَّاد الأسئلة في شارة المولِّد (أسئلة الكتاب داخل الدروس + بنك MCQ المنسَّق)
(function () {
  try {
    const D = window.G11_DATA || {}; let n = 0;
    ((D.curriculumDataS1 || {}).units || []).forEach(u => u.lessons.forEach(l => { n += (l.questions || []).length; }));
    Object.values(D.extendedQuestions || {}).forEach(a => { n += a.length; });
    const b = document.getElementById('g11QCountBadge'); if (b) b.textContent = String(n);
  } catch (e) {}
})();

// عدَّاد بطاقات الديوراما في مقدِّمة التبويب
(function () { try { const b = document.getElementById('g11DioCount'); const D = (window.G11_DATA || {}).DIORAMAS || []; if (b) b.textContent = String(D.length); } catch (e) {} })();

// ── زرُّ «تنزيل التطبيق» ظاهر دائماً (g11Install) ──
// Chrome على Android لا يُطلق beforeinstallprompt في أوَّل زيارة غالباً، ومتصفِّحات واتساب/تويتر الداخليَّة لا تثبِّت التطبيقات أصلاً؛
// لذا يظهر الزرُّ لكلِّ زائر غير مثبِّت، وعند غياب نافذة التثبيت الأصليَّة تُعرض تعليمات تناسب جهازه.
(function g11Install() {
  try {
    const ua = navigator.userAgent || '';
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (standalone) return;
    const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const android = /Android/i.test(ua);
    const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|Twitter|Snapchat|TikTok|; wv\)/i.test(ua);
    const btn = document.getElementById('btnAppInstall');
    if (btn) btn.style.display = 'inline-flex';
    const card = document.querySelector('#iosInstallModal .ios-card');
    if (card) {
      const close = '<button class="ios-close" onclick="document.getElementById(\'iosInstallModal\').classList.remove(\'visible\')">حسناً، فهمت</button>';
      const warn = '<div style="background:#fff3e0;border-right:4px solid #e65100;border-radius:10px;padding:10px 12px;margin:0 0 12px;line-height:1.8;"><strong>فتحت الرابط من داخل واتساب أو تويتر؟</strong> هذه النوافذ لا تثبِّت التطبيقات. افتح الرابط أوَّلاً في ' + (ios ? '<strong>Safari</strong> (زرُّ البوصلة أو «فتح في Safari»)' : '<strong>Chrome</strong> (القائمة ⋮ ← «فتح في Chrome» أو «فتح في المتصفِّح»)') + '، ثمَّ اتبع الخطوات.</div>';
      let title, steps;
      if (ios) {
        title = '📲 تثبيت المنصَّة على iPhone / iPad';
        steps = ['افتح المنصَّة في متصفِّح <strong>Safari</strong>.', 'اضغط زرَّ المشاركة <span class="ios-icon">⬆️</span> في أسفل الشاشة.', 'مرِّر واختر <span class="ios-icon">إضافة إلى الشاشة الرئيسيَّة</span> (Add to Home Screen) ثمَّ <strong>إضافة</strong>.', 'افتحها من الأيقونة «أحياء ١١» — تعمل كتطبيق كامل الشاشة ودون إنترنت.'];
      } else if (android) {
        title = '📲 تثبيت المنصَّة على هاتف Android';
        steps = ['افتح المنصَّة في متصفِّح <strong>Chrome</strong>.', 'اضغط القائمة <span class="ios-icon">⋮</span> أعلى الشاشة.', 'اختر <span class="ios-icon">تثبيت التطبيق</span> أو <span class="ios-icon">إضافة إلى الشاشة الرئيسيَّة</span> ثمَّ <strong>تثبيت</strong>.', 'افتحها من الأيقونة «أحياء ١١» — تعمل كتطبيق ودون إنترنت.'];
      } else {
        title = '💻 تثبيت المنصَّة على الحاسوب';
        steps = ['افتح المنصَّة في <strong>Chrome</strong> أو <strong>Edge</strong>.', 'اضغط أيقونة التثبيت <span class="ios-icon">⊕</span> في نهاية شريط العنوان، أو القائمة ⋮ ← «حفظ ومشاركة» ← «تثبيت الصفحة كتطبيق».', 'تفتح المنصَّة في نافذة مستقلَّة وتعمل دون إنترنت.'];
      }
      card.innerHTML = '<h3>' + title + '</h3>' + ((inApp || ios || android) ? warn : '') + '<ol>' + steps.map(s => '<li>' + s + '</li>').join('') + '</ol>' + close;
    }
    // Android: بانر التثبيت يظهر أيضاً حين لا يُطلق Chrome الحدث (يفتح التعليمات بدل النافذة الأصليَّة)
    if (android && typeof showInstallBanner === 'function') setTimeout(() => { try { showInstallBanner(); } catch (e) {} }, 2500);
  } catch (e) {}
})();

// ── رابط مباشر لمحاكاة: ?sim=<key>&stage=<n> (للمشاركة وللتصوير الآلي) ──
(function () {
  try {
    const p = new URLSearchParams(location.search); const k = p.get('sim'); if (!k) return;
    const go = () => {
      if (typeof showSimulations !== 'function' || typeof simulations === 'undefined' || !simulations[k]) return;
      showSimulations(); switchSim(k);
      const n = parseInt(p.get('stage') || '0', 10); if (n > 0) switchSimStage(k, n);
    };
    if (document.readyState === 'complete') setTimeout(go, 300); else window.addEventListener('load', () => setTimeout(go, 300));
  } catch (e) {}
})();

// ── المشاركة والروابط المباشرة (نُقلت من s1_extras.js في الثاني عشر وكُيِّفت — 2026-11-11) ──
// sxShare({dio|ig|d|lesson: id}, عنوان): الهاتف ← نافذة المشاركة؛ الحاسوب أو فشلها ← نسخ الرابط؛ فشل النسخ ← نافذة فيها الرابط محدَّداً.
// الروابط: ?dio=<id> ديوراما · ?ig=<id> انفوجرافيك · ?d=<id> مخطَّط تفاعلي · ?lesson=X-Y درس (و?sim= أعلاه).
(function () {
  'use strict';
  var SITE = 'https://biology3004-commits.github.io/bio11/';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var css = document.createElement('style');
  css.textContent =
    '.sx-toast{position:fixed;bottom:28px;left:50%;transform:translate(-50%,20px);background:#0b1f4c;color:#fff;padding:12px 22px;border-radius:12px;font-family:Tajawal,sans-serif;font-weight:700;font-size:1rem;z-index:2147483646;opacity:0;transition:all .25s;max-width:92vw;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.3);}' +
    '.sx-toast.on{opacity:1;transform:translate(-50%,0);}' +
    '.sx-copy{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;}' +
    '.sx-copy>div{background:#fff;border-radius:14px;padding:18px;max-width:520px;width:100%;font-family:Tajawal,sans-serif;direction:rtl;}' +
    '.sx-copy input{width:100%;box-sizing:border-box;direction:ltr;font-size:15px;padding:10px;border:1.5px solid #90a4ae;border-radius:8px;margin:10px 0;}' +
    '.sx-copy button{background:#007a36;color:#fff;border:none;border-radius:8px;padding:9px 18px;font-family:inherit;font-weight:700;font-size:1rem;cursor:pointer;margin-inline-end:8px;}' +
    '.sx-copy button.g{background:#eceff1;color:#263238;}' +
    '#sxDgShare{background:#eceff1;color:#263238;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-family:Tajawal,sans-serif;font-weight:700;font-size:.88rem;min-height:38px;margin:0 0 10px;}';
  document.head.appendChild(css);

  function toast(msg) {
    var t = document.createElement('div'); t.className = 'sx-toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('on'); }, 10);
    setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 300); }, 2800);
  }
  function buildUrl(params) {
    var q = Object.keys(params).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    var local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    var base = local ? SITE : location.origin + location.pathname.replace(/index\.html$/, '');
    return base + '?' + q;
  }
  function manualCopy(url) {   // آخر حلٍّ: الرابط محدَّد في حقل يُنسخ يدويّاً (متصفِّحات واتساب الداخليَّة تمنع الحافظة)
    var m = document.createElement('div'); m.className = 'sx-copy';
    m.innerHTML = '<div><b>انسخ الرابط المباشر:</b><input readonly value="' + esc(url) + '"><button type="button" data-a="c">نسخ</button><button type="button" class="g" data-a="x">إغلاق</button></div>';
    document.body.appendChild(m);
    var inp = m.querySelector('input'); inp.focus(); inp.setSelectionRange(0, url.length);
    m.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a');
      if (e.target === m || a === 'x') { m.remove(); return; }
      if (a === 'c') { inp.focus(); inp.setSelectionRange(0, url.length); var ok = false; try { ok = document.execCommand('copy'); } catch (er) {} if (ok) { m.remove(); toast('نُسخ الرابط المباشر'); } }
    });
  }
  function copyUrl(url) {
    var done = function () { toast('نُسخ الرابط المباشر — الصقه في واتساب أو أيِّ مكان'); };
    var legacy = function () {
      var ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
      document.body.appendChild(ta); ta.focus(); ta.select(); try { ta.setSelectionRange(0, url.length); } catch (e) {}
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      ta.remove();
      if (ok) done(); else manualCopy(url);
    };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) navigator.clipboard.writeText(url).then(done, legacy);
    else legacy();
  }
  window.sxShare = function (params, title) {
    var url = buildUrl(params || {});
    var text = (title ? title + ' — ' : '') + 'منصَّة الأحياء التفاعليَّة للصف الحادي عشر';
    var touch = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (touch && navigator.share) {
      try {
        navigator.share({ title: text, text: text, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') copyUrl(url); });
        return;
      } catch (e) { /* يكمل إلى النسخ */ }
    }
    copyUrl(url);
  };

  // ربط الدروس بمخطَّطاتها التفاعليَّة (حسب الهدف والصفحة في كتاب الطالب)
  var DG_LESSON = {
    '1-2': ['animal-cell-lm-g11', 'plant-cell-lm-g11'],
    '1-4': ['animal-cell-em-g11', 'plant-cell-em-g11', 'mito-chloroplast-g11', 'cilium-structure-g11'],
    '1-5': ['bacterium-g11'], '1-6': ['virus-g11'],
    '2-2': ['glucose-rings-g11', 'maltose-sucrose-g11', 'starch-glycogen-g11', 'cellulose-g11'],
    '2-3': ['fatty-acids-sat-unsat-g11', 'triglyceride-phospholipid-g11'],
    '2-4': ['amino-acid-peptide-g11', 'haemoglobin-g11', 'collagen-g11'], '2-5': ['water-hbond-g11'],
    '3-2': ['enzyme-induced-fit-g11', 'activation-energy-g11'], '3-3': ['reaction-progress-g11'],
    '3-4': ['temperature-ph-g11', 'enzyme-concentration-g11'], '3-5': ['vmax-km-g11'],
    '3-6': ['enzyme-inhibition-g11'], '3-7': ['immobilised-enzymes-g11'],
    '4-1': ['chromosome-structure-g11'], '4-2': ['cell-cycle-g11'],
    '4-3': ['mitosis-stages-g11', 'early-prophase-cell-g11', 'kinetochore-microtubules-g11'],
    '4-4': ['chromosome-structure-g11'], '4-6': ['cancer-stages-g11']
  };
  function findDiagram(id) {
    var U = (window.G11_DATA || {}).unitDiagrams || {};
    for (var u in U) { var d = (U[u] || []).find(function (x) { return x.id === id; }); if (d) return { unit: parseInt(u, 10), d: d }; }
    return null;
  }
  window.dgLessonList = function (lessonId) { return (DG_LESSON[lessonId] || []).filter(function (id) { return !!findDiagram(id); }); };
  window.dgOpenLesson = function (lessonId) {
    var ids = window.dgLessonList(lessonId); if (!ids.length || typeof kbOpenDiagram !== 'function') return;
    kbOpenDiagram(findDiagram(ids[0]).unit, ids[0]);
    if (ids.length > 1) setTimeout(function () { toast('لهذا الدرس ' + ar(ids.length) + ' مخطَّطات — تجدها في الأزرار أعلى الرسم'); }, 600);
  };
  function dioList() { return (window.G11_DATA || {}).DIORAMAS || []; }
  window.dioLessonList = function (lessonId) { return dioList().filter(function (d) { return (d.lessons || []).indexOf(lessonId) !== -1; }).map(function (d) { return d.id; }); };
  window.dioOpenLesson = function (lessonId) { var ids = window.dioLessonList(lessonId); if (ids.length && typeof dioOpen === 'function') dioOpen(ids[0]); };

  // زرُّ «مشاركة رابط المخطَّط» تحت عنوان المخطَّط التفاعلي
  function dgShareBtn() {
    var bar = document.getElementById('dgTitleBar'); if (!bar) return;
    var b = document.getElementById('sxDgShare');
    var id = (typeof dgCurrentDiagramId !== 'undefined') ? dgCurrentDiagramId : null;
    if (!id) { if (b) b.style.display = 'none'; return; }
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'sxDgShare'; b.textContent = '🔗 مشاركة رابط المخطَّط'; bar.parentNode.insertBefore(b, bar.nextSibling); }
    b.style.display = '';
    var f = findDiagram(id);
    b.onclick = function () { window.sxShare({ d: id }, f ? f.d.title : 'مخطَّط تفاعلي'); };
  }
  if (typeof window.dgShowDiagram === 'function') {
    var origShow = window.dgShowDiagram;
    window.dgShowDiagram = function () { var r = origShow.apply(this, arguments); try { dgShareBtn(); } catch (e) {} return r; };
  }

  function handleDeepLink() {
    var p; try { p = new URLSearchParams(location.search); } catch (e) { return; }
    var dio = p.get('dio'), d = p.get('d'), ig = p.get('ig'), lesson = p.get('lesson');
    if (dio && /^[a-z0-9_-]{2,40}$/.test(dio)) {
      setTimeout(function () { if (typeof dioOpen === 'function') dioOpen(dio); }, 400);
    } else if (d && /^[a-z0-9-]{3,60}$/.test(d)) {
      var f = findDiagram(d);
      if (f && typeof kbOpenDiagram === 'function') setTimeout(function () { kbOpenDiagram(f.unit, d); }, 400);
    } else if (ig && /^[a-z0-9-]{2,40}$/i.test(ig)) {
      setTimeout(function () {
        var tab = document.querySelector('.nav-tab[data-tab="infographics"]'); if (tab) tab.click();
        setTimeout(function () { try { if (typeof igListByIds === 'function' && igListByIds([ig]).length) igOpenIds([ig]); } catch (e) {} }, 350);
      }, 400);
    } else if (lesson && /^[1-9]-\d{1,2}$/.test(lesson)) {
      setTimeout(function () {
        try {
          var unit = curriculumData.units.find(function (u) { return u.lessons.some(function (l) { return l.id === lesson; }); });
          if (!unit) return;
          var ct = document.querySelector('.nav-tab[data-tab="curriculum"]');
          if (ct && !ct.classList.contains('active')) ct.click();
          showLesson(String(unit.id), lesson);
        } catch (e) {}
      }, 400);
    }
  }
  if (document.readyState === 'complete') handleDeepLink(); else window.addEventListener('load', handleDeepLink);
})();

// ── نموذج الامتحان في تبويب «المواصفات» (2026-11-11) ──
// كتلة الثاني عشر (generateMockExam/toggleExamAnswers/startExamTimer) مبنيَّة على ٧٠ درجة و١٢ MCQ وأهداف AO3 للوحدات 6–9 فيحذفها البناء؛
// هنا تُعرض ورقة مولِّد الـ60 المفحوص (generateFinalExam70: 20/40، 24/24/12، أوزان الوحدات، 10 MCQ) داخل التبويب نفسه، بمؤقِّت ساعتين ونصف.
(function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); }
  function $(id) { return document.getElementById(id); }
  window.generateMockExam = function () {
    var gen = $('generatedQuestions'), box = $('generatedExamContainer');
    if (!box || typeof generateFinalExam70 !== 'function') return;
    var keep = gen ? gen.innerHTML : null;       // ما في تبويب المولِّد يبقى كما هو
    var ok = false;
    try { generateFinalExam70(); ok = !!(gen && gen.querySelector('.exam-paper')); } catch (e) { console.error(e); }
    if (!ok) { if (gen && keep !== null) gen.innerHTML = keep; return; }
    box.innerHTML = gen.innerHTML;
    gen.innerHTML = keep;
    box.querySelectorAll('.exam-regen-btn').forEach(function (b) { b.setAttribute('onclick', 'generateMockExam()'); });
    box.style.display = 'block';
    ['btnPrintExam', 'btnRevealAns', 'btnTimerStart'].forEach(function (id) { var b = $(id); if (b) b.style.display = ''; });
    var pb = $('btnPrintExam'); if (pb && typeof printFinalExam === 'function') pb.setAttribute('onclick', 'printFinalExam()');
    var gb = $('btnGenExam'); if (gb) gb.textContent = '🎲 توليد امتحان آخر';
    setTimeout(function () { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
  };
  window.toggleExamAnswers = function () {
    var d = document.querySelector('#generatedExamContainer details.exam-answer-key'); if (!d) return;
    d.open = !d.open; if (d.open) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  var timer = null, endAt = 0, TOTAL = 150 * 60;   // ساعتان ونصف (وثيقة التقويم ٢٠٢٦/٢٠٢٧)
  function fmt(sec) { var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return ar([h, m, s].map(function (x) { return (x < 10 ? '0' : '') + x; }).join(':')); }
  function tick() {
    var left = Math.max(0, Math.round((endAt - Date.now()) / 1000)), disp = $('examTimerDisplay');
    if (disp) { disp.textContent = '⏱ ' + fmt(left); disp.style.background = left <= 600 ? '#b71c1c' : '#d84315'; }
    if (left <= 0) { clearInterval(timer); timer = null; var b = $('btnTimerStart'); if (b) b.textContent = '⏱ بدء المؤقِّت (ساعتان ونصف)'; alert('⏰ انتهى زمن الامتحان (ساعتان ونصف).'); }
  }
  window.startExamTimer = function () {
    var b = $('btnTimerStart'), disp = $('examTimerDisplay');
    if (timer) {
      if (!confirm('إيقاف المؤقِّت وإعادته إلى البداية؟')) return;
      clearInterval(timer); timer = null;
      if (b) b.textContent = '⏱ بدء المؤقِّت (ساعتان ونصف)'; if (disp) { disp.textContent = '⏱ ' + fmt(TOTAL); disp.style.display = 'none'; }
      return;
    }
    endAt = Date.now() + TOTAL * 1000;
    if (disp) disp.style.display = 'block';
    if (b) b.textContent = '⏹ إيقاف المؤقِّت';
    tick(); timer = setInterval(tick, 1000);
  };
})();
