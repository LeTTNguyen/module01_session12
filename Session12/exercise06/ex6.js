let choice;
do {
  console.log(`Menu:
Lựa chọn 1: Nhập tên của người dùng.
Lựa chọn 2: Nhập tuổi của người dùng.
Lựa chọn 3: In tên và tuổi của người dùng.
Lựa chọn 4: In bảng cửu chương của một số.
Lựa chọn 5: Kiểm tra số nhập vào là số chẵn hay lẻ.
Lựa chọn 6: Tính tổng các số từ 1 đến N (N do người dùng nhập).
Lựa chọn 7: In các số trong một dãy (người dùng nhập dãy số).
Lựa chọn 8: Kiểm tra số nhập vào có phải là số nguyên tố hay không.
Lựa chọn 9: In chuỗi đảo ngược của một chuỗi mà người dùng nhập.
Lựa chọn 10: Thoát khỏi chương trình.`);

  choice = parseInt(prompt("Nhập lựa chọn của bạn: "));
  switch (choice) {
    case 1:
      let name = prompt("Nhập tên người dùng: ");
      console.log("Tên: " + name);
      break;
    case 2:
      let age = prompt("Nhập tuổi người dùng: ");
      console.log("Tuổi" + age);
      break;
    case 3:
      console.log(name);
      console.log(age);
      break;
    case 4:
      let n = parseInt(prompt("Nhập vào một số để in bảng cửu chương: "));
      if (isNaN(n) || n <= 0) {
        console.log("Vui lòng nhập số nguyên dương!");
      } else {
        console.log(`Bảng cửu chương của số ${n}`);
        for (let i = 1; i <= 10; i++) {
          console.log(`${n} x ${i} = ${n * i}`);
        }
      }
      break;
    case 5:
      let num = Number(prompt("Nhập vào 1 số: "));
      if (num === 0) {
        console.log("0 không phải số chẵn hay lẻ! ");
      } else if (num % 2 === 0) {
        console.log(num + " là số chẵn");
      } else {
        console.log(num + " lá số lẻ");
      }
      break;
    case 6:
      let m = parseFloat(prompt("Nhập một số: "));
      let sum = 0;
      if (isNaN(m)) {
        console.log("Vui lòng nhập số!");
      } else {
        for (let i = 1; i <= m; i++) {
          sum += i;
        }
      }
      console.log(`Tổng từ 1 đến ${m} là: ${sum}`);
      break;
    case 7:
      let input = prompt("Nhập dãy số cách nhau bằng dấu cách: ");
      let array_num = input.split(" ").map(Number);
      console.log(array_num);
      break;
    case 8:
      let k = parseInt(prompt("Nhập một số nguyên dương: "));
      if (isNaN(k) || k < 2) {
        console.log(k + " Không phải số nguyên tố");
      } else {
        let isPrime = true;
        for (let i = 2; i <= Math.sqrt(k); i++) {
          if (k % i === 0) {
            isPrime = false;
            break;
          }
        }
        if (isPrime) {
          console.log(`${k} là só nguyên tố`);
        } else {
          console.log(`${k} không phải là só nguyên tố`);
        }
      }
      break;
    case 9:
      let str = prompt("Nhập vào một chuỗi!");
      let strReverse = str.split("").reverse().join("");
      console.log("Chuỗi gốc: " + str);
      console.log("Chuỗi đảo ngược: " + strReverse);
      break;
    case 10:
      console.log("Chương trình kết thúc!");
      break;
    default:
      console.log("Lựa chọn không hợp lệ!");
  }
} while (choice > 0 && choice <= 10);
