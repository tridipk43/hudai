/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

var divided_area = area / 2;

console.log(divided_area);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if (money <= 9999) {
  console.log("Chocolate");
} else if (money >= 10000 && money < 25000) {
  console.log("Cycle");
} else {
  console.log("Laptop");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here

for (var i = 1; i <= lastDay; i++) {
  if (i % 3 == 0) {
    console.log(i, "- medicine");
  } else {
    console.log(i, "- rest");
  }
}

/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here

var len = fileName.length;
for (var i = 0; i < len; i++) {
  if (fileName[i] == ".") {
    if (
      fileName[i + 1] == "p" &&
      fileName[i + 2] == "d" &&
      fileName[i + 3] == "f"
    ) {
      console.log("Store");
    } else if (
      fileName[i + 1] == "d" &&
      fileName[i + 2] == "o" &&
      fileName[i + 3] == "c" &&
      fileName[i + 4] == "x"
    ) {
      console.log("Store");
    } else if (fileName[0] == "#") {
      console.log("Store");
    } else {
      console.log("Delete");
    }
  }
}

/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
//write your code here

var email =
  student.name + student.roll + "." + student.department + "@ph.ac.bd";
console.log(email);

/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

var answer = startingSalary;
for (var i = 1; i <= experience; i++) {
  answer = answer + answer * 0.05;
}

console.log(answer.toFixed(2));
