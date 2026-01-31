// Prototype and Classses
// const obj={
//     name:'Ritesh',
//     age:20,
//     greet:function(){
//         console.log("hello ji");
//     }
// };
// // console.log(obj)
// //  obj.greet();

//  console.log(obj.hasOwnProperty("name"))
//  console.log(obj.toString());

//  const arr=[10,20,30];
//  console.log(arr.length)
//  const obj2={
//     account:30
//  }
//  obj2.__proto__=obj;
// //  console.log(obj2.name)
// //  console.log(obj.hasOwnProperty("name"))

// const obj={
//     name:'Ritesh',
//     age:20,
//     greet:function(){
//         console.log(`Hello ${this.name}`);
//     }
// }
// const obj2={
//     name:'Ranjan',
//     age:22,
//     greet:function(){
//         console.log(`Hello ${this.name}`);
//     }
// }
// const obj3={
//     name:'Satyam',
//     age:23,
//     greet:function(){
//         console.log(`Hello ${this.name}`);
//     }
// }
// console.log(obj,obj2,obj3)

// class person{
//     constructor(name,age){
//         this.name = name
//         this.age = age;
//     }
//     sayHi(){
//         console.log(`Hi ${this.name,this.age}`)
//     }
// }


// const person1= new person("Ritesh",20);
// const person2= new person("Ranjan",21);
// console.log(person1);
// console.log(person2);

// const obj1={
//     name:"Satyam",
//     age:23,
//     greet:function(){
//         console.log("gii")
//     }
// }
// console.log(obj1)


// class customer extends person{
//     constructor(name,age,account,balance){
//         super(name,age);
//         this.account = account;
//         this.balance = balance;
//     }
//     checkBalance(){
//         return this.balance;
//     }
// }
// const c1= new customer ('satyam',20,200034,2000)
// console.log(c1);
// console.log(c1.checkBalance());





const obj = {
    name:"Rohit",
    age:20
}


const obj2 = Object.create(obj);
obj2.account = 10;

console.log(obj2.account);
console.log(obj2.name);