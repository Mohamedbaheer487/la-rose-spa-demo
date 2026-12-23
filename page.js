(() => {
const { $, $$, tx, scene, reserve, start, hooks } = LUX;
const win = $('.win'), wi = $('.win img'), wd = $('.wd'), o1 = $('.o1'), o2 = $('.o2'), o3 = $('.o3');
scene('.open', p => {
 const vw = innerWidth, vh = $('.open .stage').clientHeight, phone = vw < 900, t = Math.min(1, p / .72), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, w0 = phone ? Math.min(vw * .7, vh * .4) : vh * .5, h0 = phone ? vh * .56 : vh * .6;
 win.style.setProperty('--mw', (w0 + (vw * 1.02 - w0) * Math.pow(e, .9) + vw * .9 * Math.pow(e, 4)).toFixed(1) + 'px'); win.style.setProperty('--mh', (h0 + (vh * 1.95 - h0) * e).toFixed(1) + 'px');
 wi.style.transform = `translate3d(0,${((1 - e) * 13).toFixed(2)}%,0) scale(${(1.22 - .2 * e).toFixed(3)})`; o1.style.transform = `translate3d(0,${(-e * 150).toFixed(1)}px,0)`; o1.style.opacity = Math.max(0, 1 - e * 2.4); o2.style.opacity = Math.max(0, 1 - p * 7); wd.style.opacity = Math.max(0, Math.min(1, (p - .56) / .22)); o3.classList.toggle('on', p > .72);
});
/* ritual along the arch */
const R = [['bath', ['Moroccan bath', 'حمام مغربي'], 60, 'hammam'], ['stone', ['Hot stones', 'أحجار ساخنة'], 60, 'room'], ['massage', ['Deep massage', 'مساج عميق'], 60, 'room'], ['facial', ['Facial', 'عناية بالوجه'], 50, 'welcome'], ['rest', ['Tea and the swing', 'شاي وأرجوحة'], 30, 'swing']];
let on = ['bath', 'massage', 'rest'], cur = 'bath'; const L = $('#arcL'), P = $('#arcP'), len = P.getTotalLength(); L.style.strokeDasharray = len; L.style.strokeDashoffset = len;
const plan = () => { let m = +$('#rt').value.slice(0, 2) * 60; return R.filter(r => on.includes(r[0])).map(r => { const o = { r, at: m, end: m + r[2] }; m += r[2] + 10; return o; }); }, hm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
$('#arcI').innerHTML = [...new Set(R.map(r => r[3]))].map(i => `<img data-i="${i}" src="media/${i}.jpg" loading="lazy" alt="">`).join('');
function draw() {
 const S = plan(), n = S.length, big = innerWidth < 900; $('#arc').setAttribute('viewBox', big ? '0 -40 720 560' : '-170 -10 1060 530'); $('#opts').innerHTML = R.map(r => `<button type="button" data-k="${r[0]}" class="${on.includes(r[0]) ? 'on' : ''}" aria-pressed="${on.includes(r[0])}">${tx(r[1])}<small>${r[2]} ${tx(['min', 'دقيقة'])}</small></button>`).join('');
 const total = S.reduce((a, s) => a + s.r[2], 0) || 1; let acc = 0; $('#arcG').innerHTML = S.map((s, i) => { const f = n === 1 ? .5 : .12 + .76 * i / (n - 1), q = P.getPointAtLength(len * f), left = q.x < 330, mid = Math.abs(q.x - 360) < 40; acc += s.r[2]; const ax = mid ? 'middle' : left ? 'end' : 'start', dx = mid ? 0 : left ? -20 : 20, dy = mid ? -46 : -6, ins = big ? (left ? 'start' : 'end') : ax, ddx = big && !mid ? (left ? 22 : -22) : dx; return `<g style="animation-delay:${.35 + i * .16}s" direction="ltr"><circle cx="${q.x}" cy="${q.y}" r="${big ? 10 : 7}"/><text class="h" x="${q.x + ddx}" y="${q.y + dy}" text-anchor="${mid ? 'middle' : ins}">${hm(s.at)}</text><text x="${q.x + ddx}" y="${q.y + dy + (big ? 32 : 24)}" text-anchor="${mid ? 'middle' : ins}">${tx(s.r[1])}</text></g>`; }).join('');
 L.style.strokeDashoffset = n ? len * (1 - (n === 1 ? .5 : .88)) : len; const c = R.find(r => r[0] === cur); $$('#arcI img').forEach(i => i.classList.toggle('on', i.dataset.i === c[3]));
 $('#rs').textContent = n ? tx([`From ${hm(S[0].at)} to ${hm(S[n - 1].end)}, with ten quiet minutes in between.`, `من ${hm(S[0].at)} إلى ${hm(S[n - 1].end)}، مع عشر دقائق هادئة بين كل جلسة وأخرى.`]) : tx(['Choose at least one.', 'اختاري جلسة واحدة على الأقل.']); $('#rB').disabled = !n; $('#rB').style.opacity = n ? 1 : .4;
}
$('#opts').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; on = on.includes(k) ? on.filter(x => x !== k) : [...on, k]; cur = k; draw(); }; $('#rt').onchange = draw; hooks.push(draw); addEventListener('resize', draw);
$('#rB').onclick = () => { const S = plan(); if (!S.length) return; const t = i => S.map(s => `${s.r[1][i]} ${hm(s.at)}`).join(i ? '، ' : ', '), sv = S.map(s => s.r[0]).filter(x => x !== 'rest'); reserve({ svc: sv[0] || 'massage', time: $('#rt').value }, [t(0), t(1)], sv.length ? { services: sv } : undefined); };
$('#brB').onclick = () => reserve({ svc: 'bride', who: '3' });
start();
})();
