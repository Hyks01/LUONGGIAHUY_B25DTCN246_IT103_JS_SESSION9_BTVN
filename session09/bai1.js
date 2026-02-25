function cong(a, b) {
    return a + b;
}
function tru(a, b) {
    return a - b;
}
function nhan(a, b) {
    return a * b;
}
function chia(a, b) {
    if (b == 0) return "Không thể chia cho 0";
    return a / b;
}
function thoat() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("ketQua").textContent = "";
}
function tinh(phepTinh) {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let kq;
    if (phepTinh == "cong") kq = cong(a, b);
    else if (phepTinh == "tru") kq = tru(a, b);
    else if (phepTinh == "nhan") kq = nhan(a, b);
    else if (phepTinh == "chia") kq = chia(a, b);
    document.getElementById("ketQua").textContent = "Kết quả: " + kq;
}
