let students = [
  { name: "An", score: 8 },
  { name: "Bình", score: 7 },
];
students.push(
  { name: "Cường", score: 9 },
  { name: "Dũng", score: 6 },
  { name: "Hà", score: 10 },
  { name: "Lan", score: 7.5 },
  { name: "Minh", score: 8.5 }
);
students.pop();
let sortedStudents = [];
for (let student of students) {
  let inserted = false;
  for (let i = 0; i < sortedStudents.length; i++) {
    if (student.score > sortedStudents[i].score) {
      sortedStudents.splice(i, 0, student);
      inserted = true;
      break;
    }
  }
  if (!inserted) {
    sortedStudents.push(student);
  }
}
console.log("Danh sách sinh viên sau khi sắp xếp:");
console.log(sortedStudents);
