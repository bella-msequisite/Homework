// Dựng trang bài tập từ một khối dữ liệu (data-messi.js, data-chelsea.js).
const KIDS = [['messi', 'Messi'], ['chelsea', 'Chelsea']];
const TZ = 'Asia/Ho_Chi_Minh';
const iso = d => new Intl.DateTimeFormat('en-CA', {timeZone: TZ}).format(d);
const asDate = s => new Date(s + 'T12:00:00Z');
const dow = s => asDate(s).getUTCDay();
const addDays = (s, n) => { const d = asDate(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const DAYS = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
const ROWS = ['', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy'];
const short = s => s.slice(8, 10) + '/' + s.slice(5, 7);
const label = s => DAYS[dow(s)] + ', ' + short(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

export function start(D) {
  const today = iso(new Date());
  let nextSchool = addDays(today, 1);
  while (dow(nextSchool) === 0 || dow(nextSchool) === 6) nextSchool = addDays(nextSchool, 1);

  const KEY = 'baitap-' + D.kid + '-v1';
  let ticks = {};
  try { ticks = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { ticks = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ticks)); } catch {} };
  const isDone = it => it.id in ticks ? ticks[it.id] === true : it.done === true;
  const tasks = [...D.tasks].sort((a, b) => a.due.localeCompare(b.due));

  const row = (it, body) => {
    const li = el('li', 'item' + (isDone(it) ? ' done' : ''));
    const cb = el('input'); cb.type = 'checkbox'; cb.checked = isDone(it); cb.id = 'cb-' + it.id;
    cb.addEventListener('change', () => { ticks[it.id] = cb.checked; save(); li.classList.toggle('done', cb.checked); });
    const txt = el('label', 'txt'); txt.htmlFor = cb.id;
    if (it.subject) txt.append(el('span', 'chip', it.subject));
    txt.append(document.createTextNode(body));
    li.append(cb, txt);
    return li;
  };
  const section = (title, side) => {
    const s = el('section'), h = el('div', 'head');
    h.append(el('h2', null, title)); if (side) h.append(side);
    s.append(h); return s;
  };

  const main = document.querySelector('main');
  // Đầu trang
  const header = el('header'), nav = el('nav', 'kids');
  KIDS.forEach(([k, name]) => { const a = el('a', null, name); a.href = k + '.html'; if (k === D.kid) a.setAttribute('aria-current', 'page'); nav.append(a); });
  header.append(nav, el('h1', null, 'Bài tập hàng ngày của ' + D.name),
    el('div', 'muted', [D.klass, D.tkbName, 'Hôm nay ' + label(today)].filter(Boolean).join(' · ')),
    el('div', 'muted', 'Cập nhật lúc ' + D.updated.slice(11) + ' ngày ' + short(D.updated.slice(0, 10)) + '.'));
  main.append(header);

  // Việc cần làm
  const copy = el('button', 'btn', 'Chép tin nhắn gửi gia đình'); copy.type = 'button';
  const sT = section('Việc cần làm', copy);
  const late = tasks.filter(t => t.due < today && !isDone(t)), coming = tasks.filter(t => t.due >= today);
  if (!late.length && !coming.length) sT.append(el('div', 'empty', 'Chưa có việc nào.'));
  const group = (title, items, cls) => {
    sT.append(el('div', 'group' + (cls ? ' ' + cls : ''), title));
    const ul = el('ul', 'list'); items.forEach(t => ul.append(row(t, t.text))); sT.append(ul);
  };
  if (late.length) group('Còn nợ từ trước', late, 'late');
  const byDay = new Map();
  coming.forEach(t => { if (!byDay.has(t.due)) byDay.set(t.due, []); byDay.get(t.due).push(t); });
  [...byDay.keys()].sort().forEach(d => group('Cho ' + label(d) + (d === nextSchool ? ' (làm tối nay)' : ''), byDay.get(d)));
  const box = el('textarea'); box.id = 'msgbox'; box.readOnly = true; box.setAttribute('aria-label', 'Tin nhắn gửi gia đình');
  sT.append(box, el('div', 'muted foot', 'Dấu "đã xong" chỉ lưu trên máy này. Việc mới do mẹ cập nhật mỗi ngày.'));
  main.append(sT);

  // Lịch thi
  const sE = section('Lịch thi, kiểm tra');
  const exams = D.exams.filter(x => x.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  if (!exams.length) sE.append(el('div', 'empty', 'Chưa có lịch thi sắp tới.'));
  exams.forEach(x => {
    const d = el('div', 'exam' + (x.date <= nextSchool ? ' soon' : ''));
    const w = el('div'); w.append(el('span', 'when', label(x.date) + (x.time ? ' · ' + x.time : '')));
    d.append(w, el('div', null, x.subject));
    if (x.note) d.append(el('div', 'note', x.note));
    sE.append(d);
  });
  main.append(sE);

  // Thời khóa biểu
  const sK = section('Thời khóa biểu', D.tkbNote ? el('span', 'muted', D.tkbNote) : null);
  if (!D.tkb.length) sK.append(el('div', 'empty', 'Chưa có thời khóa biểu.'));
  else {
    const wrap = el('div', 'tkb-wrap'), table = el('table'), thead = el('thead'), hr = el('tr'), tb = el('tbody');
    ['Thứ', 'Sáng', 'Chiều'].forEach(t => { const th = el('th', null, t); th.scope = 'col'; hr.append(th); });
    thead.append(hr);
    D.tkb.forEach(([d, am, pm]) => {
      const tr = el('tr'), th = el('th', null, ROWS[d]); th.scope = 'row';
      if (d === dow(nextSchool)) tr.classList.add('next');
      if (d === dow(today)) tr.classList.add('now');
      tr.append(th, el('td', null, am), el('td', null, pm)); tb.append(tr);
    });
    table.append(thead, tb); wrap.append(table);
    const lg = el('div', 'muted legend'); lg.append('Số trong ngoặc là số tiết. ', el('b', null, 'Tô vàng'), ' là buổi học kế tiếp cần chuẩn bị.');
    sK.append(wrap, lg);
  }
  main.append(sK);

  // Đề ôn
  const sP = section('Đề ôn', el('span', 'muted', 'Đánh dấu đề đã làm xong'));
  if (!D.papers.length) sP.append(el('div', 'empty', 'Chưa có đề ôn nào.'));
  else { const ul = el('ul', 'list'); D.papers.forEach(p => ul.append(row(p, p.title))); sP.append(ul); }
  main.append(sP);

  // Tin nhắn gửi gia đình
  copy.addEventListener('click', async () => {
    const mine = tasks.filter(t => !isDone(t) && t.due <= nextSchool);
    const lines = ['Việc tối nay của ' + D.name + ' (' + short(today) + ') để chuẩn bị cho ' + label(nextSchool) + ':'];
    if (!mine.length) lines.push('- Không còn việc nào chưa xong.');
    mine.forEach(t => lines.push('- ' + (t.subject ? t.subject + ': ' : '') + t.text));
    const ex = D.exams.filter(x => x.date === nextSchool).sort((a, b) => a.time.localeCompare(b.time));
    if (ex.length) { lines.push('', 'Lịch thi ' + label(nextSchool) + ':'); ex.forEach(x => lines.push('- ' + (x.time ? x.time + ' ' : '') + x.subject + (x.note ? ' (' + x.note + ')' : ''))); }
    const text = lines.join('\n');
    try { await navigator.clipboard.writeText(text); copy.textContent = 'Đã chép'; setTimeout(() => copy.textContent = 'Chép tin nhắn gửi gia đình', 2000); }
    catch { box.value = text; box.style.display = 'block'; box.focus(); box.select(); }
  });
}
