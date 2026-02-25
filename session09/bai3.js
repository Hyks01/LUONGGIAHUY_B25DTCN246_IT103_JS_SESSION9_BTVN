function dienTichTron() {
    let r = parseFloat(prompt("Nhập bán kính:"));
    alert("Diện tích hình tròn: " + (Math.PI * r * r).toFixed(2));
}
function chuViTron() {
    let r = parseFloat(prompt("Nhập bán kính:"));
    alert("Chu vi hình tròn: " + (2 * Math.PI * r).toFixed(2));
}
function dienTichChuNhat() {
    let d = parseFloat(prompt("Nhập chiều dài:"));
    let r = parseFloat(prompt("Nhập chiều rộng:"));
    alert("Diện tích hình chữ nhật: " + (d * r));
}
function chuViChuNhat() {
    let d = parseFloat(prompt("Nhập chiều dài:"));
    let r = parseFloat(prompt("Nhập chiều rộng:"));
    alert("Chu vi hình chữ nhật: " + (2 * (d + r)));
}
function thoat() {
    alert("Đã thoát.");
}
function menu() {
    let chon = prompt("MENU:\n1. Diện tích hình tròn\n2. Chu vi hình tròn\n3. Diện tích hình chữ nhật\n4. Chu vi hình chữ nhật\n5. Thoát\nChọn:");
    if (chon == "1") dienTichTron();
    else if (chon == "2") chuViTron();
    else if (chon == "3") dienTichChuNhat();
    else if (chon == "4") chuViChuNhat();
    else if (chon == "5") thoat();
}
menu();
