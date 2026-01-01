// problem 1

const orders =[
{id:1, user:"Ali", amount:100},
{id:2, user:"Sara", amount:200},
{id:3, user:"Ali", amount:150},
]

// // expected output
// // {
// //     Ali:250,
// //     sara:200
// // }


const orderb = {};

 
for (const order of orders)
{

    const name = order.user;
    const amounts = order.amount;
    let prev;

 if (!orderb[name])
{
    orderb[name] = amounts;
  
}

else 
{
  
     orderb[name] += amounts;
}


}

// console.log(orderb)
    

// -------------------------------------------------------------------------------

// problem 2

// async function getUser(){
    
//     setTimeout(()=>{
//         return{
//             id:1, name:"Ali"
//         }
//     },1000)
// }

// const users = await getUser().then(user =>{user.json().then(console.log(user))
// } ).then (user => console.log (user)).catch(error => console.log(error))




async function getUser(){
    
  return new Promise ( resolve => {
    setTimeout(()=>{
       return (resolve ({
           id:1, name:"Ali"
        }))
    },1000)
  })
    
}

console.log(await getUser());
// const users = await getUser().then(user =>{user.json().then(console.log(user))
// } ).then (user => console.log (user)).catch(error => console.log(error))


// --------------------------------------------------------------------------------



// problem 3

const arr =[1,2,2,3,4,4,5]

// // expected output [1,2,3,4,5]

const arry = [...new Set(arr)];
console.log(arry)

// --------------------------------------------------------------------------------


// problem 4

const users =[
{id:1, user:"Ali", isActive:true},
{id:2, user:"Sara", isActive:false},
{id:3, user:"John", isActive:true},
]

// // // return only active user name and id 
// const obj = [];
const acuser  = users.filter(user=> user.isActive)
const length = acuser.length;


for(const user of acuser)
{
console.log('id: '+user.id+' name: '+ user.user)
}


// const names = acuser.name;

// console.log(names)