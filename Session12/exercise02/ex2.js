//Bài 1: Chuyển từ độ C sang độ F.
// let c = parseFloat(prompt("Nhập nhiệt độ °C: "));
// let f = (c * 9) / 5 + 32;
// alert(c + " °C = " + f.toFixed(2) + " °F");
//***************************************** */
//Bài 2: Chuyển từ mét sang feet
// let met = parseFloat(prompt("Nhập chiều dài (m): "));
// let feet = met * 3.28084;
// alert(met + " mét = " + feet.toFixed(2) + " feet");
//**************************************** */
//Bài 3: Tính diện tích hình vuông khi biết cạnh a.
// let a = parseFloat(prompt("Nhập cạnh a: "));
// let area = a * a;
// alert("Diện tích hình vuông là: " + area);
//****************************************** */
//Bài 4: Tính diện tích hình chữ nhật khi biết 02 cạnh a, b.
// let a = parseFloat(prompt("Nhập cạnh a: "));
// let b = parseFloat(prompt("Nhập cạnh b: "));
// let area = a * b;
// alert("Diện tích hình chữ nhật là: " + area);
//***************************************** */
//Bài 5: Tính diện tích tam giác vuông khi biết 02 cạnh kề a, b.
// let a = parseFloat(prompt("Nhập cạnh a: "));
// let b = parseFloat(prompt("Nhập cạnh b: "));
// let area = (a * b) / 2;
// alert("Diện tích tam giác vuông là: " + area);
//******************************************** */
//Bài 6: Giải phương trình bậc 1.
// let a = Number(prompt("Nhập số a: "));
// let b = Number(prompt("Nhập só b: "));
// if (a == 0 && b == 0) {
//   alert("Phương trình vô số nghiệm");
// } else if (a != 0 && b == 0) {
//   alert("Phương trình có nghiệm x = 0");
// } else if (a == 0 && b != 0) {
//   alert("Phương trình vô nghiệm");
// } else {
//   alert("Phương trình có nghiệm x = " + -b / a);
// }
//****************************************** */
//Bài 7: Giải phương trình bậc 2.
// let a = Number(prompt("Nhập số a: "));
// let b = Number(prompt("Nhập só b: "));
// let c = Number(prompt("Nhập só c: "));
// const delta = b * b - 4 * a * c;
// if (delta > 0) {
//   const x1 = (-b + Math.sqrt(delta)) / (2 * a);
//   const x2 = (-b - Math.sqrt(delta)) / (2 * a);
//   console.log(`Phương trình có 2 nghiệm phân biệt: x1 = ${x1}, x2 = ${x2}`);
// } else if (delta === 0) {
//   const x = -b / (2 * a);
//   console.log("Phương trình có nghiệm kép x = " + x);
// } else {
//   console.log("Phương trình vô nghiệm");
// }
//********************************************** */
//Bài 8: Kiểm tra xem một số nhập vào có phải là tuổi của một người không.
// Một số nguyên là tuổi của một người khi nhỏ 120 và lớn hơn 0.
let age = parseInt(prompt("Nhập vào số nguyên: "));
if (isNaN(age)) {
  alert("Vui lòng nhập số nguyên!");
} else if (age > 0 && age < 120) {
  alert("Số nhập vào là tuổi hợp lệ");
} else {
  alert("Số nhập vào là tuổi không hợp lệ");
}
