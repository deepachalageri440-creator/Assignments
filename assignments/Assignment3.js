var studentNames = ['Suresh', 'Mahesh', 'Naresh'];
var studentMarks = [75, 80, 82];
var total = 0;
var updatedMarks = [];
console.log("updated Marks:");
for (var i = 0; i < studentMarks.length; i++) {
    updatedMarks[i] = studentMarks[i] + 10;
    total += updatedMarks[i];
    console.log("".concat(studentNames[i], ": ").concat(updatedMarks[i]));
    var average = total / updatedMarks.length;
    console.log("Average Marks: ".concat(average));
}
