console.log("Hey this is tutorial for LOOPS in JS");

 let a = 1;
 for(let i=0 ; i < 100 ; i++){
     console.log(a+i);  
 }
 
 let obj ={
     name:"Hussnain",
     role:"Programmer",
     Company:"Code_with_Hussnain"
 }

console.log("For-in Loop :-");

/*for in loop  for object*/
 for (const key in obj) { 
      console.log(key);        
 }

/*for of loop  for array*/
console.log("for-of Loop :-");


 for (const c of "Hussnain") {
    console.log(c); 
}

console.log(" while Loop :-");

//While Loop
let i = 0;
while(i <6){
    console.log(i);
    i++;
    
}

/* do while loop */

console.log("Do while Loop :-");

let x =0;
do {
     console.log(x);
    x++;
    
} while (x<6);

