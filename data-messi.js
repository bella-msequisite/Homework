// Dữ liệu trang Messi. Mỗi lần cập nhật chỉ sửa file này.
// Giữ nguyên id của việc cũ để dấu "đã xong" trên máy mọi người không bị mất.
export default {
  kid: 'messi', name: 'Messi', klass: 'Lớp 6/4', tkbName: 'Thời khóa biểu số 5',
  updated: '2026-12-23 16:40',
  tasks: [
    {id:'t-20261224-lsdl', subject:'LSĐL', due:'2026-12-24', text:'Ôn Lịch sử và Địa lí (thi 13:30 thứ Năm 24/12)', detail:[
      '1. Trắc nghiệm: ôn trong Gợi ý ôn tập / Đề cương',
      '2. Đúng - Sai (ôn SGK): Lịch sử bài Hy Lạp và La Mã cổ đại; Địa lí bài Quá trình nội sinh và ngoại sinh',
      '3. Điền khuyết Địa lí: Bài 12 SGK Núi lửa và động đất, ôn thật kỹ',
      '4. Tự luận: ôn kỹ trong Gợi ý ôn tập / Đề cương, xem kỹ 2 mục lưu ý ở phần Tự luận']},
    {id:'t-20261224-khtn', subject:'KHTN', due:'2026-12-24', text:'Ôn KHTN theo đề cương (thi 15:00 thứ Năm 24/12)'},
    {id:'t-20261224-dungcu-khtn', subject:'KHTN', due:'2026-12-24', text:'Soạn dụng cụ thi KHTN: 2 bút bi mực xanh, 2 bút chì 2B gọt sẵn, gôm mềm, thước kẻ, máy tính cầm tay', detail:'Bút chì 2B chỉ để tô đáp án trắc nghiệm, tô đậm và kín ô, đổi đáp án thì tẩy thật sạch. Bút bi xanh để ghi thông tin và làm tự luận, không dùng để tô trắc nghiệm.'},
    {id:'t-20261224-chuanbi', subject:'Khác', due:'2026-12-24', text:'Soạn đồng phục và 3 bút xanh, có mặt ở trường lúc 13:00'}
  ],
  exams: [
    {id:'e-20261224-lsdl', date:'2026-12-24', time:'13:30', subject:'Lịch sử và Địa lí (cuối kì)', content:'Trắc nghiệm và tự luận theo Gợi ý ôn tập / Đề cương; Đúng - Sai về Hy Lạp và La Mã cổ đại, Quá trình nội sinh và ngoại sinh; Điền khuyết Địa lí bài 12 Núi lửa và động đất', note:'Có mặt 13:00, mặc đồng phục, mang 3 bút xanh'},
    {id:'e-20261224-khtn', date:'2026-12-24', time:'15:00', subject:'KHTN (cuối kì)', note:'Mang 2 bút bi mực xanh, 2 bút chì 2B gọt sẵn, gôm mềm, thước kẻ, máy tính cầm tay. Bút chì chỉ tô trắc nghiệm, bút bi ghi thông tin và làm tự luận.'}
  ],
  notes: [
    {id:'n-20261223-hocphi', text:'Cô nhắc: một số phụ huynh chưa hoàn tất học phí. Kiểm tra và thanh toán; tra phiếu báo qua link Yoyo cô gửi trong nhóm Zalo lớp hoặc theo mã học sinh trên phiếu báo.'}
  ],
  tkbNote: 'Áp dụng từ 16/11/2026, bán trú',
  tkb: [
    [1, 'HĐTN (2), Văn (2)', 'LSĐL, GDTC (2)'],
    [2, 'KHTN, Tích hợp (3)', 'Công nghệ, Văn (2)'],
    [3, 'Ngoại ngữ, Nhạc, Năng lực số, GDCD', 'GDĐP, Tin QT, Toán'],
    [4, 'Tích hợp (2), Toán (2)', 'Mĩ thuật, LSĐL (2)'],
    [5, 'HĐTN, Tin, KHTN, STEM', 'Tích hợp (3)']
  ],
  papers: [
    {id:'p-toan-1', subject:'Toán', title:'Toán số nguyên, đề 1'},
    {id:'p-toan-2', subject:'Toán', title:'Toán số nguyên, đề 2'},
    {id:'p-toan-3', subject:'Toán', title:'Toán số nguyên, đề 3'},
    {id:'p-khtn', subject:'KHTN', title:'Đề ôn KHTN'},
    {id:'p-gdcd', subject:'GDCD', title:'Đề ôn GDCD'},
    {id:'p-congnghe', subject:'Công nghệ', title:'Đề ôn Công nghệ'},
    {id:'p-tin', subject:'Tin', title:'Đề ôn Tin học'},
    {id:'p-speaking', subject:'Ngoại ngữ', title:'Chủ đề luyện nói tiếng Anh'}
  ]
};
