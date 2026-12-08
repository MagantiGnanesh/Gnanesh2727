// console.log("Hello Javascript");
// console.log("welcome to CSE");
// var Studentname="Gnanesh";
// let marks=80;
// const college="LPU"

// console.log(Studentname);
// console.log(marks);
// console.log(college);

// marks=90;
// console.log("updated marks:",marks)
// college="IIT"
// console.log(college)

// let sport="cricket";
// let score="180";
// let country="India"

// console.log(sport);
// console.log(score);
// console.log(country);

// let colleg="LPU";
// function showcollege(){
//     console.log(colleg);
// }
// showcollege();
// console.log(colleg);

// // shadowing
// let studentname="global student"
// function studentdetails(){
//     let studentname="Gnanesh"
//     console.log(studentname);
// }
// studentdetails();
// console.log(studentname);

// let name="gnnaesh2727"
// let Marks=100;
// let percentage=85;
// let ispassed=true;
// let result;
// let selectstudent=null;

// console.log(typeof name);
// console.log(typeof Marks);
// console.log(typeof percentage);
// console.log(typeof ispassed);
// console.log(typeof result);
// console.log(typeof selectstudent);

// let value =100;
// console.log(value);
// console.log(typeof value);
// value="Hello";
// console.log(value);
// console.log(typeof value);

// let a=5;
// let b=5;
// let c="5";
// console.log(a+b+c);
// console.log(a-b);

// let a=10;
// let b=3;

// //Arithematic operator
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);
// console.log(a**b);

// //Comparision
// console.log(a>b);
// console.log(a<b);
// console.log(a==b);

// //logical
// let isStudent=true;
// let hasID=false;
// console.log(isStudent && hasID);
// console.log(isStudent || hasID);

// //Assignment
// let score=50;
// score +=10;
// console.log(score);

//if else statement

// let age=29;
// if (age>=18){
//     console.log("Eligible");
// }else{
//     console.log("Not Eligible");
// }

// let marks=40;
// if(marks>=90){
//     console.log("GradeA");
// }else if(marks>=75){
//     console.log("GradeB");
// }else{
//     console.log("FAIL");
// }

// let day=3;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     default:
//         console.log("Invalid day");
// }

// for(let i=1;i<=5;i++){
//     if(i===3){
//         continue;
//     }
//     console.log(i);
// }

// function greet(){
//     console.log("Wlecome to javascript");
// }
// greet();
// greet();
// greet();

// function greetStudent(name){
//     console.log("welcome"+name);
// }
// greetStudent("Gnanesh");
// greetStudent("Ganesh") ;

// function add(a,b){
//     return a+b;
// }
// let result=add(10,20);
// console.log(result);

// const multiply=function(a,b){
//     return a*b;
// }
// console.log(multiply(5,4));

// const substract=(a,b)=>{
//     return a-b;
// }
// console.log(substract(10,4));

//  let students=["Gnanesh","Ganesh","rupak","Bhanu"];
//  console.log(students);
//  console.log(students[1]);
//  students.push("Rakesh")
//  console.log(students);
//  students.unshift("Bhanu");
//  console.log(students);
//  students.pop();
//  console.log(students);
//  students.shift();
//  console.log(students);
//  console.log(students.indexOf("Ganesh"));

//  let selected=students.slice(1,4);
//  console.log(selected);
//  console.log(students);

// let fruits=["Apple","Mangoe","Banana","papaya"];
// fruits.splice(1,2,"Kiwi","Grapes");
// console.log(fruits);

// let first=["Gnanesh","Ganesh"];
// let second=["Rupak","Bhanu"];
// let allStudent=first.concat(second);
// console.log(allStudent);

// let marks=[85,92,20,47,25];
// for (let i=0;i<marks.length;i++){
//     console.log(marks[i]);
// }

// marks.forEach(function(mark){
//     console.log(mark);
// });

// let bonus=marks.map(mark=>mark+5);
// console.log(bonus);
// console.log(marks);

// let bonus=marks.filter(mark=>mark>=40);
// console.log(bonus);
// console.log(marks);

// let bonus=marks.reduce(mark=>mark>=40);
// console.log(bonus);
// console.log(marks);

// const students=[
//     {name:"Gnanesh",marks:85},
//     {name:"Ganesh",marks:92},
//     {name:"Rupak",marks:35},
// ];

// console.log(students[0].name);
// console.log(students[1].marks);
// console.log(students[2].name);

// for loop
// for (let i=1;i<=5;i++){
//     console.log(i);
// }

// while loop
// let i=1;

// while(i<=5){
//     console.log(i);
//     i++
// }

// do while
// let number =10;

// do{
//     console.log(number);
//     number++;
// }while (number<=5);

// function displayMessage(message){
//     console.log(message);
// }

// function calculate (a,b,callback){
//     const result = a+b;
//     callback(result);
// }

// calculate(10,20,displayMessage);

//  const pattern = /^\d{10}$/;
//  console.log(pattern.test("9876543210"));
//  true
//  console.log(pattern.test("98765"));
//  false

// localStorage.setItem("studentName","Gnanesh");
// let savedName=localStorage.getItem("studentName");
// console.log(savedName);

// document.getElementById("loadUsers").addEventListener("click", async () => {

//     const usersList = document.getElementById("users");

//     usersList.textContent = "Loading...";

//     try {

//         const response = await fetch(
//             "https://jsonplaceholder.typicode.com/users"
//         );

//         if (!response.ok) {
//             throw new Error("Request failed");
//         }

//         const users = await response.json();

//         usersList.textContent = "";

//         users.forEach(user => {
//             const li = document.createElement("li");
//             li.textContent = user.name + " - " + user.email;
//             usersList.appendChild(li);
//         });

//     } catch (error) {

//         usersList.textContent = "Error loading users.";
//         console.log(error);
//     }
// });

document.getElementById("locationBtn").addEventListener("click", () => {

    const result = document.getElementById("locationResult");

    if (!navigator.geolocation) {
        result.textContent = "Geolocation is not supported.";
        return;
    }

    result.textContent = "Requesting location...";

    navigator.geolocation.getCurrentPosition(
        function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            result.textContent =
                'Latitude: ${latitude}, Longitude: ${longitude}';
        },

        function(error) {
            result.textContent = "Location permission denied or unavailable.";
        }
    );
});

