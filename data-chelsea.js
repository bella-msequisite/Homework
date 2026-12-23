// Dữ liệu trang Chelsea. Chưa có thời khóa biểu.
// Giữ nguyên id của việc cũ để dấu "đã xong" trên máy mọi người không bị mất.
export default {
  kid: 'chelsea', name: 'Chelsea', klass: 'Lớp 3/6', tkbName: '',
  updated: '2026-12-23 16:36',
  tasks: [
    {id:'t-20261224-tienganh', subject:'Tiếng Anh', due:'2026-12-24', text:'Ôn kiểm tra cuối kì 1 Tiếng Anh (phần nói)'},
    {id:'t-20261224-toan', subject:'Toán', due:'2026-12-24', text:'Xem trang 109, 110'},
    {id:'t-20261224-mithuat', subject:'Mĩ thuật', due:'2026-12-24', text:'Mang 1 tờ giấy A5 và bút màu để kiểm tra Mĩ thuật'},
    {id:'t-20261224-kns', subject:'KNS', due:'2026-12-24', text:'Học KNS'},
    {id:'t-20261224-qua', subject:'Khác', due:'2026-12-24', text:'Mang quà đã chuẩn bị để vui Giáng sinh tại lớp'}
  ],
  exams: [
    {id:'e-20261224-tienganh', date:'2026-12-24', time:'', subject:'Tiếng Anh cuối kì 1 (nói)', note:''},
    {id:'e-20261224-mithuat', date:'2026-12-24', time:'', subject:'Mĩ thuật', note:'Mang 1 tờ giấy A5 và bút màu'}
  ],
  notes: [], tkbNote: '', tkb: [], papers: []
};
