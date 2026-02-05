function heThongQuanLyThuVien() {
  let soLanThu = 0;
  let daDangNhap = false;
  const TAI_KHOAN_ADMIN = "admin";
  const MAT_KHAU_ADMIN = "12345";

  while (soLanThu < 3) {
    let tenDangNhap = prompt("Tên đăng nhập:");
    let matKhau = prompt("Mật khẩu:");

    if (tenDangNhap === TAI_KHOAN_ADMIN && matKhau === MAT_KHAU_ADMIN) {
      alert("Đăng nhập thành công!");
      daDangNhap = true;
      break;
    } else {
      soLanThu++;
      if (tenDangNhap !== TAI_KHOAN_ADMIN) {
        alert(`Sai tài khoản! Còn ${3 - soLanThu} lần thử.`);
      } else {
        alert(`Sai mật khẩu! Còn ${3 - soLanThu} lần thử.`);
      }
    }
  }

  if (!daDangNhap) {
    alert("Tài khoản đã bị khóa!");
    return;
  }

  let danhSachSach = ["Toán", "Văn", "Anh"];
  let luaChon;

  do {
    let menu = `--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Vui lòng chọn (1-7):`;

    luaChon = Number(prompt(menu));

    switch (luaChon) {
      case 1:
        let duLieuNhap = prompt(
          "Nhập danh sách tên sách (cách nhau bởi dấu phẩy):",
        );
        if (duLieuNhap) {
          let sachMoi = duLieuNhap.split(",");
          let soLuongThem = 0;

          for (let i = 0; i < sachMoi.length; i++) {
            let tenSach = sachMoi[i].trim();
            if (tenSach !== "") {
              danhSachSach.push(tenSach);
              soLuongThem++;
            }
          }
          alert(`Đã thêm thành công ${soLuongThem} cuốn sách mới.`);
        }
        break;

      case 2:
        console.clear();
        console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");
        if (danhSachSach.length === 0) {
          console.log("Thư viện hiện đang trống.");
        } else {
          let soThuTu = 1;
          for (let sach of danhSachSach) {
            console.log(`${soThuTu}. ${sach}`);
            soThuTu++;
          }
        }
        alert("Danh sách đã được in ra console (F12).");
        break;

      case 3:
        let tenCanTim = prompt("Nhập tên cuốn sách cần tìm:");
        if (danhSachSach.includes(tenCanTim)) {
          let viTri = danhSachSach.indexOf(tenCanTim);
          alert(
            `Sách "${tenCanTim}" được tìm thấy tại vị trí số ${viTri} trong mảng.`,
          );
        } else {
          alert(`Không tìm thấy sách "${tenCanTim}" trong kho.`);
        }
        break;

      case 4:
        let tenCu = prompt("Nhập tên sách cần sửa:");
        let viTriTimThay = danhSachSach.indexOf(tenCu);

        if (viTriTimThay !== -1) {
          let tenMoi = prompt(`Tìm thấy sách "${tenCu}". Nhập tên mới:`);
          if (tenMoi) {
            danhSachSach[viTriTimThay] = tenMoi;
            alert("Cập nhật thành công!");
          }
        } else {
          alert("Sách không tồn tại để sửa.");
        }
        break;

      case 5:
        danhSachSach.reverse();
        console.clear();
        console.log("--- KỆ SÁCH SAU KHI ĐẢO NGƯỢC ---");
        for (let chiSo in danhSachSach) {
          console.log(
            `Vị trí index [${chiSo}]: ${danhSachSach[chiSo]}`,
          );
        }
        alert("Thứ tự trên kệ đã thay đổi. Kiểm tra console.");
        break;

      case 6:
        let khoNgoai = ["Sách Kỹ Năng", "Truyện Tranh"];
        danhSachSach = danhSachSach.concat(khoNgoai);
        alert("Đã gộp kho sách từ chi nhánh khác thành công.");
        break;

      case 7:
        alert("Hẹn gặp lại!");
        break;

      default:
        alert("Lựa chọn không hợp lệ!");
        break;
    }
  } while (luaChon !== 7);
}

heThongQuanLyThuVien();
