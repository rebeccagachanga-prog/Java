// let age=5;
// let ages=null;
// const country="Nairobi_City";
// let userName;
//     userName="becky";

// const isAuthenticated = (user === "admin" || pass === "password");

// // object
// let fruit ={
//     name:"Mango",
//     color: "Yellow",
//     duration:"8_months"
// }
// // arrays 
// let fruits =[
//     "Orange","Apple","Watermelon"
// ]

function showMessage() {
    document.getElementById("output").textContent ="Hello World Welcome";
    return;
}
function doMath(){
      let x=6;
      let y=9;
      let result= x + y
       document.getElementById("output").textContent ="6 + 9=" +result;
       return;
}
       
// // call back functn
// const greet = (name) => {
//     return'Hello ' +name ;
// }
// let sum=(a, b) => a+b;

function checkAge() { 
    let age= document.getElementById("ageInput").value;
    if (age >= 18){
        document.getElementById("output").innerText ="you,re an adult";
    } else{
        document.getElementById("output").innerText ="You are under 18";
        }
    } 
    // form validation
function validateForm(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;

    if(name ===""){
        alert("Name is required");
        return false;
    }

    if(!email.includes("@")){
        alert("Enter valid email");
        return false;
    }
    alert("form submitted successfully");
    return true;
}