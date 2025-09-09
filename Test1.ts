let studentName: string="Suresh";
let age: number=2031436;
let enrolled: boolean = true;
let courseNmae: string[]=["Computers","English"];

function getStudentinfo(name: string, age: number, enroll: boolean): String
{
return `Student ${name} is ${age} years old`;
}
const info= getStudentinfo(studentName,age,enrolled);
console.log(info);