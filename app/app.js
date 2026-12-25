/* Màn hình chính (launcher) cho webOS TV.
   Đọc cài đặt từ config.js, vẽ các ô, cho chọn bằng remote và mở ứng dụng.
   Không cần sửa file này để đổi giao diện — chỉ sửa config.js. */
(function () {
  "use strict";

  var CH = window.CAU_HINH || {};
  var DS = Array.isArray(CH.oUngDung) ? CH.oUngDung.slice(0) : [];
  var man = document.getElementById("man-hinh");
  var luoi = document.getElementById("luoi");
  var chon = 0;          // ô đang chọn
  var soCot = DS.length > 4 ? 3 : 2;

  /* ---- Gọi dịch vụ Luna của TV (mở ứng dụng khác) ---- */
  function lunaGoi(uri, method, params) {
    var payload = JSON.stringify(params || {});
    // Cách 1: thư viện webOSTV (nếu có)
    if (window.webOS && window.webOS.service && window.webOS.service.request) {
      try {
        window.webOS.service.request(uri, { method: method, parameters: params || {},
          onFailure: function (e) { console.log("launch loi:", JSON.stringify(e)); } });
        return;
      } catch (e) { /* rơi xuống cách 2 */ }
    }
    // Cách 2: PalmServiceBridge (có sẵn trong app webOS)
    try {
      var bridge = new window.PalmServiceBridge();
      bridge.onservicecallback = function (s) {
        try { var r = JSON.parse(s); if (r && r.returnValue === false) console.log("launch loi:", s); }
        catch (err) {}
      };
      bridge.call(uri + "/" + method, payload);
    } catch (e) {
      console.log("Khong goi duoc Luna (dang chay ngoai TV?):", e);
    }
  }

  function moUngDung(id) {
    if (!id) return;
    lunaGoi("luna://com.webos.applicationManager", "launch", { id: id, params: {} });
  }

  /* ---- Vẽ các ô ---- */
  function veLuoi() {
    luoi.innerHTML = "";
    if (soCot === 3) luoi.classList.add("nhieu");
    DS.forEach(function (o, i) {
      var nut = document.createElement("button");
      nut.className = "o" + (i === chon ? " chon" : "");
      nut.style.background = o.mau || "#2a3446";
      nut.setAttribute("aria-label", o.ten || "");
      nut.setAttribute("data-i", String(i));

      var bt = document.createElement("div");
      bt.className = "bieu-tuong";
      bt.style.background = o.chuNen || "#ffffff";
      bt.style.color = o.mauChu || o.mau || "#111";
      bt.textContent = o.chu || "";

      var khoi = document.createElement("div");
      var ten = document.createElement("div");
      ten.className = "ten"; ten.textContent = o.ten || "";
      khoi.appendChild(ten);
      if (o.phu) { var phu = document.createElement("div"); phu.className = "phu"; phu.textContent = o.phu; khoi.appendChild(phu); }

      nut.appendChild(bt);
      nut.appendChild(khoi);
      nut.addEventListener("click", function () { chon = i; capNhatChon(); moUngDung(o.id); });
      nut.addEventListener("mouseenter", function () { chon = i; capNhatChon(); });
      luoi.appendChild(nut);
    });
  }

  function capNhatChon() {
    var cac = luoi.querySelectorAll(".o");
    for (var i = 0; i < cac.length; i++) cac[i].classList.toggle("chon", i === chon);
  }

  /* ---- Điều khiển bằng remote ---- */
  function diChuyen(dx, dy) {
    var n = DS.length;
    if (!n) return;
    if (dx) { chon = (chon + dx + n) % n; }
    if (dy) { var m = chon + dy * soCot; if (m >= 0 && m < n) chon = m; }
    capNhatChon();
  }

  document.addEventListener("keydown", function (e) {
    switch (e.keyCode) {
      case 37: diChuyen(-1, 0); e.preventDefault(); break; // ◀
      case 39: diChuyen(1, 0);  e.preventDefault(); break; // ▶
      case 38: diChuyen(0, -1); e.preventDefault(); break; // ▲
      case 40: diChuyen(0, 1);  e.preventDefault(); break; // ▼
      case 13: if (DS[chon]) moUngDung(DS[chon].id); e.preventDefault(); break; // OK
      default: break; // Back (461) không làm gì -> ở lại màn hình chính
    }
  });

  /* ---- Đồng hồ + ngày tiếng Việt ---- */
  var THU = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  function hai(n) { return n < 10 ? "0" + n : "" + n; }
  function capNhatGio() {
    var d = new Date();
    var gio = d.getHours(), phut = d.getMinutes();
    var chuoiGio;
    if (CH.gio24 === false) {
      var sc = gio < 12 ? "SA" : "CH"; var g12 = gio % 12; if (g12 === 0) g12 = 12;
      chuoiGio = g12 + ":" + hai(phut) + " " + sc;
    } else {
      chuoiGio = gio + ":" + hai(phut);
    }
    document.getElementById("dong-ho").textContent = chuoiGio;
    document.getElementById("ngay").textContent = THU[d.getDay()] + ", " + d.getDate() + " tháng " + (d.getMonth() + 1);
  }

  /* ---- Khởi động ---- */
  function batDau() {
    man.className = CH.nen === "sang" ? "nen-sang" : "nen-toi";
    document.documentElement.style.setProperty("--s", String(CH.coChu || 1));
    document.getElementById("loi-chao").textContent = CH.loiChao || "";
    document.getElementById("nhac").style.display = (CH.hienNhacThaoTac === false) ? "none" : "";
    veLuoi();
    capNhatGio();
    setInterval(capNhatGio, 10000);
    window.addEventListener("focus", capNhatGio);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", batDau);
  else batDau();
})();
