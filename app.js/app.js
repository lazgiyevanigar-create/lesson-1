// let none="17"
// console.log(none+5)
// console.log( none** 3)


// let firstName = "Selina";
// let lastName = "Kim";
// let text = `Sizi bir daha gormeyimize sadiq ${firstName} ${lastName}`;
// console.log(text);

// 


//  let name = prompt("Selin");
// console.log("Salam, " + name + "!");


//  let a = Number(prompt("5"));
//  let b = Number(prompt("6"));

//  console.log(a + b);
//  console.log(a - b);
//  console.log(a * b);
//  console.log(a / b);


// let num = 10;
// console.log{num >};
// console.log{num <};
// console.log{num >=};
// console.log{num <=};
// console.log{num !=};



// let num = 20;
// console.log{num >};
// console.log{num <};
// console.log{num >=};
// console.log{num <=};
// console.log{num !=};

//  let age = Number(prompt("Enter your age:"));

// if (age < 18) {
//    console.log("İcazə verilmədi");
//  } else {
//     console.log("İcazə verildi");
//  }0


// let id = prompt('mehsulu id daxil edin:');
// switch(id){
// case "1":
//     console.log("movcud 10 eded");
//     break;

// case "2":
// console.log("movcud 256 eded");
// break;
// case "3":
// console.log("53 eded movcudur");
// break;
// case "4":z
// console.log("movcudur 3 eded");
// break;
// default:
//     console.log("movcud deyil")

// }
  
let num = Number(prompt("Dörd rəqəmli ədəd daxil edin:"));

let a = Math.round(num / 1000);
let b = Math.round(num / 100) % 10;
let c = Math.round(num / 10) % 10;
let d = num % 10;

let sum = a + b + c + d;

console.log(sum);
