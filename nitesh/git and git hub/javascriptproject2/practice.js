// let hello = document.querySelector(`body`)
// let colorStr = "0123456789abcdef";
// setInterval(() => {
//     let color = " "
//     for (let i = 0; i < 6; i++) {
//         let randomvalue = Math.floor(Math.random() + colorStr.length)
//         color = color + colorStr.length*randomvalue
//     }
//     hello.style.backgroundColor = `#${color}`
// }, 10);

// function first(){
// setTimeout(() => {
//  hello.style.color=`blue`
// }, 1000);
// }
// first()


// console.log(`task1`)
// setTimeout(function(){
//     console.log(`task3`)
// },10)
// console.log(`task2`)


// console.log(`hello`)
// setInterval(function(){
//     console.log(`hii`)
// },10000)


// let count=0;
// let id=setInterval(function(){
//     count++
//     if(count<10){
//         clearInterval(id)
//     }
//      console.log(`hi`);
// },100)

// function searchPizza(cb1) {
//     console.log(`Pizza searching`);
//     setTimeout(function () {
//         console.log(`herre is the pizza menu`);
//         let price = 500;
//         cb1(price)
//     }), 2000
// }
// function addToCart(cb2) {
//     console.log(`add ho gaya`)
//     setTimeout(function () {
//         console.log(`pizza added to cart`);
//        cb2()
//     }),3000 
// }
// function payment(price) {
//     console.log(`payment karo ${price}`);
//     setTimeout(function () {
//         console.log(`payment comleted ${price}`)
//     }, 4000);
// }
// searchPizza(function (price) {
//     addToCart(function () {
//         payment(price, function () {
// console.log(`hello nice`)
//         })
//     })
// })


// let p = new Promise(function (resolve, reject) {

//     reject(`nice`)
//       resolve(`hello`)
// })
// p.then(function onfulfilled(val) {
//     console.log(val)
// }, function onRejected(val) {
//     console.log(val)
// }).catch(()=>{
//     console.log(val)
// }).finally(()=>{
//     console.log(`bahut acche`)
// })
// console.log(p)


// let p= new Promise(function (resolve,reject){
//   // resolve()
//   reject()
// })
// p.then(()=>{
// console.log(`thank you`)
// }).catch(()=>{
//   console.log(`best Work`)
// })


// function searchPizza() {
//   return new Promise(function (resolve, reject) {
//     console.log(`Pizza searching`);
//     setTimeout(function fun1() {
//       console.log(`herre is the pizza menu`);
//       let price = 500;
//       resolve(price)
//     }), 2000
//   })

// }
// function addToCart(price) {
//   return new Promise(function (resolve, reject) {
//     console.log(`add ho gaya`)
//     setTimeout(function fun2() {
//       console.log(`pizza added to cart`);
//       resolve(price)
//     }), 3000
//   })

// }
// function payment(price) {
//   return new Promise(function (resolve, reject) {
//     console.log(`payment karo ${price}`);
//     setTimeout(function fun3() {
//       let isPaymentSuccesful = true;
//       if (isPaymentSuccesful) {
//         console.log(`hello payment succesful`)
//         console.log(`payment comleted ${price}`)
//       }
//       else {
//         console.log(`payment baki hai`)
//         console.log(`payment karo fir khana ${price}`)
//       }

//     }, 4000);
//   })

// }
// searchPizza(function (price) {
//     addToCart(function () {
//         payment(price, function () {
// console.log(`hello nice`)
//         })
//     })
// })
// let result=search
// searchPizza().then(function (price) {
//   return addToCart(price)
//     .then(function (price) {
//       return payment(price)
//         .then(function () {
//           console.log(`bas aa hi gaya hai `)
//             .catch(function (error) {
//               console.log(error)
//             })
//         })
//     })
// })


// async function orderFood() {
//   try {
//     let price=await searchPizza()
//     await addToCart()
//     await payment(price)
// console.log(`dont forget your pizza`)
//   } catch (error) {
//     console.log(`free me milega pizza`)
//   }
// }
// orderFood()
function home() {
  return new Promise(function (resolve, reject) {
    console.log(`ticket hai ....`)
    setTimeout(function () {
      console.log(`yes`)
      let ticketPrice = 100
      resolve(ticketPrice)
    }), 2000
  })
}
function come(ticketPrice) {
  return new Promise(function (resolve, reject) {
    console.log(`give rupees first ${ticketPrice}`)
    setTimeout(function () {
      console.log(`thank to gave rupees ${ticketPrice}`)
      resolve(ticketPrice)
    }),4000
  })
}
async function welcome() {
  console.log(`you bought a ticket`)
}

async function order() {
  try {
    let price= await home()
  
    await come(price) 
     welcome()
    //  come(ticket)
  } catch (error) {
    console.log(`get out you are a age not qualifif=ed`)
  }
}
order()