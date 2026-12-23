/* Nova engine v3 - kit. NOVA() expands short [en, ar] content into the full site + CRM shape. KIT.feat() builds an interactive feature. */
const P = a => a ? (Array.isArray(a) ? { en: a[0], ar: a[1] ?? a[0] } : a) : undefined;
const G = m => typeof m === 'number' ? { img: 'media/g' + m + '.jpg' } : /\.(jpg|png)$/.test(m) ? { img: 'media/' + m } : { v: m };
function NOVA(o) {
 const X = o.crm, tr = { en: {}, ar: {} }, ctr = { en: {}, ar: {} };
 const put = (t, k, v) => { t.en[k] = v[0]; t.ar[k] = v[1] ?? v[0]; };
 Object.entries(o.t).forEach(([k, v]) => put(tr, k, v));
 put(tr, 'demoNote', o.note || [`A private demo by Nova Digital Foundry for ${o.name[0]}. Photos come from the business's public Google profile (enhanced), videos are free Pexels clips for display only, and reviews are real Google reviews.`, `نموذج تجريبي خاص من Nova Digital Foundry لصالح ${o.name[1]}. الصور من صفحة النشاط العامة على جوجل (بعد تحسينها)، ومقاطع الفيديو لقطات مجانية من Pexels للعرض فقط، والتقييمات حقيقية من جوجل.`]);
 Object.entries(X.w || {}).forEach(([k, v]) => put(ctr, k, v));
 const opt = a => a.map(x => ({ v: x[0], en: x[1], ar: x[2] ?? x[1] }));
 const TY = { s: 'select', n: 'number', d: 'date', t: 'text', a: 'textarea', h: 'times' };
 const fld = f => { const [k, ty, n, e = {}] = f, r = Object.assign({ k, type: TY[ty] }, P(n), e); if (ty === 's') r.opts = opt(e.opts); if (ty === 't') delete r.type; if (e.ph) r.ph = P(e.ph); return r; };
 const fill = (s, j, h) => s.replace(/\{(\w+)\}/g, (_, k) => k === 'name' ? j.name.split(' ')[0] : k === 'date' ? h.fmtD(j.date) : k === 'time' ? (j.time || '') : k === 'svc' ? h.svN(j) : k === 'id' ? j.id : k === 'left' ? h.money((+j.total || 0) - (+j.paid || 0)) : (h.fv(j, k) || '')).replace(/ +([,.،])/g, '$1');
 const L = h => h.lang === 'ar' ? 1 : 0;
 return {
  key: o.key, lang: 'en', name: P(o.name), sub: P(o.sub), title: P(o.title), look: o.look || {}, order: o.order,
  phone: o.phone, phoneShow: o.phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3'), wa: '2' + o.phone,
  soc: o.soc, rating: o.rating, ratingTxt: { en: o.count + ' Google reviews', ar: o.count + ' تقييمًا على جوجل' },
  stats: o.stats.map(s => ({ v: s[0], va: ARV[s[0]] || s[0], en: s[1], ar: s[2] })), marquee: { en: o.marquee[0].split('|'), ar: o.marquee[1].split('|') },
  hero: Object.assign({ mode: 'cine' }, o.hero), big: o.big,
  cats: o.cats.map(c => Object.assign({ id: c[0] }, P(c[1]))),
  services: o.services.map(s => Object.assign({ id: s[0], cat: s[1] }, G(s[2]), P(s[3]), { dEn: s[4][0], dAr: s[4][1], meta: s[5] ? [P(s[5])] : null, incEn: s[6][0].split('|'), incAr: s[6][1].split('|') })),
  works: o.works.map(w => Object.assign({ v: w[0] }, P(w[1]), { sEn: w[2][0], sAr: w[2][1] })),
  wall: o.wall.map(w => Array.isArray(w) ? Object.assign(G(w[0]), P(w[1])) : G(w)),
  why: o.why.map(w => Object.assign(P(w[0]), { dEn: w[1][0], dAr: w[1][1] })),
  reviews: o.reviews.map(r => ({ n: r[0], en: r[1], ar: r[2] })),
  visit: { addr: P(o.visit.addr), hours: P(o.visit.hours), note: P(o.visit.note), q: o.visit.q, map: 'https://www.google.com/maps/search/?api=1&query=' + (o.visit.mapq ? encodeURIComponent(o.visit.mapq) : o.visit.q) },
  form: { svcLabel: P(o.form.label), svcReq: o.form.req, fields: o.form.fields.map(fld) },
  T: tr,
  crm: {
   prefix: X.prefix, start: X.start, money: X.money !== false, item: P(X.item), flow: X.flow.map(f => ({ id: f[0], en: f[1], ar: f[2] })), doneId: X.done, lostId: 'lost', lost: P(X.lost || ['Cancelled', 'ملغي']),
   kpi: X.kpi, kpiExtra: X.extra ? (I, h) => X.extra.map(([l, f]) => [l[L(h)], f(I)]) : null,
   sources: X.sources.split(' '), fields: X.fields.map(fld), blank: X.blank || {}, custCol: X.custCol,
   line: (j, h) => X.line ? X.line.map(k => k === 'svc' ? h.svN(j) : h.fv(j, k)).filter(Boolean).join(' · ') : h.svN(j),
   msgs: (j, h) => X.msgs.map(m => Object.assign({}, P(m[0]), { text: fill(m[1 + L(h)], j, h) })),
   follow: Object.assign({ days: X.follow[0] }, P(X.follow[1]), { msg: (j, h) => fill(X.follow[2 + L(h)], j, h) }),
   print: P(X.print), T: ctr,
   seed: X.seed.map(s => Object.assign({ name: s[0], phone: s[1], services: s[2].split('|').filter(Boolean), d: s[3], time: s[4], status: s[5], source: s[6], total: s[8] || 0, paid: s[9] || 0 }, s[7]))
  }
 };
}
const ARV = {"24 h": "24 ساعة", "A/C": "مكيّفة", "By hand": "يدوي", "1 of 1": "قطعة واحدة", "Eng. Yasser": "م. ياسر", "1870s": "1870", "Zamalek": "الزمالك", "Your name": "اسمك", "One": "واحد", "On": "التزام", "Two brothers": "شقيقان", "Open air": "هواء طلق", "One team": "فريق واحد", "Made": "تفصيل", "Villa 152": "فيلا 152", "Family": "عائلة", "Korba": "الكوربة", "Vet": "بيطري", "Dog cab": "تاكسي", "Private": "خاص", "Dokki": "الدقي", "Fri": "الجمعة", "Ahmed Orabi": "أحمد عرابي", "18K": "عيار 18", "9 PM": "9 م", "2 AM": "2 ص", "11 PM": "11 م", "12–11 PM": "12–11 م", "10 AM": "10 ص", "3 AM": "3 ص", "2–10 PM": "2–10 م", "12 AM": "12 ص", "4–9 PM": "4–9 م", "8 AM": "8 ص"};
const KIT = {
 feat(F) {
  const st = F.st || {};
  const mk = ctx => {
   const i = ctx.lang === 'ar' ? 1 : 0, tx = a => Array.isArray(a) ? (a[i] ?? a[0]) : a;
   const on = (k, v) => Array.isArray(st[k]) ? st[k].includes(v) : String(st[k]) === String(v);
   return { ctx, st, i, tx, $: ctx.$, $$: ctx.$$,
    lab: a => `<p class="k-l">${tx(a)}</p>`,
    seg: (k, opts) => `<div class="k-seg" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}">${tx(o[1])}</button>`).join('')}</div>`,
    thumbs: (k, opts, cls = '') => `<div class="k-th ${cls}" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}"><img src="media/${o[2]}" alt="" loading="lazy"><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    sw: (k, opts) => `<div class="k-sw" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}" title="${tx(o[1])}"><i style="background:${o[2]}"></i><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    num: (k, min, max, step = 1) => `<div class="k-num" data-num="${k}" data-min="${min}" data-max="${max}" data-step="${step}"><button type="button" data-d="-1" aria-label="-">−</button><b>${st[k]}</b><button type="button" data-d="1" aria-label="+">+</button></div>`,
    form: o => `<div class="k-form"><div class="k-2"><label><span>${tx(['Name', 'الاسم'])}</span><input id="kN" autocomplete="name"></label><label><span>${tx(['WhatsApp', 'واتساب'])}</span><input id="kP" dir="ltr" inputmode="tel" autocomplete="tel"></label></div>
     ${o.day !== false ? `<div class="k-2"><label><span>${tx(o.day || ['Day', 'اليوم'])}</span><input id="kD" type="date" min="${ctx.DB.off(0)}" value="${ctx.DB.off(o.def ?? 1)}"></label>${o.times ? `<label><span>${tx(['Time', 'الساعة'])}</span><select id="kT">${o.times.map(x => `<option>${x}</option>`).join('')}</select></label>` : ''}</div>` : ''}
     <button type="button" class="btn pri wide" id="kB">${tx(o.btn)}</button><p class="err" id="kE" hidden>${tx(['Please add your name and number.', 'يرجى كتابة الاسم ورقم الهاتف.'])}</p><div class="k-ok" id="kO" hidden></div></div>`
   };
  };
  return {
   render(ctx) { const k = mk(ctx); return `<div class="feat"><div class="head"><p class="kick">${k.tx(F.head[0])}</p><h2>${k.tx(F.head[1])}</h2><p class="lead">${k.tx(F.head[2])}</p></div>${F.html(k)}</div>`; },
   after(ctx) {
    const k = mk(ctx), root = ctx.$('#feature'), $ = ctx.$;
    const mark = key => ctx.$$('[data-k="' + key + '"]', root).forEach(b => { const v = b.dataset.v, y = Array.isArray(st[key]) ? st[key].includes(v) : String(st[key]) === v; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); });
    const draw = key => { F.draw && F.draw(k, key); };
    k.draw = draw; k.mark = mark;
    root.onclick = e => {
     const b = e.target.closest('[data-k]'), n = e.target.closest('[data-num] [data-d]');
     if (b) { const key = b.dataset.k, v = b.dataset.v; if (Array.isArray(st[key])) st[key] = st[key].includes(v) ? st[key].filter(x => x !== v) : [...st[key], v].slice(-(F.max?.[key] || 99)); else st[key] = v; mark(key); draw(key); }
     if (n) { const w = n.parentNode, key = w.dataset.num; st[key] = Math.max(+w.dataset.min, Math.min(+w.dataset.max, st[key] + n.dataset.d * w.dataset.step)); w.querySelector('b').textContent = st[key]; draw(key); }
    };
    F.bind && F.bind(k); draw();
    ctx.watch(root);
    const B = $('#kB'); if (B) B.onclick = () => {
     const n = $('#kN').value.trim(), ph = $('#kP').value.replace(/\D/g, ''), okN = n.length > 1, okP = ph.length >= 8;
     $('#kN').classList.toggle('bad', !okN); $('#kP').classList.toggle('bad', !okP); $('#kE').hidden = okN && okP; if (!okN || !okP) return;
     const it = ctx.DB.add(Object.assign({ name: n, phone: ph, date: $('#kD')?.value || ctx.DB.off(0), time: $('#kT')?.value || '', status: C.crm.flow[0].id, source: 'website' }, F.rec(k)));
     const m = `${k.tx(C.name.en ? [C.name.en, C.name.ar] : '')} · ${it.id}\n${n}\n${F.msg(k)}${$('#kD') ? '\n' + it.date + (it.time ? ' ' + it.time : '') : ''}`;
     $('#kO').hidden = false; $('#kO').innerHTML = `<b>✓ ${k.tx(['Received. Your reference is', 'تم الاستلام. رقم الطلب'])} <bdi>${it.id}</bdi></b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(m)}">${k.tx(['Send on WhatsApp', 'إرسال على واتساب'])}</a>`;
    };
   }
  };
 }
};
/* Nova Lux: the short data shape for the bespoke sites */
const LX = o => Object.assign(NOVA(Object.assign({ stats: [], marquee: ['', ''], cats: [], works: [], wall: [], why: [], reviews: [], soc: [], t: {}, big: null }, o, { services: o.services.map(s => [s[0], 'x', 'x.jpg', s[1], ['', ''], null, ['', '']]) })), { say: o.say });
const lxSay = (c, o) => { o.services.forEach((s, i) => { if (s[2]) c.services[i].say = P(s[2]); }); return c; };

;const O = {
 key: 'lr', name: ['La Rose Spa', 'لاروز سبا'], sub: ['Ladies only', 'للسيدات فقط'], title: ['La Rose Spa | Ladies only, Sheikh Zayed', 'لاروز سبا | للسيدات فقط، الشيخ زايد'], phone: '01099320599', rating: 4.7, count: 244,
 services: [['bath', ['Moroccan bath', 'حمام مغربي'], ['a Moroccan bath', 'حمامًا مغربيًا']], ['massage', ['Massage', 'مساج'], ['a massage', 'جلسة مساج']], ['stone', ['Hot stones', 'أحجار ساخنة'], ['a hot stone massage', 'مساج بالأحجار الساخنة']], ['facial', ['Facial', 'عناية بالوجه'], ['a facial', 'جلسة عناية بالوجه']], ['bride', ['Bridal day', 'يوم العروس'], ['a bridal day', 'يوم العروس']]],
 visit: { addr: ['Karma 4 Mall, second floor, Sheikh Zayed', 'كارما 4 مول، الدور الثاني، الشيخ زايد'], hours: ['Message us for today’s hours', 'راسلينا لمعرفة مواعيد اليوم'], note: ['', ''], q: '30.0741103,30.9754748' },
 say: ['I am {name} and I would love {svc}, {date} from {time}. {who} You can write to me on {phone}.', 'أنا {name} وأرغب في {svc}، {date} من {time}. {who} رقمي {phone}.'],
 form: { label: ['Treatment', 'الجلسة'], req: true, fields: [['date', 'd', ['Day', 'اليوم'], { def: 1, days: 30 }], ['time', 'h', ['Time', 'الساعة'], { list: ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] }], ['who', 's', ['Coming', 'الحضور'], { def: '1', opts: [['1', 'I am coming alone.', 'سأحضر وحدي.'], ['2', 'We are two.', 'نحن اثنتان.'], ['3', 'We are three or more.', 'نحن ثلاث أو أكثر.']] }]] },
 crm: {
  prefix: 'LR', start: 870, item: ['appointment', 'موعد'], done: 'done', kpi: ['new', 'ok', 'in', 'done'],
  flow: [['new', 'New request', 'طلب جديد'], ['ok', 'Confirmed', 'مؤكد'], ['in', 'In the spa', 'داخل السبا'], ['done', 'Finished', 'انتهت']],
  sources: 'website instagram referral walkin repeat google', custCol: 'skin', line: ['svc'],
  fields: [['room', 's', ['Room', 'الغرفة'], { card: 1, opts: [['', '—'], ['bath', 'Bath', 'الحمام'], ['r1', 'Turquoise room', 'الغرفة الفيروزية'], ['r2', 'Quiet room', 'الغرفة الهادئة']] }], ['by', 's', ['Therapist', 'الأخصائية'], { card: 1, opts: [['', '—'], ['t1', 'Therapist one', 'الأخصائية الأولى'], ['t2', 'Therapist two', 'الأخصائية الثانية'], ['t3', 'Therapist three', 'الأخصائية الثالثة']] }], ['skin', 't', ['Skin and allergies', 'البشرة والحساسية']], ['press', 's', ['Pressure', 'قوة المساج'], { opts: [['', '—'], ['s', 'Light', 'خفيف'], ['m', 'Medium', 'متوسط'], ['f', 'Firm', 'قوي']] }], ['prep', 's', ['Before she arrives', 'قبل وصولها'], { opts: [['', 'Not checked', 'لم يُراجع'], ['y', 'Fresh linen, new disposables, tools sterile', 'مفارش نظيفة وأدوات جديدة ومعقمة']] }], ['who', 's', ['Coming', 'الحضور'], { opts: [['1', 'Alone', 'وحدها'], ['2', 'Two', 'اثنتان'], ['3', 'Three or more', 'ثلاث أو أكثر']] }], ['pick', 't', ['Ritual from the website', 'الطقوس من الموقع']]],
  w: { v_board: ['Appointments', 'المواعيد'], newItem: ['+ New appointment', '+ موعد جديد'], v_cust: ['Guests', 'الضيفات'] },
  extra: [[['Rooms still to check today', 'غرف تحتاج مراجعة اليوم'], I => I.filter(j => j.date === DB.off(0) && !j.prep && ['new', 'ok'].includes(j.status)).length]],
  msgs: [[['Confirm', 'تأكيد'], 'Hello {name}, La Rose is expecting you {date} at {time} for {svc}. Is there any skin sensitivity we should know about?', 'أهلًا {name}، لاروز في انتظارك {date} الساعة {time} من أجل {svc}. هل لديك أي حساسية في البشرة نحتاج معرفتها؟'], [['Remind her', 'تذكير'], 'A gentle reminder of your time at La Rose {date}, {time}. Come ten minutes early for tea.', 'تذكير لطيف بموعدك في لاروز {date}، {time}. احضري قبلها بعشر دقائق لتناول الشاي.']],
  follow: [21, ['Invite her back', 'دعوة للعودة'], 'Hello {name}, it has been three weeks since your {svc}. Shall we keep a time for you?', 'أهلًا {name}، مرت ثلاثة أسابيع على {svc}. هل نحجز لك موعدًا؟'], print: ['Treatment card', 'بطاقة الجلسة'],
  seed: [['Salma Hegazy', '01055504101', 'bath|massage', 0, '14:00', 'ok', 'instagram', { room: 'bath', by: 't1', skin: 'Sensitive arms', press: 'm', prep: 'y', who: '1' }, 1800, 500], ['Nada Fathy', '01055504102', 'facial', 0, '16:00', 'new', 'website', { who: '1' }, 0, 0], ['Reem Khalil', '01055504103', 'bride', 5, '11:00', 'ok', 'referral', { room: 'r1', by: 't2', who: '3', skin: 'None' }, 9500, 3000], ['Mai Shawky', '01055504104', 'stone', 0, '12:00', 'in', 'repeat', { room: 'r2', by: 't3', press: 's', prep: 'y', who: '1' }, 1200, 1200], ['Yasmin Tarek', '01055504105', 'massage', 1, '18:00', 'ok', 'google', { room: 'r1', by: 't1', press: 'f', who: '2' }, 2200, 0], ['Hana Lotfy', '01055504106', 'bath', 2, '13:00', 'new', 'website', { who: '2' }, 0, 0], ['Dalia Emad', '01055504107', 'facial|massage', -1, '15:00', 'done', 'repeat', { room: 'r2', by: 't2', skin: 'Fragrance allergy', prep: 'y', who: '1' }, 1900, 1900], ['Farah Nasser', '01055504108', 'bath', -22, '17:00', 'done', 'instagram', { room: 'bath', by: 't1', who: '1' }, 900, 900], ['Noha Samir', '01055504109', 'massage', -25, '12:00', 'done', 'referral', { room: 'r1', by: 't3', who: '1', fu: 1 }, 1100, 1100]]
 }
};
const C = lxSay(LX(O), O);

;/* Nova engine v2 - demo store in the browser (localStorage). Website requests land in the CRM at once. */
const DB = (() => {
 const K = (C.key || 'demo') + '2_', day = 864e5;
 const iso = d => { const x = new Date(d); return new Date(x.getTime() - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
 const off = n => iso(Date.now() + n * day);
 const get = k => { try { return JSON.parse(localStorage.getItem(K + k)) || []; } catch (e) { return []; } };
 const put = (k, v) => localStorage.setItem(K + k, JSON.stringify(v));
 const P = C.crm.prefix || 'B', N0 = C.crm.start || 1200;
 function seed() {
  if (localStorage.getItem(K + 'seeded')) return;
  const items = (C.crm.seed || []).map((r, i) => {
   const o = Object.assign({ services: [], status: C.crm.flow[0].id, source: 'walkin', notes: '', total: 0, paid: 0, time: '' }, r);
   o.id = P + (N0 + i); o.date = off(r.d || 0); o.created = off((r.d || 0) - (r.c ?? 2)); delete o.d; delete o.c;
   if (o.status === C.crm.doneId) o.doneOn = o.date;
   if (r.fu) { o.followed = o.date; delete o.fu; }
   return o;
  });
  put('items', items); localStorage.setItem(K + 'seeded', '1');
 }
 seed();
 return {
  iso, off,
  items: () => get('items'),
  save: v => put('items', v),
  add(o) { const a = get('items'); const n = Object.assign({ id: P + (N0 + a.length + 40 + Math.floor(Math.random() * 50)), created: iso(Date.now()), status: C.crm.flow[0].id, total: 0, paid: 0, notes: '', services: [] }, o); a.unshift(n); put('items', a); return n; },
  reset() { Object.keys(localStorage).filter(k => k.startsWith(K)).forEach(k => localStorage.removeItem(k)); seed(); }
 };
})();

;/* Nova engine v2 - simple CRM. Arabic first. Everything specific comes from C.crm in data.js. */
(() => {
const X = C.crm;
const BASE = {
 ar: {
  bSub: 'لوحة التحكم', site: 'فتح الموقع ↗', reset: 'إعادة البيانات التجريبية', search: 'بحث بالاسم أو الموبايل', newItem: '+ حجز جديد',
  v_dash: 'اليوم', v_board: 'الحجوزات', v_agenda: 'الجدول', v_cust: 'العملاء', v_follow: 'المتابعة',
  s_dash: 'نظرة سريعة على العمل', s_board: 'كل طلب من أول رسالة حتى اكتماله', s_agenda: 'مواعيد الأيام القادمة بالترتيب', s_cust: 'كل عميل وزياراته وإجمالي تعاملاته', s_follow: 'رسالة شكر وطلب تقييم بعد الخدمة',
  k_cash: 'المحصّل هذا الشهر', needReply: 'طلبات جديدة تحتاج إلى رد', upcoming: 'القادم', bySource: 'مصادر العملاء', bySvc: 'الأكثر طلبًا', none: 'لا يوجد شيء هنا الآن.',
  showLost: 'إظهار الملغي', today: 'اليوم', tomorrow: 'غدًا', next7: 'الأيام القادمة',
  c_name: 'العميل', c_phone: 'الموبايل', c_n: 'عدد المرات', c_paid: 'إجمالي المدفوع', c_last: 'آخر مرة', c_src: 'المصدر',
  f_due: 'موعد المتابعة', f_overdue: 'متأخر', f_soon: 'قريب', f_done: 'تمت المتابعة', f_call: 'اتصال', f_mark: 'تمّت',
  d_new: 'جديد', d_cust: 'بيانات العميل', d_info: 'التفاصيل', d_money: 'الحساب',
  name: 'الاسم', phone: 'الموبايل', source: 'المصدر', services: 'الخدمات', date: 'التاريخ', time: 'الساعة', total: 'المبلغ المتفق عليه', paid: 'المدفوع', left: 'الباقي', notes: 'ملاحظات',
  save: 'حفظ', saved: 'تم الحفظ', print: 'طباعة', close: 'إغلاق', wa: 'واتساب', call: 'اتصال',
  egp: 'ج.م', created: 'تاريخ الطلب', fromSite: 'من الموقع', sign: 'التوقيع', resetQ: 'إرجاع البيانات التجريبية الأصلية؟', demo: 'بيانات تجريبية للعرض فقط',
  src_website: 'الموقع', src_whatsapp: 'واتساب', src_instagram: 'إنستجرام', src_facebook: 'فيسبوك', src_google: 'جوجل', src_tiktok: 'تيك توك', src_hotel: 'من الفندق', src_tripadvisor: 'تريب أدفايزر', src_behance: 'بيهانس', src_referral: 'ترشيح', src_walkin: 'زيارة مباشرة', src_repeat: 'عميل قديم'
 },
 en: {
  bSub: 'Dashboard', site: 'Open website ↗', reset: 'Reset demo data', search: 'Search name or phone', newItem: '+ New booking',
  v_dash: 'Today', v_board: 'Bookings', v_agenda: 'Schedule', v_cust: 'Customers', v_follow: 'Follow-ups',
  s_dash: 'A quick look at the business', s_board: 'Every request from first message to done', s_agenda: 'The coming days in order', s_cust: 'Every customer, visits and total spend', s_follow: 'Thank-you and review request after the service',
  k_cash: 'Collected this month', needReply: 'New requests to answer', upcoming: 'Coming up', bySource: 'Where customers come from', bySvc: 'Most requested', none: 'Nothing here right now.',
  showLost: 'Show cancelled', today: 'Today', tomorrow: 'Tomorrow', next7: 'Next days',
  c_name: 'Customer', c_phone: 'Mobile', c_n: 'Times', c_paid: 'Total paid', c_last: 'Last time', c_src: 'Source',
  f_due: 'Follow-up date', f_overdue: 'Overdue', f_soon: 'Due soon', f_done: 'Followed up', f_call: 'Call', f_mark: 'Done',
  d_new: 'New', d_cust: 'Customer', d_info: 'Details', d_money: 'Payment',
  name: 'Name', phone: 'Mobile', source: 'Source', services: 'Services', date: 'Date', time: 'Time', total: 'Agreed amount', paid: 'Paid', left: 'Remaining', notes: 'Notes',
  save: 'Save', saved: 'Saved', print: 'Print', close: 'Close', wa: 'WhatsApp', call: 'Call',
  egp: 'EGP', created: 'Requested', fromSite: 'From website', sign: 'Signature', resetQ: 'Restore the original demo data?', demo: 'Demo data for presentation only',
  src_website: 'Website', src_whatsapp: 'WhatsApp', src_instagram: 'Instagram', src_facebook: 'Facebook', src_google: 'Google', src_tiktok: 'TikTok', src_hotel: 'Hotel', src_tripadvisor: 'Tripadvisor', src_behance: 'Behance', src_referral: 'Referral', src_walkin: 'Walk-in', src_repeat: 'Returning'
 }
};
const T = { ar: Object.assign({}, BASE.ar, X.T.ar), en: Object.assign({}, BASE.en, X.T.en) };
const FLOW = X.flow.map(s => s.id), LOST = X.lostId;
const SRC = X.sources;
const VIEWS = X.views || ['dash', 'board', 'agenda', 'cust', 'follow'];
const ICON = { dash: '◧', board: '▤', agenda: '◷', cust: '◉', follow: '↻' };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LK = C.key + '_crm_lang';
let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem(LK) || C.lang || 'ar';
if (!T[lang]) lang = 'ar';
let view = location.hash.slice(1) || 'dash', showLost = false, q = '', openId = null;
if (!VIEWS.includes(view)) view = 'dash';
const t = k => T[lang][k] ?? k;
const nm = o => o ? (lang === 'ar' ? (o.ar ?? o.en) : (o.en ?? o.ar)) : '';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const cur = X.cur ? nm(X.cur) : t('egp');
const money = n => (+n || 0).toLocaleString('en-US') + ' ' + (X.cur ? nm(X.cur) : t('egp'));
const stN = id => nm(X.flow.find(s => s.id === id) || (id === LOST ? X.lost : null)) || id;
const stC = id => id === LOST ? 'sx' : 's' + FLOW.indexOf(id);
const svc = id => C.services.find(s => s.id === id);
const svN = j => (j.services || []).map(x => nm(svc(x))).filter(Boolean).join(lang === 'ar' ? '، ' : ', ');
const fld = k => X.fields.find(f => f.k === k);
const fv = (j, k) => { const f = fld(k), v = j[k]; if (!f || v === undefined || v === '') return ''; return f.type === 'select' ? nm(f.opts.find(o => o.v === v)) : f.type === 'date' ? fmtD(v) : v; };
const fmtD = d => { if (!d) return '—'; if (d === DB.off(0)) return t('today'); if (d === DB.off(1)) return t('tomorrow'); return new Date(d + 'T12:00').toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
const waUrl = (ph, msg) => 'https://wa.me/' + (ph.startsWith('0') ? '2' + ph : ph) + '?text=' + encodeURIComponent(msg);
const toast = m => { const e = $('#toast'); e.textContent = m; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, 1800); };
const match = j => !q || [j.name, j.phone, j.id, ...X.fields.map(f => fv(j, f.k))].join(' ').toLowerCase().includes(q.toLowerCase());
const fupDate = j => j.doneOn ? DB.iso(new Date(j.doneOn + 'T12:00').getTime() + (X.follow.days || 2) * 864e5) : '';
const H = () => ({ lang, t, nm, money, fmtD, svN, fv, C });
const line = j => X.line ? X.line(j, H()) : svN(j);

function shell() {
 document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.title = nm(C.name) + ' | ' + t('bSub');
 $('#bName').textContent = nm(C.name); $('#bSub').textContent = t('bSub');
 $('#lang').textContent = lang === 'ar' ? 'English' : 'العربية';
 $('#siteLink').textContent = t('site'); $('#siteLink').href = 'index.html?lang=' + lang;
 $('#reset').textContent = t('reset'); $('#q').placeholder = t('search'); $('#newItem').textContent = t('newItem');
 const I = DB.items();
 const badge = { board: I.filter(j => j.status === FLOW[0]).length, agenda: I.filter(j => j.date === DB.off(0) && j.status !== LOST && FLOW.indexOf(j.status) < FLOW.indexOf(X.doneId)).length, follow: I.filter(j => j.status === X.doneId && !j.followed && fupDate(j) <= DB.off(0)).length };
 $('#nav').innerHTML = VIEWS.map(v => `<a href="#${v}" class="${v === view ? 'on' : ''}"><i>${ICON[v]}</i>${t('v_' + v)}${badge[v] ? `<b>${badge[v]}</b>` : ''}</a>`).join('');
 $('#vTitle').textContent = t('v_' + view); $('#vSub').textContent = t('s_' + view);
}
function render() { shell(); ({ dash, board, agenda, cust, follow })[view](); }

const kpi = (l, v, cls = '') => `<div class="kpi ${cls}"><span>${l}</span><b>${v}</b></div>`;
const bars = list => { const mx = Math.max(1, ...list.map(x => x[1])); return `<ul class="bars">${list.map(([l, n]) => `<li><span>${l}</span><div><i style="width:${n / mx * 100}%"></i></div><b>${n}</b></li>`).join('')}</ul>`; };
function dash() {
 const I = DB.items(), m = DB.off(0).slice(0, 7);
 const cash = I.filter(j => (j.date || '').startsWith(m)).reduce((a, j) => a + (+j.paid || 0), 0);
 const live = FLOW.slice(1, FLOW.indexOf(X.doneId));
 const up = I.filter(j => live.includes(j.status) && j.date >= DB.off(0)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 7);
 const nw = I.filter(j => j.status === FLOW[0]);
 const src = SRC.map(s => [t('src_' + s), I.filter(j => j.source === s).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
 const sv = C.services.map(s => [nm(s), I.filter(j => (j.services || []).includes(s.id)).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 6);
 const ks = (X.kpi || FLOW.slice(0, 4)).map((id, i) => kpi(stN(id), I.filter(j => j.status === id && (id !== FLOW[0] || true)).length, i ? '' : 'hot'));
 const extra = X.kpiExtra ? X.kpiExtra(I, H()).map(k => kpi(k[0], k[1])) : [];
 $('#view').innerHTML = `<div class="kpis">${ks.join('')}${extra.join('')}${X.money !== false ? kpi(t('k_cash'), money(cash), 'wide') : ''}</div>
 <div class="grid2">
  <div class="panel"><h2>${t('needReply')}</h2>${nw.length ? nw.map(j => row(j, true)).join('') : `<p class="empty">${t('none')}</p>`}</div>
  <div class="panel"><h2>${t('upcoming')}</h2>${up.length ? up.map(j => row(j)).join('') : `<p class="empty">${t('none')}</p>`}</div>
  <div class="panel"><h2>${t('bySource')}</h2>${bars(src)}</div>
  <div class="panel"><h2>${t('bySvc')}</h2>${bars(sv)}</div>
 </div><p class="demo">${t('demo')}</p>`;
}
function row(j, reply) {
 return `<button type="button" class="row" data-open="${j.id}"><span class="av">${esc(j.name.trim()[0])}</span><span class="rt"><b>${esc(j.name)}</b><small>${esc(line(j))}</small></span><span class="rs">${reply ? `<em class="pill s0">${j.source === 'website' ? t('fromSite') : t('src_' + j.source)}</em>` : `<em class="pill ${stC(j.status)}">${stN(j.status)}</em>`}<small>${fmtD(j.date)} ${j.time || ''}</small></span></button>`;
}
function card(j) {
 const left = (+j.total || 0) - (+j.paid || 0), i = FLOW.indexOf(j.status);
 const chips = X.fields.filter(f => f.card).map(f => fv(j, f.k) ? `<span>${esc(f.icon || '')}${esc(fv(j, f.k))}</span>` : '').join('');
 return `<article class="card" data-open="${j.id}" draggable="true" data-id="${j.id}">
  <div class="ct"><b>${esc(j.name)}</b><small>${j.id}</small></div>
  <p class="car">${esc(line(j))}</p>
  ${chips ? `<div class="tags">${chips}</div>` : ''}
  <div class="cm"><span>${fmtD(j.date)} ${j.time || ''}</span>${X.money !== false && j.total ? `<span class="mn">${money(j.total)}${left > 0 ? ` · <i class="due">${t('left')} ${(+left).toLocaleString('en-US')}</i>` : ' ✓'}</span>` : ''}</div>
  ${i > -1 && i < FLOW.length - 1 ? `<button type="button" class="adv" data-adv="${j.id}">${stN(FLOW[i + 1])} ${lang === 'ar' ? '←' : '→'}</button>` : ''}
 </article>`;
}
function board() {
 const I = DB.items().filter(match);
 const cols = showLost && LOST ? [...FLOW, LOST] : FLOW;
 $('#view').innerHTML = `${LOST ? `<div class="filters"><label class="tg"><input type="checkbox" id="lostT" ${showLost ? 'checked' : ''}> ${t('showLost')}</label></div>` : ''}
 <div class="board">${cols.map(s => { const L = I.filter(j => j.status === s).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)); return `<section class="col" data-col="${s}"><header><em class="dot ${stC(s)}"></em>${stN(s)}<b>${L.length}</b></header><div class="cards">${L.map(card).join('')}</div></section>`; }).join('')}</div>`;
 const lt = $('#lostT'); if (lt) lt.onchange = e => { showLost = e.target.checked; board(); };
 $$('.card').forEach(c => c.addEventListener('dragstart', e => e.dataTransfer.setData('text', c.dataset.id)));
 $$('.col').forEach(c => { c.addEventListener('dragover', e => { e.preventDefault(); c.classList.add('over'); }); c.addEventListener('dragleave', () => c.classList.remove('over')); c.addEventListener('drop', e => { e.preventDefault(); c.classList.remove('over'); setStatus(e.dataTransfer.getData('text'), c.dataset.col); }); });
}
function setStatus(id, st) {
 const A = DB.items(), j = A.find(x => x.id === id); if (!j || j.status === st) return;
 j.status = st; if (st === X.doneId && !j.doneOn) j.doneOn = DB.off(0);
 DB.save(A); toast(stN(st)); render();
}
function agenda() {
 const I = DB.items().filter(j => match(j) && j.status !== LOST && j.date >= DB.off(0) && j.date <= DB.off(7) && FLOW.indexOf(j.status) > 0);
 const days = [...new Set(I.map(j => j.date))].sort();
 $('#view').innerHTML = days.length ? days.map(d => { const L = I.filter(j => j.date === d).sort((a, b) => (a.time || '99').localeCompare(b.time || '99')); return `<div class="day"><h2>${fmtD(d)} <small>${L.length}</small></h2><div class="slots">${L.map(j => `<button type="button" class="slot" data-open="${j.id}"><span class="tm">${j.time || '—'}</span><span class="sb"><b>${esc(j.name)}</b><small>${esc(X.agendaLine ? X.agendaLine(j, H()) : line(j))}</small></span><em class="pill ${stC(j.status)}">${stN(j.status)}</em></button>`).join('')}</div></div>`; }).join('') : `<p class="empty">${t('none')}</p>`;
}
function cust() {
 const map = {};
 DB.items().forEach(j => { const c = map[j.phone] ||= { name: j.name, phone: j.phone, n: 0, paid: 0, last: '', src: j.source, x: X.custCol ? fv(j, X.custCol) : '' }; c.n++; c.paid += +j.paid || 0; if ((j.date || '') > c.last) c.last = j.date; });
 const L = Object.values(map).filter(c => !q || [c.name, c.phone, c.x].join(' ').toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.paid - a.paid || b.n - a.n);
 const xc = X.custCol ? nm(fld(X.custCol)) : '';
 $('#view').innerHTML = `<div class="panel tbl"><table><thead><tr><th>${t('c_name')}</th><th>${t('c_phone')}</th>${xc ? `<th>${xc}</th>` : ''}<th>${t('c_n')}</th>${X.money !== false ? `<th>${t('c_paid')}</th>` : ''}<th>${t('c_last')}</th><th>${t('c_src')}</th><th></th></tr></thead><tbody>${L.map(c => `<tr><td><b>${esc(c.name)}</b></td><td dir="ltr">${c.phone}</td>${xc ? `<td>${esc(c.x)}</td>` : ''}<td>${c.n}</td>${X.money !== false ? `<td>${money(c.paid)}</td>` : ''}<td>${fmtD(c.last)}</td><td>${t('src_' + c.src)}</td><td class="act"><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(c.phone, '')}">${t('wa')}</a><a class="ib" href="tel:${c.phone}">${t('call')}</a></td></tr>`).join('')}</tbody></table></div>`;
}
function follow() {
 const L = DB.items().filter(j => j.status === X.doneId && match(j)).sort((a, b) => fupDate(a).localeCompare(fupDate(b)));
 $('#view').innerHTML = `<div class="flist">${L.length ? L.map(j => { const d = fupDate(j), late = !j.followed && d < DB.off(0), soon = !j.followed && d >= DB.off(0) && d <= DB.off(3); return `<div class="fu ${j.followed ? 'done' : ''}"><div class="fl"><b>${esc(j.name)}</b><small>${esc(line(j))}</small></div><div class="fd"><span>${t('f_due')}</span><b>${fmtD(d)}</b>${j.followed ? `<em class="pill s5">${t('f_done')}</em>` : late ? `<em class="pill sx">${t('f_overdue')}</em>` : soon ? `<em class="pill s1">${t('f_soon')}</em>` : ''}</div><div class="act"><a class="ib" href="tel:${j.phone}">${t('f_call')}</a><a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, X.follow.msg(j, H()))}">${nm(X.follow)}</a>${j.followed ? '' : `<button type="button" class="ib pri" data-fdone="${j.id}">${t('f_mark')} ✓</button>`}</div></div>`; }).join('') : `<p class="empty">${t('none')}</p>`}</div>`;
 $$('[data-fdone]').forEach(b => b.onclick = () => { const A = DB.items(); A.find(x => x.id === b.dataset.fdone).followed = DB.off(0); DB.save(A); render(); });
}

function input(f, j) {
 const v = j[f.k] ?? '', lab = `<span>${nm(f)}</span>`, cls = f.full ? ' class="full"' : '';
 if (f.type === 'select') return `<label${cls}>${lab}<select name="${f.k}">${f.opts.map(o => `<option value="${o.v}" ${o.v === v ? 'selected' : ''}>${nm(o)}</option>`).join('')}</select></label>`;
 if (f.type === 'textarea') return `<label class="full">${lab}<textarea name="${f.k}" rows="2">${esc(v)}</textarea></label>`;
 const ty = f.type === 'number' ? 'text" inputmode="numeric" dir="ltr' : f.type === 'tel' ? 'tel" dir="ltr' : f.type || 'text';
 return `<label${cls}>${lab}<input name="${f.k}" type="${ty}" value="${esc(v)}"></label>`;
}
function openItem(id) {
 const isNew = !id; openId = id;
 const j = isNew ? Object.assign({ id: '', name: '', phone: '', source: 'whatsapp', services: [], date: DB.off(0), time: '', total: 0, paid: 0, notes: '', status: FLOW[0] }, X.blank || {}) : DB.items().find(x => x.id === id);
 const i = FLOW.indexOf(j.status), left = (+j.total || 0) - (+j.paid || 0);
 const ms = isNew ? [] : X.msgs(j, H());
 const inp = (k, type = 'text', extra = '') => `<label><span>${t(k)}</span><input name="${k}" type="${type}" value="${esc(j[k] ?? '')}" ${extra}></label>`;
 $('#drawer').innerHTML = `<form id="jf">
 <header class="dh"><div><small>${isNew ? '' : j.id + ' · ' + t('created') + ' ' + fmtD(j.created)}</small><h2>${isNew ? t('d_new') + ' · ' + nm(X.item) : esc(j.name)}</h2>${isNew ? '' : `<p>${esc(line(j))}</p>`}</div><button type="button" class="x" data-close aria-label="${t('close')}">×</button></header>
 ${isNew ? '' : `<div class="steps" style="grid-template-columns:repeat(${FLOW.length},1fr)">${FLOW.map((s, k) => `<button type="button" data-st="${s}" class="${k <= i ? 'done' : ''} ${s === j.status ? 'cur' : ''}"><i></i><span>${stN(s)}</span></button>`).join('')}</div>
 <div class="qa">${ms.map(m => `<a class="ib wa" target="_blank" rel="noopener" href="${waUrl(j.phone, m.text)}">${nm(m)}</a>`).join('')}<a class="ib" href="tel:${j.phone}">${t('call')}</a>${LOST && j.status !== LOST ? `<button type="button" class="ib" data-st="${LOST}">${nm(X.lost)}</button>` : ''}</div>`}
 <fieldset><legend>${t('d_cust')}</legend><div class="g2">${inp('name', 'text', 'required')}${inp('phone', 'tel', 'required dir="ltr"')}<label><span>${t('source')}</span><select name="source">${SRC.map(s => `<option value="${s}" ${s === j.source ? 'selected' : ''}>${t('src_' + s)}</option>`).join('')}</select></label>${X.fields.filter(f => f.grp === 'cust').map(f => input(f, j)).join('')}</div></fieldset>
 <fieldset><legend>${nm(X.infoLbl) || t('d_info')}</legend><div class="chips">${C.services.map(s => `<label class="chip"><input type="checkbox" name="sv" value="${s.id}" ${(j.services || []).includes(s.id) ? 'checked' : ''}><span>${nm(s)}</span></label>`).join('')}</div>
 <div class="g3">${inp('date', 'date')}${inp('time', 'time')}${X.fields.filter(f => f.grp !== 'cust').map(f => input(f, j)).join('')}</div></fieldset>
 ${X.money !== false ? `<fieldset><legend>${t('d_money')}</legend><div class="g3">${inp('total', 'text', 'inputmode="numeric" dir="ltr"')}${inp('paid', 'text', 'inputmode="numeric" dir="ltr"')}<label><span>${t('left')}</span><output id="left" class="${left > 0 ? 'due' : ''}">${money(left)}</output></label></div></fieldset>` : ''}
 <label class="full"><span>${t('notes')}</span><textarea name="notes" rows="3">${esc(j.notes)}</textarea></label>
 <footer class="df"><button type="submit" class="b pri">${t('save')}</button>${!isNew && X.print ? `<button type="button" class="b" id="prt">${nm(X.print)}</button>` : ''}<button type="button" class="b ghost" data-close>${t('close')}</button></footer>
 </form>`;
 $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').hidden = false;
 const f = $('#jf');
 f.oninput = () => { if (!f.total) return; const l = (+f.total.value.replace(/\D/g, '') || 0) - (+f.paid.value.replace(/\D/g, '') || 0); $('#left').textContent = money(l); $('#left').className = l > 0 ? 'due' : ''; };
 f.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f)); d.services = $$('[name=sv]:checked', f).map(x => x.value); delete d.sv;
  if (X.money !== false) { d.total = +String(d.total).replace(/\D/g, '') || 0; d.paid = +String(d.paid).replace(/\D/g, '') || 0; }
  X.fields.filter(x => x.type === 'number').forEach(x => d[x.k] = +String(d[x.k]).replace(/\D/g, '') || 0);
  d.phone = d.phone.replace(/\D/g, '');
  if (!d.name.trim() || d.phone.length < 8) { f.name.classList.toggle('bad', !d.name.trim()); f.phone.classList.toggle('bad', d.phone.length < 8); return; }
  if (isNew) DB.add(d); else { const A = DB.items(); Object.assign(A.find(x => x.id === id), d); DB.save(A); }
  toast(t('saved')); closeD(); render();
 };
 $$('[data-st]', $('#drawer')).forEach(b => b.onclick = () => { setStatus(id, b.dataset.st); openItem(id); });
 const p = $('#prt'); if (p) p.onclick = () => printIt(DB.items().find(x => x.id === id));
}
function closeD() { $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#scrim').hidden = true; openId = null; }
function printIt(j) {
 const rows = X.fields.filter(f => fv(j, f.k)).map(f => `<tr><th>${nm(f)}</th><td>${esc(fv(j, f.k))}</td></tr>`).join('');
 $('#print').innerHTML = `<div class="pc"><header><img src="media/logo.svg" width="56" height="56" alt=""><div><h1>${nm(C.name)}</h1><p>${nm(X.print)} · ${j.id}</p></div></header>
 <table><tr><th>${t('name')}</th><td>${esc(j.name)}</td></tr><tr><th>${t('phone')}</th><td dir="ltr">${j.phone}</td></tr><tr><th>${t('date')}</th><td>${fmtD(j.date)} ${j.time || ''}</td></tr><tr><th>${t('services')}</th><td>${esc(svN(j))}</td></tr>${rows}${X.money !== false ? `<tr><th>${t('total')}</th><td>${money(j.total)}</td></tr><tr><th>${t('paid')}</th><td>${money(j.paid)}</td></tr><tr><th>${t('left')}</th><td>${money(j.total - j.paid)}</td></tr>` : ''}</table>
 <h2>${t('notes')}</h2><p class="nt">${esc(j.notes) || '&nbsp;'}</p><p class="sg">${t('sign')}: ________________________</p><p class="ft">${C.phoneShow || C.waShow} · WhatsApp</p></div>`;
 window.print();
}

document.addEventListener('click', e => {
 const a = e.target.closest('[data-adv]');
 if (a) { e.stopPropagation(); const j = DB.items().find(x => x.id === a.dataset.adv); setStatus(j.id, FLOW[FLOW.indexOf(j.status) + 1]); return; }
 const o = e.target.closest('[data-open]'); if (o && !e.target.closest('a')) { openItem(o.dataset.open); return; }
 if (e.target.closest('[data-close]') || e.target.id === 'scrim') closeD();
 if (e.target.closest('#nav a')) $('#side').classList.remove('open');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeD(); });
addEventListener('hashchange', () => { closeD(); view = location.hash.slice(1) || 'dash'; if (!VIEWS.includes(view)) view = 'dash'; render(); });
addEventListener('storage', () => render());
$('#newItem').onclick = () => openItem(null);
$('#q').oninput = e => { q = e.target.value.trim(); if (view === 'dash') { view = 'board'; location.hash = 'board'; } else render(); };
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem(LK, lang); render(); if (openId) openItem(openId); };
$('#reset').onclick = () => { if (confirm(t('resetQ'))) { DB.reset(); render(); } };
$('#menu').onclick = () => $('#side').classList.toggle('open');
render();
})();
