let d = 0;
function increase() {
    console.log(d);
    d = d + 1;
    document.getElementsByTagName('p')[0].innerHTML = i+d;
}


function helo(){
 let name=document.getElementById('in').value;
   document.getElementsByTagName('p')[1].innerHTML = "hello"+" "+name;

    console.log("name"+name+"rollno:244g5a3305")
    add("dinesh",10);
    let length= prompt("Enter length:");
    let breadth=prompt("enterbreadt :")
    area(length,breadth);
    factorial(5);
}
function add(name,score){
     score=score+1;
     score/=1;
     score*=1;
     score-=1;
     console.log(score);
}
function area(length,breadth){
    console.log(length*breadth);
}
function factorial(num){
    for(let i=4;i>=1;i--){
        num*=i;
    }
    console.log("factorial of"+num+"is"+num);
}
function arthmatic(sym){
    let num1 = Number(document.getElementById("1").value);
    let num2 = Number(document.getElementById("2").value);
    let d = document.getElementById("3");
    switch(sym){
        case "+":
            d.innerHTML = num1 + num2;
            break;
        case "-":
            d.innerHTML = num1 - num2;
            break; 
        case "/":
            if(num2===0)d.innerHTML="cant divide by 0"
            else
            d.innerHTML = num1 / num2;
            break;
        case "*":
            d.innerHTML = num1 * num2;
            break;        
        default:
            d.innerHTML = "Invalid operator";

    }}
    let i =0;
    while(i<10){
        console.log()
    }