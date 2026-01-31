//async
// aysnc function always return a promise
//  async function greet() {
//    // return 'Ritesh';

//     return new Promise((resolve, reject) => {
//         // resolve("Ritesh");
//         reject('Ritesh')
//     })
//  }
// const response = greet();
// // console.log(response)
// response.then((data)=>console.log(data))
// .catch((error)=>{
//     console.log("Error",error)
// })

// fetch("https://api.github.com/users")
// .then((response)=>response.json())
// .then((data)=>console.log(data));

// async function github() {
//      const response = await fetch("https://api.github.com/users");
//       const data = await response.json();
//       console.log(data);
// }

// github();

// console.log("Hello Ji kaise ho");


// const orderDetail = {
//     orderId: 123123,
//     food:["Pizza","biryani","coke"],
//     cost: 620,
//     customer_name: "Rohit",
//     customer_location: "Dwarka",
//     restaurant_location: "Delhi"
// }

// function placedOrder(orderDetail){
//     console.log(`${orderDetail.cost} Payment is in progress`);
    
//     return new Promise((resolve,reject)=>{
//        setTimeout(()=>{
     
//       if(Math.random()>0.1){
//       console.log("Payment is received and order get placed");
//       orderDetail.status = true;
//        resolve(orderDetail);
//       }
//       else{
//         reject("Payment is failed");
//       }

//     },3000)
//     })
   
// }



// function preparingOrder(orderDetail){
//     console.log(`Your food preparation started of ${orderDetail.food}`);
    
//     return new Promise((resolve,reject)=>{
  
//      setTimeout(()=>{

//         if(Math.random()>0.05){ 
//         console.log("Your order is now prepared");
//         orderDetail.token = 123;
//         resolve(orderDetail);
//         }
//         else{
//             reject("Food item is not persent at restaurant");
//         }
        
//     },3000);
//     })
    
// }


// function pickupOrder(orderDetail){
//     console.log(`Delivery boy is on way to pickup order from ${orderDetail.restaurant_location} `);
    
//     return new Promise((resolve,reject)=>{


//         setTimeout(()=>{
//          if(Math.random()>0.05){   
//         console.log("I have picked up the order");
//         orderDetail.received = true;
//         resolve(orderDetail);
//         }
//         else{
//            reject("Delivery boy Unable to reach restaurant")
//         }
//     },3000);
//     })
    
// }


// function deliverOrder(orderDetail){
//     console.log(`I am on my way to deliver order ${orderDetail.customer_location}`);
    
//     return new Promise((resolve,reject)=>{
//        setTimeout(()=>{
//         console.log("Order delivered succesfully");
//         orderDetail.delivery = true;
//         resolve(orderDetail);
//     },3000)
//     })