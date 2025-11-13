//Bài 1: Sử dụng vòng lặp để đếm từ 1 đến 100. Khi số là 99, hiển thị hộp thoại thông báo là đã hoàn thành.
// for (let i = 1; i <= 100; i++) {
//   console.log(i);
//   if (i === 99) {
//     alert("Đẫ hoàn thành!");
//   }
// }
//************************************** */
//Bài 2: Sử dụng hàm prompt() để lấy thông tin nhiệt độ hiện tại được nhập bởi người truy cập. Nếu nhiệt độ nhập vào trên 100,
//  yêu cầu người dùng giảm nhiệt độ. Nếu nhiệt độ dưới 20, yêu cầu người dùng tăng nhiệt độ.
// let temp = Number(prompt("Nhập nhiệt độ hiện tại: "));
// if (temp > 100) {
//   alert("Giảm nhiệt độ");
// }
// if (temp < 20) {
//   alert("Tăng nhiệt độ");
// }
//*************************************** */
//Bài 3: Hiển thị ra 20 số trong dãy fibonacci đầu tiên.
// let n1 = 0;
// let n2 = 1;
// let next;
// let result = "";
// for (let i = 0; i <= 20; i++) {
//   result += n1 + " ";
//   next = n1 + n2;
//   n1 = n2;
//   n2 = next;
// }
// alert("20 số Fibonacci đầu tiên là: " + result);
//************************************************* */
//Bài 4: Tìm số đầu tiên trong dãy fibonacci chia hết cho 5.
// let n1 = 0;
// let n2 = 1;
// let next;
// let result = "";
// for (let i = 0; i <= 20; i++) {
//   next = n1 + n2;
//   n1 = n2;
//   n2 = next;
//   if (n1 % 5 == 0) {
//     result += n1;
//     break;
//   }
// }
// alert("số đầu tiên trong dãy fibonacci chia hết cho 5 là " + result);
//****************************************************** */
//Bài 5: Tính tổng của 20 số đầu tiên trong dãy fibonacci.
// let n1 = 0;
// let n2 = 1;
// let next;
// let sum = 0;
// for (let i = 0; i <= 20; i++) {
//   sum += n1;
//   next = n1 + n2;
//   n1 = n2;
//   n2 = next;
// }
// alert("Tổng của 20 số đầu tiên trong dãy fibonacci là " + sum);
//********************************************************* */
//Bài 6: Tính tổng của 30 số chia hết cho 7 đầu tiên trong các số tự nhiên.
// let count = 0;
// let num = 1;
// let sum = 0;
// while (count < 30) {
//   if (num % 7 === 0) {
//     sum += num;
//     count++;
//   }
//   num++;
// }
// alert("Tổng của 30 số chia hết cho 7 đầu tiên trong các số tự nhiên là " + sum);
//******************************************************************* */
//Bài 7: Hãy viết một chương trình in ra các số từ 1 đến 100. Nhưng nếu số chia hết cho 3 thì in ra "Fizz",
//5 thì in ra "Buzz" thay vì in ra số đó. Và nếu số đó chia hết cho cả 3 và 5 thì in ra chữ “FizzBuzz”
for (let i = 0; i <= 100; i++) {
  if (i === 3) {
    console.log("Fizz");
  } else if (i === 5) {
    console.log("Buzz");
  } else if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else {
    console.log(i);
  }
}
