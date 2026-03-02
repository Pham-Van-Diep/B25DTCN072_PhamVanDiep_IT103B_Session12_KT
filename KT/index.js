let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];

const classify = (students) => {
  let women = students.filter((students) => students.gender === "Nữ");
  women.sort((a, b) => b.score - a.score);
  return women;
};
console.log(classify(students));

const meetsRequirements = (students) => {
  let meet = students.filter((students) => students.score > 5.0);
  let student = meet.map((students) => students.name);
  return student;
};

console.log(meetsRequirements(students));

const averageScore = (students) => {
  let man = students.filter((students) => students.gender === "Nam");
  let total = man.reduce((sum, a) => {
    return sum + a.score;
  }, 0);
  return (total / man.length).toFixed(1);
};

console.log(averageScore(students));
