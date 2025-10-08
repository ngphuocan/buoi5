let colors, firstColor;
colors = ["Đỏ", "Xanh", "Vàng"];
colors.unshift("Tím");
firstColor = colors.shift();
console.log("Mảng cuối cùng:", colors);
console.log("Phần tử đã xóa:", firstColor);