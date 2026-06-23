
//TASK 1

let E_name = prompt("Enter your name");
let E_age = prompt("Enter your age");
let E_department = prompt("Enter your department");
let E_salary = prompt("Enter your salary");

let obj = {
    E_Name: E_name,
    E_Age: E_age,
    E_Department: E_department,
    E_Salary: E_salary,
}
console.log("Name : " + obj.E_Name)
console.log("Age : " + obj.E_Age)
console.log("Department : " + obj.E_Department)
console.log("Salary : " + obj.E_Salary)

if (E_salary > 30000) {
    console.log("Eligible for Bonus");
}
else {
    console.log("Not Eligible");
}



//TASK 2

let P_name = prompt("Enter the product name");
let P_price = prompt("Enter the product price");
let P_quantity = prompt("Enter the product quantity");

let total_bill = (P_price * P_quantity);

if (total_bill > 5000) {
    let discount = (total_bill * 0.1);
    let final_bill = total_bill - discount;
    console.log("final bill : " + final_bill);

}
else if(total_bill <5000){
    console.log("final bill : "+ final_bill);

}


//TASK 3


let s_name=prompt("enter the student name:");
let s_mark=prompt("enter the student mark:");

if(s_mark>90){
    console.log("GRADE A");

}
else if(s_mark>75){
    console.log("GRADE B");

}

else if(s_mark>50){
    console.log("GRADE C");

}

else if(s_mark<50){
    console.log("Fail");

}



//task 4

let bank_username = prompt("enter the user name:")
let bank_balance =prompt("enter the balance amount");
let withdrawal = prompt("enter the withdrawal amount:");

if(bank_balance >= withdrawal){
    console.log("Transaction Successfull");

}
else{
    console.log("Insufficient Balance");

}



//TASK 5

let username="admin";
let password="12345";

let U_name=prompt("enter the user name:");
let U_password=prompt("enter the password:");

if(username == U_name && password==U_password){
    console.log("Login Successfull");

}

else{
    console.log("Invalid username & password");

}


 //TASK 6


let foods=["fried rice","lemon rice","coconut rice","briyani","dosa","parotta","pongal rice"];
console.log("first item:"+foods[0]);
console.log("last item:"+foods[foods.length-1]);
console.log("Total number of items:"+foods.length);


console.log("Display all items:");

for(let a of foods){
    console.log(a);

}



//TASK 7

let obj_1={
    name:"siva",
    age:"23",
    department:"full stack developer",
    experience:"2",
    salary:"30000"
}

for(let a in obj_1){
    console.log(a,":", obj_1[a]);

}


//TASK 8

let color=prompt("enter the traffic color:");

switch(color){
    case "Red" :
        console.log("Stop");
        break;
    case "Yellow" :
        console.log("Ready");
        break;

    case "Green" :
        console.log("Go");
        break;

    default:
        console.log("Invalid signal");
        break;

}


//TASK 9

let userAge = prompt("Enter your Age :");

if (userAge <= 12) {
    console.log("child");

}

else if (userAge >= 12 && userAge <= 19) {
    console.log("Teenager");

}

else if (userAge >= 20 && userAge <= 59) {
    console.log("Adult");

}

else if (userAge > 59) {
    console.log("Senior Citizen");

}



//TASK 10

let Emp_Name=prompt("enter your name:");
let attendance=prompt("enter Present or Absent :");

console.log(attendance=="Present" || attendance=="present" ? `welcome ${Emp_Name} & Attendance : ${attendance}`  : `Attendance : ${attendance}`)








