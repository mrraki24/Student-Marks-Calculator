
function  result(){
    
 let student = document.getElementById("student").value;
let sub1 =Number (document.getElementById("sub1").value);
let sub2 =Number(document.getElementById("sub2").value);
let sub3 =Number(document.getElementById("sub3").value);
let sub4= Number(document.getElementById("sub4").value);
let sub5= Number(document.getElementById("sub5").value);


 let total = sub1 + sub2 + sub3 + sub4 + sub5;
 let average = total / 5 *100;



let bouns = total;
 bouns += 5; 
 let results = average > 35 ? "pass" : "Fail";
  
 let grade; 

 if(average >= 80){
    grade = "A"
 } else if(average >= 70){
    grade ="B"
 } else if(average >= 60){
    grade ="C"
 } else if(average >= 50) {
   grade = "D"
 } else {
    grade ="Fail"
 }


   let output= document.getElementById("output").innerHTML = `
        <h3>Student Details</h3>
        <p>Name: ${student}</p>
        <p>Total Marks: ${total} /500</p>
        <p>Average Marks: ${average}</p>
        <p>Bouns marks:${bouns}</p>
        <p>Result: ${results}</p>
       <p>Grade: ${grade}</p>
        `;

}


function reset() {
    
    document.getElementById("student").value = "";
    document.getElementById("sub1").value = "";
    document.getElementById("sub2").value = "";
    document.getElementById("sub3").value = "";
    document.getElementById("sub4").value = "";
    document.getElementById("sub5").value = "";

    document.getElementById("output").innerHTML = "";
}