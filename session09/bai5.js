function chiaMang(mang, n) {
    if (!Array.isArray(mang)) return "dữ liệu không hợp lệ";
    let ketQua = [];
    for (let i = 0; i < mang.length; i += n) {
        ketQua.push(mang.slice(i, i + n));
    }
    return ketQua;
}
let input = prompt("Nhập mảng (cách nhau bằng dấu phẩy):");
let n = parseInt(prompt("Nhập kích thước mảng con:"));
let mang = input.split(",").map(function(x) { return parseInt(x.trim()); });
let kq = chiaMang(mang, n);
let result = "[";
for (let i = 0; i < kq.length; i++) {
    result += "[" + kq[i] + "]";
    if (i < kq.length - 1) result += ", ";
}
result += "]";
alert(result);
