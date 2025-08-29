
// question 01-
function multi(){
   let num1=(document.getElementById("input1").value);
   let num2=(document.getElementById("input2").value);
   result=num1*num2;
   document.getElementById("demo").innerHTML=result;
}
function divi(){
    let num3= (document.getElementById("input1").value);
    let num4= (document.getElementById("input2").value);
    result=num3/num4;
    document.getElementById("demo1").innerHTML=result;
}


// question 02=

let text="";
 function even(){
     for(let i=1; i<=100;i++){
        
        if(i%2==0){
           
                text += i+"<br>";
        }
        
   }
   document.getElementById("even").innerHTML=text;
}
even();

let text1="";
function odd(){
    for(let j=1;j<=100;j++){
        if(j%2!=0){
            text1+=j+"<br>";
        }
        document.getElementById("odd").innerHTML=text1;
    }
}
odd();
// question 03-

function green(){
   document.getElementById("new").style.backgroundColor="green";

}

function black(){
    document.getElementById("new").style.backgroundColor="black";
 
 }

 function orange(){
    document.getElementById("new").style.backgroundColor="orange";

 }

// question 04=

const fruits=["apple","mango","grapes","kiwi"];
let text2="";
for (let i of fruits){
    text2+= i+"<br>";
    document.getElementById("demo2").innerHTML=text2;
}

// question 05-

// let number=prompt("enter number");
number=Math.random();
document.getElementById("random").innerHTML=number;

// question 06-
let name=document.getElementById("name");
let password=document.getElementById("psw");
let submit=document.getElementById("sum");





