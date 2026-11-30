const studentName = "Faith";
let age = 20;
let chemistry = 52;
let physics = 62;
let biology = 57;

console.log(studentName);
console.log(age);
console.log(chemistry);
console.log(physics);
console.log(biology);

console.log(typeof studentName);

const total = chemistry + physics + biology;
const average = total/3;
console.log("Total:", total);
console.log("Average:", average);
let mathematics = 90;

let english = 85;
let kiswahili = 56;

let mark = -5


if (mark < 0 || mark > 100) {
    console.log("Invalid mark");
} else if (mark >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}
function isPassed(average) {
    return average >= 50;
}

console.log(isPassed(45));
console.log(isPassed(50));
console.log(isPassed(78));

function getGrade(average) {
    if (average >= 80) {
        return "Grade A";
    } else if (average >= 70) {
        return "Grade B";
    } else if (average >= 60) {
        return "Grade C";
    } else if (average >= 50) {
        return "Grade D";
    } else {
        return "Grade F";
    }
}

console.log(getGrade(85));
console.log(getGrade(75));
console.log(getGrade(65));
console.log(getGrade(55));
console.log(getGrade(40));

const schoolName = "kyangala Girls School";
function showName (){
    const learnerName = " Faith";
     console.log(schoolName);
    console.log(learnerName)
     console.log(schoolName);
}
showName();
const students = ["Agnes", "Kamaya", "Yassin", "Daisy", "Victor"];

console.log(students[0]);

console.log(students[students.length - 1]);

students.push("Sharlyne");
console.log(students);

students.pop();
console.log(students);
const student = {
    name: "Faith",
    age: 20,
    history: 80,
    computer: 97,
    science: 50,

};
console.log(student.name);
console.log(student.science);
student.age = 21;
console.log(student.age);
const studentScores = [
    { name: "Faith", mathematics: 50, english: 80, science: 62 },
    { name: "Kamaya", mathematics: 82, english: 65, science: 81 },
    { name: "Daisy", mathematics: 50, english: 85, science: 57 }
];
for (const student of studentScores) {
    console.log(student.name);
}
for (const student of studentScores) {
    console.log(student.name);
    console.log(student.mathematics);
    console.log(student.english);
    console.log(student.science);

}
const foundStudent = studentScores.find(student => student.name === "Faith");
console.log(foundStudent);

const passed = studentScores.filter(student => student.mathematics >= 50);
console.log(passed);

const names = studentScores.map(student => student.name);
console.log(names);
    
    













    














    

    



















