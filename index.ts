import * as readlineSync from 'readline-sync';
type Pizza  = {id:number, name: string; price: number };
type Order={ 
    id:number
    pizza:Pizza
    status:string

}
const menu:Pizza[] =[
    {id:1, name: "Margherita",price:8},
    {id:2, name: "pepperoni",price:10},
    {id:3, name: "Hawannian",price:10},
    {id:4, name: "Veggie",price:9}
]
let cashInRegister=100
let orderQueue:any[]=[]
//  here orderque can also be done by making its tyope and implenet it same manner 
//  First Challenge
//  a utility fn to add new pizza that adds pizza object and add new to menu
let a:string= readlineSync.question("Enter name of Pizza: ")
let p:number= Number(readlineSync.question("Enter price to be add: "))
let q:number= Number(readlineSync.question("Enter id of the pizza: "))
function AddPizzaMenu(name:string,price:number,id:number){
    menu.push({id,name,price}) 
    console.log("updated menu:",menu)

}
AddPizzaMenu(a,p,q)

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

//  challenge
//  write a code to check a parameter is string or a number, and use the menu.fin() method accordingly

let identifiers = readlineSync.question("Enter an identifier: ");

function getPizzaDetails(identifier: string | number) {
  // check if identifier is a number or string
  if (typeof identifier === "string") {
    const pizza = menu.find(
      (p) => p.name.toLowerCase() === identifier.toLowerCase()
    );
    return pizza;
  } else if (typeof identifier === "number") {
    const pizza = menu.find((p) => p.id === identifier);
    return pizza;
  }
}

// convert input to number if it looks like one
let parsedIdentifier: string | number =
  !isNaN(Number(identifiers)) && identifiers.trim() !== ""
    ? Number(identifiers)
    : identifiers;

let result = getPizzaDetails(parsedIdentifier);

if (result) {
  console.log("Pizza found:", result);
} else {
  console.log("Pizza not found");
}
