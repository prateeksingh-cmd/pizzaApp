import * as readlineSync from 'readline-sync';
type Pizza  = { name: string; price: number };
type Order={ 
    id:number
    pizza:Pizza
    status:string

}
const menu:Pizza[] =[
    { name: "Margherita",price:8},
    { name: "pepperoni",price:10},
    { name: "Hawannian",price:10},
    { name: "Veggie",price:9}
]
let cashInRegister=100
let orderQueue:any[]=[]
//  here orderque can also be done by making its tyope and implenet it same manner 
//  First Challenge
//  a utility fn to add new pizza that adds pizza object and add new to menu
let a:string= readlineSync.question("Enter name of Pizza: ")
let p:number= Number(readlineSync.question("Enter price to be add: "))
function AddPizzaMenu(name:string,price:number){
    menu.push({name,price}) 
    console.log("updated menu:",menu)

}
AddPizzaMenu(a,p)

//  second challenge 
// write another utility function place order that takes a pizza name and fins object in pizza menu
//  add the income to cash registr
// pushes the sane object to order queue
// returns the new order object 

function placeorder(name:string){
   let pizza: any = null;

  for (let i = 0; i < menu.length; i++) {
    if (menu[i].name.toLowerCase() === name.toLowerCase()) {
      pizza = menu[i];
      break;
    }
  }
    if (!pizza) {
        console.log("SOrry, that pizza is not in menu")
        return null;
    }
cashInRegister +=pizza.price
orderQueue.push(pizza)
console.log("Order placed:", pizza);
console.log(" Cash in register:", cashInRegister);
console.log(" Order queue:", orderQueue);
return pizza
    
}
const pizzaname= readlineSync.question("Enter the pizza you want to search: ")
placeorder(pizzaname)

