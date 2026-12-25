/*
  ====== CÀI ĐẶT GIAO DIỆN — SỬA Ở ĐÂY LÀ ĐỦ ======
  File này để đổi nhanh mọi thứ mà không cần biết lập trình.
  Sửa xong thì cài lại app lên TV (xem HUONG-DAN.md).
*/
window.CAU_HINH = {

  // Nền: "toi" (tối, dễ nhìn ban đêm) hoặc "sang" (sáng)
  nen: "toi",

  // Cỡ chữ chung: 1.0 = chuẩn. Muốn to hơn nữa cho dễ đọc: 1.1, 1.2, 1.3 ...
  coChu: 1.0,

  // Lời chào ở góc trên. Để "" nếu không muốn hiện.
  loiChao: "Chào bác",

  // Đồng hồ 24 giờ (true) hay 12 giờ sáng/chiều (false)
  gio24: true,

  // Dòng nhắc thao tác ở dưới cùng (true = hiện)
  hienNhacThaoTac: true,

  /*
    DANH SÁCH Ô ỨNG DỤNG — thêm / bớt / đổi thứ tự tuỳ ý.
    Mỗi ô:
      id    : mã ứng dụng trên TV (xem danh sách mã ở cuối file)
      ten   : tên to hiển thị
      phu   : dòng chữ nhỏ mô tả (để "" nếu không cần)
      mau   : màu nền của ô (mã màu #......)
      chu   : 1-2 ký tự in trong ô vuông nhỏ (vd "N", "F")
      mauChu: màu của ký tự đó (không ghi thì tự chọn)

    Đang để 4 ô (vừa to, vừa đơn giản). 2 ô trên là thứ người nhà hay xem.
  */
  oUngDung: [
    { id: "com.webos.app.hdmi1",  ten: "Đầu nối ngoài", phu: "Đầu thu, đầu đĩa (HDMI)", mau: "#2a3446", chu: "▣", mauChu: "#8aa0c0" },
    { id: "youtube.leanback.v4",  ten: "YouTube",       phu: "Video, ca nhạc",        mau: "#e11313", chu: "▶" },
    { id: "netflix",              ten: "Netflix",       phu: "Phim bộ, phim lẻ",      mau: "#141414", chu: "N", mauChu: "#e50914" },
    { id: "com.apple.appletv",    ten: "Apple TV",      phu: "Phim và chương trình",  mau: "#1b1b1f", chu: "tv", mauChu: "#111111" }
  ]

  /*
    ====== MÃ ỨNG DỤNG CÓ SẴN (dùng cho "id" ở trên) ======
      Cổng HDMI 1..4        : com.webos.app.hdmi1 ... com.webos.app.hdmi4
      YouTube               : youtube.leanback.v4
      Netflix               : netflix
      Apple TV              : com.apple.appletv
      Truyền hình (Live TV) : com.webos.app.livetv
      Trình duyệt web        : com.webos.app.browser
      Cài đặt TV            : com.palm.app.settings
    Muốn thêm app khác (FPT Play, VTV Go...): mình lấy đúng mã từ TV khi cài.
  */
};
