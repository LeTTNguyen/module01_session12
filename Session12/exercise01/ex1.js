//Bài 1: Nhập vào hai số a và b, và kiểm tra xem a có chia hết cho b hay không và hiển thị ra thông báo bằng console hoặc alert
// let a = parseFloat(prompt("Nhập váo số a: "));
// let b = parseFloat(prompt("Nhập váo số b: "));
// if (isNaN(a) || isNaN(b) || b === 0) {
//   console.log("Số nhập vào không hợp lệ!");
// } else if (a % b === 0) {
//   console.log(`${a} chia hết cho ${b}`);
// } else {
//   console.log(`${a} không chia hết cho ${b}`);
// }
//************************************************************************************************************** */
//Bài 2: Nhập tuổi và in ra kết quả nếu tuổi học sinh đó không đủ điều kiện vào học lớp 10 và hiển thị ra thông báo bằng console hoặc alert
// let age = parseInt(prompt("Nhập vào tuổi: "));
// if (age >= 15) {
//   console.log("Học sinh đủ điều kiện vào lớp 10");
// } else {
//   console.log("Học sinh không đủ điều kiện vào lớp 10");
// }
//******************************************************************************************** */
//Bài 3: Nhập một số nguyên bất kỳ và in kết quả ra màn hình để nói cho người dùng biết số đó là lớn hay nhỏ hơn 0
// let i = parseInt(prompt("Nhập vào một số nguyên: "));
// if (i === 0) {
//   console.log("Số nhập vào bằng 0");
// } else if (i > 0) {
//   console.log(`${i} lớn hơn 0`);
// } else {
//   console.log(`${i} nhỏ hơn 0`);
// }
//*********************************************************** */
//Bài 4: Nhập 3 số nguyên và tìm giá trị lớn nhất của ba số nguyên đó
// let a = parseInt(prompt("Nhập vào số nguyên thứ nhất: "));
// let b = parseInt(prompt("Nhập vào số nguyên thứ hai: "));
// let c = parseInt(prompt("Nhập vào số nguyên thứ ba: "));
// let max = a;
// if (b > max) {
//   max = b;
// }
// if (c > max) {
//   max = c;
// }
// console.log("Số lớn nhất là: " + max);
//************************************************** */
//Bài 5: Xếp hạng học lực của học sinh dựa trên các điểm bài kiểm tra, điểm thi giữa kỳ, điểm thi cuối kỳ (Xuất Sắc, Giỏi, Khá, Trung Bình, Yếu)
let testScore = parseFloat(prompt("Nhập điểm bài kiểm tra: "));
let midTerm = parseFloat(prompt("Nhập điểm thi giữa kỳ: "));
let finalExam = parseFloat(prompt("Nhập điểm thi cuối kỳ: "));
let avg = (testScore + midTerm * 2 + finalExam * 3) / 6;
let grade;
if (avg >= 9) {
  grade = "Xuất sắc";
} else if (avg >= 8) {
  grade = "Giỏi";
} else if (avg >= 6.5) {
  grade = "Khá";
} else if (avg >= 5) {
  grade = "Trung bình";
} else {
  grade = "Yếu";
}
console.log("Điểm trung bình: " + avg.toFixed(2) + "\n Xếp loại: " + grade);
