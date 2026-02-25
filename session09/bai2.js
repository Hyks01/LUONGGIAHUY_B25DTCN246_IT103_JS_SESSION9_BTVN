let danhSach = [];
function nhapDanhSach() {
    let n = parseInt(prompt("Nhập số lượng sinh viên:"));
    danhSach = [];
    for (let i = 0; i < n; i++) {
        danhSach.push(prompt("Nhập tên sinh viên " + (i + 1) + ":"));
    }
    alert("Đã nhập " + n + " sinh viên.");
}
function hienThiDanhSach() {
    if (danhSach.length == 0) { alert("Danh sách trống."); return; }
    let result = "";
    for (let i = 0; i < danhSach.length; i++) {
        result += (i + 1) + ". " + danhSach[i] + "\n";
    }
    alert(result);
}
function timSinhVien() {
    let ten = prompt("Nhập tên sinh viên cần tìm:");
    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i] == ten) { alert("Tìm thấy: " + danhSach[i]); return; }
    }
    alert("Sinh viên không có trong danh sách.");
}
function xoaSinhVien() {
    let ten = prompt("Nhập tên sinh viên cần xóa:");
    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i] == ten) { danhSach.splice(i, 1); alert("Đã xóa: " + ten); return; }
    }
    alert("Sinh viên không có trong danh sách.");
}
function thoat() {
    danhSach = [];
    alert("Đã thoát.");
}
function menu() {
    let chon = prompt("MENU:\n1. Nhập danh sách\n2. Hiển thị\n3. Tìm sinh viên\n4. Xóa sinh viên\n5. Thoát\nChọn:");
    if (chon == "1") nhapDanhSach();
    else if (chon == "2") hienThiDanhSach();
    else if (chon == "3") timSinhVien();
    else if (chon == "4") xoaSinhVien();
    else if (chon == "5") thoat();
}
menu();
