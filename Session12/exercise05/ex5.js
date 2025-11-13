//Bài 1: In dãy Fibonacci
// let n1 = 0;
// let n2 = 1;
// let next;
// let result = "";
// for (let i = 0; i <= 30; i++) {
//   result += n1 + " ";
//   next = n1 + n2;
//   n1 = n2;
//   n2 = next;
// }
// alert("30 số Fibonacci đầu tiên là: " + result);
//Bài 2: Tính giai thừa của một số nguyên dương
// let n = parseInt(prompt("Nhập một số nguyên dương: "));
// let factorial = 1;
// if (isNaN(n) || n < 0) {
//   alert("Vui lòng nhập số nguyên dương!");
// } else {
//   for (let i = 1; i <= n; i++) {
//     factorial *= i;
//   }
//   alert("Giai thừa của " + n + " là: " + factorial);
// }
//********************************************** */
//Bài 3: In tam giác vuông. Các góc vuông nằm ở các vị trí khác nhau
// let n = 5;
// let result1 = "";
// for (let i = 0; i < n; i++) {
//   for (let j = 0; j <= i; j++) {
//     result1 += "*";
//   }
//   result1 += "\n";
// }
// result1 += "\n";
// console.log(result1);
// //********** */
// let result2 = "";
// for (let i = n; i >= 1; i--) {
//   for (let j = 1; j <= i; j++) {
//     result2 += "*";
//   }
//   result2 += "\n";
// }
// result2 += "\n";
// console.log(result2);
//*********** */
// let result3 = "";
// for (let i = 1; i <= n; i++) {
//   for (let j = i; j < n; j++) {
//     result3 += " ";
//   }
//   for (let k = 1; k <= i; k++) {
//     result3 += "*";
//   }
//   result3 += "\n";
// }
// result3 += "\n";
// console.log(result3);
// //************* */
// let result4 = "";
// for (let i = n; i >= 1; i--) {
//   for (let j = n; j > i; j--) {
//     result4 += " ";
//   }
//   for (let k = 1; k <= i; k++) {
//     result4 += "*";
//   }
//   result4 += "\n";
// }
// result4 += "\n";
// console.log(result4);
//******************************************************* */
//   Bài 4: In hình chữ nhật rỗng
// let weight = Number(prompt("Nhập chiều dài hình chữ nhật: "));
// let height = Number(prompt("Nhập chiều rộng hình chữ nhật: "));
// let rectangle = "";
// for (let i = 0; i < height; i++) {
//   for (let j = 0; j < weight; j++) {
//     if (i === 0 || i === height - 1 || j === 0 || j === weight - 1) {
//       rectangle += "*";
//     } else {
//       rectangle += " ";
//     }
//   }
//   rectangle += "\n";
// }
// console.log(rectangle);
//************************************************ */
//    Bài 5: Viết chương trình tính lãi ngân hàng (lãi mẹ đẻ lãi con) khi biết số tiền ban đầu, số tháng cho vay và lãi suất hàng tháng.
let principal = parseFloat(prompt("Nhập số tiền ban đầu: ")); // tiền gốc
let interest = parseFloat(prompt("Nhập lãi suất hàng tháng %: ")); //  lãi suất
let month = parseInt(prompt("Nhập số tháng gửi hoặc cho vay: "));
let total = 0;
if (
  isNaN(principal) ||
  isNaN(interest) ||
  isNaN(month) ||
  principal <= 0 ||
  interest <= 0 ||
  month <= 0
) {
  console.log("Vui lòng nhập số hợp lệ!");
} else {
  total = principal + ((principal * interest) / 100) * month;
  console.log(`Số tiền ban đầu: ${principal.toLocaleString()} VND`);
  console.log(`Số tháng: ${month}`);
  console.log(`Lãi suất hàng tháng: ${interest}%`);
  console.log(
    `Tổng số tiền sau ${month} tháng: ${total.toLocaleString()} VND `
  );
}
