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
