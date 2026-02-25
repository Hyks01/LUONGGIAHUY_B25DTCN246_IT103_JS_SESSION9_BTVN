let danhSach = [];
function nhapDanhSach() {
    let n = parseInt(prompt("Nhập số lượng số nguyên:"));
    danhSach = [];
    for (let i = 0; i < n; i++) {
        danhSach.push(parseInt(prompt("Nhập số thứ " + (i + 1) + ":")));
    }
    alert("Đã nhập " + n + " số nguyên.");
}
function tinhTrungBinh() {
    if (danhSach.length == 0) { alert("Danh sách trống."); return; }
    let tong = 0;
    for (let i = 0; i < danhSach.length; i++) {
        tong += danhSach[i];
    }
    alert("Trung bình: " + (tong / danhSach.length).toFixed(2));
}
function timSoChanLonNhat() {
    if (danhSach.length == 0) { alert("Danh sách trống."); return; }
    let max = null;
    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i] % 2 == 0 && (max == null || danhSach[i] > max)) max = danhSach[i];
    }
    if (max == null) alert("Không có số chẵn.");
    else alert("Số chẵn lớn nhất: " + max);
}
function timSoLeNhoNhat() {
    if (danhSach.length == 0) { alert("Danh sách trống."); return; }
    let min = null;
    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i] % 2 != 0 && (min == null || danhSach[i] < min)) min = danhSach[i];
    }
    if (min == null) alert("Không có số lẻ.");
    else alert("Số lẻ nhỏ nhất: " + min);
}
function thoat() {
    danhSach = [];
    alert("Đã thoát.");
}
function menu() {
    let chon = prompt("MENU:\n1. Nhập danh sách\n2. Tính trung bình\n3. Tìm số chẵn lớn nhất\n4. Tìm số lẻ nhỏ nhất\n5. Thoát\nChọn:");
    if (chon == "1") nhapDanhSach();
    else if (chon == "2") tinhTrungBinh();
    else if (chon == "3") timSoChanLonNhat();
    else if (chon == "4") timSoLeNhoNhat();
    else if (chon == "5") thoat();
}
menu();
