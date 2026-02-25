function kiemTraCapSoCong(mang) {
    if (!Array.isArray(mang)) return "dữ liệu không hợp lệ";
    let chenh = mang[1] - mang[0];
    for (let i = 1; i < mang.length - 1; i++) {
        if (mang[i + 1] - mang[i] != chenh) return false;
    }
    return true;
}
let input = prompt("Nhập mảng (cách nhau bằng dấu phẩy):");
let mang = input.split(",").map(function(x) { return parseInt(x.trim()); });
alert(kiemTraCapSoCong(mang));
