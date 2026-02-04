function malumot() {
  let name = prompt("Ismingizni kiriting");
  let year = prompt("Hozirgi yilni kiriting");
  let age = prompt("Tug‘ilgan yilingizni kiriting");
  let yosh = year - age;
  alert(`${name}, yoshingiz ${yosh} da.`);
}
malumot();

function randomMisollar() {

  let count = +prompt("Nechta misol ishlamoqchisiz?");

  for (let i = 0; i < count; i++) {

    let a = Math.floor(Math.random() * 10) + 1;
    let b = Math.floor(Math.random() * 10) + 1;

    let amal = ["+", "-", "*", "/"][Math.floor(Math.random() * 4)];
    let javob;

    if (amal == "+") {
      javob = a + b;
    } 
    else if (amal == "-") {
      javob = a - b;
    } 
    else if (amal == "*") {
      javob = a * b;
    } 
    else {
      javob = a / b;
    }

    let user = Number(prompt(a + " " + amal + " " + b + " = ?"));

    if (user == javob) {
      console.log("Sizning javob to'g'ri - " + user);
    } 
    else {
      console.log(
        "Sizning javob noto'g'ri - " + user + 
        "! To'g'ri javob - " + javob
      );
    }
  }
}
randomMisollar();

