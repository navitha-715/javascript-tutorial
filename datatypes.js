// // datatypes->primitive data type and non primitive data types
// // primitive data types->string,boolean,number,null and undefined
// // "string" 'string' ``
// // non-primitive data type->objects

// let person;
// console.log(person);//creates a garbage value is called undefined

// let person=null;
// console.log(person);



// // operators
// // arithmetic operators->+,,-,*,/,%
// // logical operators->&& ||
// // comparision operators->==1(loose equality),===(strict equality),<,>,>=,<=

// let num1=10;
// let num2="10";
// console.log(num1==num2);
// console.log(type of num2);

// conditional statements
// let num1=10;
// if(num1<3){
//     console.log(true);
// }else{
//     console.log("false");
// }
// //terinary operator
// condition?statement1 : statement2;
// num1>3?console.log("true") : console.log("false");


// // fuctions
// function greet(){
// console.log("hello gm");
// }
// greet();

// funtion expression
// let callFirstName=function(){
//     console.log("kavya ");
// };
// callFirstName();

// arrow function
// ()=>{
//     console.log("this a arroe function");
// };
// arrowFn();

// // parametes and arguments
// // passing variables and passing data
// function Sum(a,b){//parameter
//     console.log(a,b);
// }
// Sum(2,3);//arguments
// Sum(3,4);


// //arrays->stores any type od data
// let arr1=[1,true,"hello"];
// // console.log(arr1);
// console.log(arr1[0]);
// arr1[0]="2";
// console.log(arr1);



// // js methods
// // Push(),pop()
// let arr2=[1,2,3,4,5,6];
// console.log(typeof arr2);
// arr2.push(7);
// arr2.pop();
// let ar1=arr2.slice(1,4);
// console.log(arr2)
// console.log(ar1)


// map method= looping function and modify the array
// let arr2=[1,2,3,4,5,6];
// to get newarr=[2,4,6,8,10,12]
// let newarr=arr2.map((eachData,index)=>{// a fun which  is passed an argument to another fun
//     //console.log(eachData,index);
// return eachData*2;

// });
// console.log(newarr,arr2);
// let newarr2=arr2.map((ele,index)=>ele/2)
//  console.log(newarr2,arr2);


// filter method
// let arr2=[1,2,3,4,5,6];// original array doesnt change
// let newrr=[1,2,3,4]
// let newarr=arr2.filter((ele,index)=>{
//    return ele<5;
//  })
//  let newarr=arr2.filter((ele,index)=>ele < 5);
//  console.log(newarr);


// find method
// let arr2=[1,2,3,4,5,6];
// let newaar=arr2.find((ele,index)=>{
//     return ele==3;
// });
// console.log(newaar);


// {
//     key:value
// }

// let laptopObj={
//     name:"Hp",
//     core:"i5",
//     cost:10000,
//     executeFn:()=>{
//         console.log("obj is executed");
//     },
// };
// //dot notation and [] notation
// // console.log(laptopObj.name);
// //console.log(laptopObj["core"]);
// console.log(laptopObj.executeFn());
// let outFn=() =>{
//     console.log("obj is executed");

// };
// outFn
// arr2.push()


// let arr2=[1,2,3,4,5,6];
// console.log(arr2.length());



// let laptopObj={
//     name:"Hp",
//      core:"i5",
//     cost:10000,
//    executeFn:()=>{
//        console.log("obj is executed");
//     },
//  };
//  laptopObj.name="lenovo";
//  laptopObj["cost"]=100000;
//  console.log(laptopObj);


// let laptopObj={
//     name:"Hp",
//      core:"i5",
//     cost:10000,
//    executeFn:()=>{
//        console.log("obj is executed");
//     },
// };
// for (let eachkey in laptopObj){
//     // console.log(eachkey);
//     // console.log(laptopObj[eachkey]);
//     console.log(laptopObj.eachkey);// we cannot acces with dot notation only accesed throgh[]
// }


// let arr2=[1,2,3,4,5,6];// another method of loops
// arr2.forEach((eachEle)=> {
//     console.log(eachEle);
// });


// // es6 concepts
// // let,arrow functions
// // destructuring
// let arr2=[1,2,3,4,5,6];
// let [firstvalue,secondvalue]=arr2;
// console.log(firstvalue,secondvalue);



// let laptopObj={
//     name:"Hp",
//      core:"i5",
//     cost:10000,
//    executeFn:()=>{
//        console.log("obj is executed");
//     },
// };
// let{core}=laptopObj;
// console.log(laptopObj)


// // template literals
// let num1=1;
// let num2=4;
// console.log(`the sum of num1 and num2 is ${num1+num2}`);



// // rest operator...
// // converting array elements into individual elements
// let arr1=[1,2,3];
// let arr2=[4,5,6];
// let newarr=[...arr1,...arr2];
// console.log(newarr)



// // spread operaotor...
// // converting individual elements into array
// function sum(...nums){
//     console.log(nums);
// }
// sum(1,2);