// Dựng trang bài tập từ một khối dữ liệu (data-messi.js, data-chelsea.js).
export const KIDS = [['messi', 'Messi'], ['chelsea', 'Chelsea']];
const TZ = 'Asia/Ho_Chi_Minh';
const iso = d => new Intl.DateTimeFormat('en-CA', {timeZone: TZ}).format(d);
const asDate = s => new Date(s + 'T12:00:00Z');
const dow = s => asDate(s).getUTCDay();
const addDays = (s, n) => { const d = asDate(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const diffDays = (a, b) => Math.round((asDate(b) - asDate(a)) / 86400000);
const DAYS = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
const ROWS = ['', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy'];
const short = s => s.slice(8, 10) + '/' + s.slice(5, 7);
const label = s => DAYS[dow(s)] + ', ' + short(s);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

export function days() {
  const today = iso(new Date());
  let next = addDays(today, 1);
  while (dow(next) === 0 || dow(next) === 6) next = addDays(next, 1);
  return {today, next, tomorrow: addDays(today, 1)};
}
// Dữ liệu luôn tải bản mới nhất, không dùng bản lưu tạm của trình duyệt.
export async function loadData(kid) { return (await import('./data-' + kid + '.js?t=' + Date.now())).default; }

function ticksOf(kid) {
  const KEY = 'baitap-' + kid + '-v1';
  let t = {};
  try { t = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { t = {}; }
  return {t, save: () => { try { localStorage.setItem(KEY, JSON.stringify(t)); } catch {} }};
}
const countdown = (today, d) => { const n = diffDays(today, d); return n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : 'Còn ' + n + ' ngày'; };

// Tóm tắt cho trang chọn bạn
export function summary(D) {
  const {today, next} = days(), {t} = ticksOf(D.kid);
  const done = it => it.id in t ? t[it.id] === true : it.done === true;
  const mine = D.tasks.filter(x => x.due <= next && (x.due >= today || !done(x)));
  const exam = D.exams.filter(x => x.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  return {total: mine.length, left: mine.filter(x => !done(x)).length, next,
    exam: exam ? countdown(today, exam.date).toLowerCase() + ' thi ' + exam.subject + (exam.time ? ' lúc ' + exam.time : '') : ''};
}
export {label};

export function start(D) {
  const {today, next, tomorrow} = days();
  const {t: ticks, save} = ticksOf(D.kid);
  const isDone = it => it.id in ticks ? ticks[it.id] === true : it.done === true;
  const tasks = [...D.tasks].sort((a, b) => a.due.localeCompare(b.due));
  const late = tasks.filter(x => x.due < today && !isDone(x));
  const now = tasks.filter(x => x.due >= today && x.due <= next);
  const later = tasks.filter(x => x.due > next);
  const tonight = [...late, ...now];
  const exams = D.exams.filter(x => x.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const examsNext = exams.filter(x => x.date === next);
  const tkbRow = D.tkb.find(r => r[0] === dow(next));
  const subjects = tkbRow ? [...new Set((tkbRow[1] + ', ' + tkbRow[2]).split(',').map(s => s.replace(/\(\d+\)/, '').trim()).filter(Boolean))] : [];
  const refreshers = [];

  const row = (it, body, extra) => {
    const li = el('li', 'item' + (isDone(it) ? ' done' : ''));
    const cb = el('input'); cb.type = 'checkbox'; cb.checked = isDone(it); cb.id = 'cb-' + it.id;
    cb.addEventListener('change', () => { ticks[it.id] = cb.checked; save(); li.classList.toggle('done', cb.checked); refreshers.forEach(f => f()); });
    const txt = el('label', 'txt'); txt.htmlFor = cb.id;
    if (it.subject) txt.append(el('span', 'chip', it.subject));
    txt.append(document.createTextNode(body));
    [].concat(it.detail || []).forEach(d => txt.append(el('span', 'detail', d)));
    if (extra) txt.append(el('span', 'detail warn', extra));
    li.append(cb, txt);
    return li;
  };
  const section = (title, side, cls) => {
    const s = el('section', cls), h = el('div', 'head');
    h.append(el('h2', null, title)); if (side) h.append(side);
    s.append(h); return s;
  };
  const kv = (k, v) => { const d = el('div', 'kv'); d.append(el('span', 'k', k), el('span', 'v', v)); return d; };

  const main = document.querySelector('main');
  main.replaceChildren();

  // Đầu trang
  const header = el('header'), nav = el('nav', 'kids');
  nav.setAttribute('aria-label', 'Chọn bạn');
  KIDS.forEach(([k, name]) => { const a = el('a', null, name); a.href = k + '.html'; if (k === D.kid) a.setAttribute('aria-current', 'page'); nav.append(a); });
  header.append(nav, el('h1', null, 'Bài tập hàng ngày của ' + D.name),
    el('div', 'muted', [D.klass, D.tkbName, 'Hôm nay ' + label(today)].filter(Boolean).join(' · ')),
    el('div', 'muted', 'Mẹ cập nhật lúc ' + D.updated.slice(11) + ' ngày ' + short(D.updated.slice(0, 10)) + '.'));
  const links = el('div', 'links'), vn = el('a', 'btn', 'Mở vnEdu');
  vn.href = 'https://vnedu.vn/'; vn.target = '_blank'; vn.rel = 'noopener';
  links.append(vn, el('span', 'muted', 'Xem điểm, thông báo của trường (cần đăng nhập)'));
  header.append(links);
  main.append(header);

  // 1. Tối nay làm gì
  const copy = el('button', 'btn', 'Chép tin nhắn gửi gia đình'); copy.type = 'button';
  const sN = section(next === tomorrow ? 'Tối nay làm gì' : 'Cần chuẩn bị', copy, 'tonight');
  sN.append(el('div', 'lead', 'Để sẵn sàng cho ' + label(next)));
  if (examsNext.length) {
    const ex = el('div', 'alert');
    ex.append(el('strong', null, cap(label(next)) + ' có ' + examsNext.length + ' bài thi, kiểm tra'));
    examsNext.forEach(x => ex.append(el('div', null, (x.time ? x.time + ' · ' : '') + x.subject + (x.note ? ' (' + x.note + ')' : ''))));
    sN.append(ex);
  }
  const prog = el('div', 'prog'), bar = el('div', 'bar'), fill = el('div', 'fill'), ptxt = el('div', 'muted');
  bar.append(fill); prog.append(bar, ptxt);
  const paintProg = () => {
    const n = tonight.filter(isDone).length, all = tonight.length;
    fill.style.width = (all ? Math.round(n / all * 100) : 0) + '%';
    ptxt.textContent = !all ? '' : n === all ? 'Xong hết ' + all + ' việc rồi, giỏi lắm!' : 'Đã xong ' + n + '/' + all + ' việc';
    prog.classList.toggle('full', all > 0 && n === all);
  };
  refreshers.push(paintProg);
  if (tonight.length) {
    sN.append(prog);
    if (late.length) {
      sN.append(el('div', 'group late', 'Còn nợ từ trước'));
      const ul = el('ul', 'list'); late.forEach(x => ul.append(row(x, x.text, 'Hạn ' + label(x.due)))); sN.append(ul);
    }
    if (now.length) {
      if (late.length) sN.append(el('div', 'group', 'Cho ' + label(next)));
      const ul = el('ul', 'list'); now.forEach(x => ul.append(row(x, x.text, x.due === today && today !== next ? 'Hạn hôm nay' : ''))); sN.append(ul);
    }
  } else sN.append(el('div', 'empty', D.tkb.length || D.tasks.length ? 'Chưa có việc nào cho ngày này.' : 'Chưa có bài. Mẹ sẽ cập nhật khi cô báo bài.'));
  if (tkbRow) {
    const info = el('div', 'info');
    info.append(el('div', 'group', 'Lịch học ' + label(next)), kv('Sáng', tkbRow[1]), kv('Chiều', tkbRow[2]), kv('Soạn cặp', 'Sách vở ' + subjects.join(', ')));
    if (examsNext.length) info.append(el('div', 'muted', 'Ngày có lịch thi, lịch học có thể thay đổi theo thông báo của cô.'));
    sN.append(info);
  }
  const box = el('textarea'); box.id = 'msgbox'; box.readOnly = true; box.setAttribute('aria-label', 'Tin nhắn gửi gia đình');
  sN.append(box, el('div', 'muted foot', 'Bấm vào ô vuông khi làm xong. Dấu "đã xong" chỉ lưu trên máy này.'));
  main.append(sN);
  paintProg();

  // 2. Các ngày sau
  if (later.length) {
    const sL = section('Các ngày sau');
    const byDay = new Map();
    later.forEach(x => { if (!byDay.has(x.due)) byDay.set(x.due, []); byDay.get(x.due).push(x); });
    [...byDay.keys()].sort().forEach(d => {
      sL.append(el('div', 'group', 'Cho ' + label(d) + ' · ' + countdown(today, d).toLowerCase()));
      const ul = el('ul', 'list'); byDay.get(d).forEach(x => ul.append(row(x, x.text))); sL.append(ul);
    });
    main.append(sL);
  }

  // 3. Lịch thi
  const sE = section('Lịch thi, kiểm tra');
  if (!exams.length) sE.append(el('div', 'empty', 'Chưa có lịch thi sắp tới.'));
  exams.forEach(x => {
    const d = el('div', 'exam' + (x.date <= next ? ' soon' : ''));
    const w = el('div', 'whenbox'); w.append(el('span', 'when', label(x.date) + (x.time ? ' · ' + x.time : '')), el('span', 'tag', countdown(today, x.date)));
    const b = el('div'); b.append(el('div', 'subj', x.subject));
    if (x.content) b.append(el('div', 'note', 'Nội dung: ' + x.content));
    if (x.note) b.append(el('div', 'note', x.note));
    d.append(w, b); sE.append(d);
  });
  main.append(sE);

  // 4. Phụ huynh lưu ý
  const notes = (D.notes || []).filter(n => !n.until || n.until >= today);
  if (notes.length) {
    const sP = section('Phụ huynh lưu ý');
    const ul = el('ul', 'plain'); notes.forEach(n => ul.append(el('li', null, n.text + (n.until ? ' (hạn ' + short(n.until) + ')' : '')))); sP.append(ul);
    main.append(sP);
  }

  // 5. Thời khóa biểu
  const sK = section('Thời khóa biểu', D.tkbNote ? el('span', 'muted', D.tkbNote) : null);
  if (!D.tkb.length) sK.append(el('div', 'empty', 'Chưa có thời khóa biểu.'));
  else {
    const wrap = el('div', 'tkb-wrap'), table = el('table'), thead = el('thead'), hr = el('tr'), tb = el('tbody');
    ['Thứ', 'Sáng', 'Chiều'].forEach(x => { const th = el('th', null, x); th.scope = 'col'; hr.append(th); });
    thead.append(hr);
    D.tkb.forEach(([d, am, pm]) => {
      const tr = el('tr'), th = el('th', null, ROWS[d]); th.scope = 'row';
      if (d === dow(today)) { tr.classList.add('now'); th.append(el('span', 'tag', 'Hôm nay')); }
      if (d === dow(next)) { tr.classList.add('next'); th.append(el('span', 'tag', 'Chuẩn bị')); }
      tr.append(th, el('td', null, am), el('td', null, pm)); tb.append(tr);
    });
    table.append(thead, tb); wrap.append(table);
    sK.append(wrap, el('div', 'muted legend', 'Số trong ngoặc là số tiết. Hàng tô vàng là buổi học kế tiếp cần chuẩn bị.'));
  }
  main.append(sK);

  // 6. Đề ôn
  const pc = el('span', 'muted');
  const sO = section('Đề ôn', pc);
  const paintPapers = () => { pc.textContent = D.papers.length ? 'Đã làm ' + D.papers.filter(isDone).length + '/' + D.papers.length + ' đề' : ''; };
  refreshers.push(paintPapers); paintPapers();
  if (!D.papers.length) sO.append(el('div', 'empty', 'Chưa có đề ôn nào.'));
  else { const ul = el('ul', 'list'); D.papers.forEach(p => ul.append(row(p, p.title))); sO.append(ul); }
  main.append(sO);

  // Tin nhắn gửi gia đình
  copy.addEventListener('click', async () => {
    const mine = tonight.filter(x => !isDone(x));
    const lines = ['VIỆC HỌC CỦA ' + D.name.toUpperCase() + ' (' + label(today) + ')', 'Chuẩn bị cho ' + label(next), ''];
    if (examsNext.length) { lines.push('Thi, kiểm tra:'); examsNext.forEach(x => lines.push('- ' + (x.time ? x.time + ' ' : '') + x.subject + (x.note ? ' (' + x.note + ')' : ''))); lines.push(''); }
    lines.push('Việc cần làm:');
    if (!mine.length) lines.push('- Không còn việc nào chưa xong.');
    mine.forEach(x => lines.push('- ' + (x.subject ? x.subject + ': ' : '') + x.text + (x.detail ? ' (' + [].concat(x.detail).join('; ') + ')' : '')));
    if (tkbRow) lines.push('', 'Lịch học:', 'Sáng: ' + tkbRow[1], 'Chiều: ' + tkbRow[2], 'Soạn cặp: sách vở ' + subjects.join(', '));
    const text = lines.join('\n');
    try { await navigator.clipboard.writeText(text); copy.textContent = 'Đã chép'; setTimeout(() => copy.textContent = 'Chép tin nhắn gửi gia đình', 2000); }
    catch { box.value = text; box.style.display = 'block'; box.focus(); box.select(); }
  });
}
