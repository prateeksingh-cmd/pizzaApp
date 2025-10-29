"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlineSync = require("readline-sync");
var menu = [
    { name: "Margherita", price: 8 },
    { name: "pepperoni", price: 10 },
    { name: "Hawannian", price: 10 },
    { name: "Veggie", price: 9 }
];
var cashInRegister = 100;
var orderQueue = [];
//  First Challenge
//  a utility fn to add new pizza that adds pizza object and add new to menu
var a = readlineSync.question("Enter name of Pizza: ");
var p = Number(readlineSync.question("Enter price to be add: "));
function AddPizzaMenu(name, price) {
    menu.push({ name: name, price: price });
    console.log("updated menu:", menu);
}
AddPizzaMenu(a, p);
//  second challenge 
// write another utility function place order that takes a pizza name and fins object in pizza menu
//  add the income to cash registr
// pushes the sane object to order queue
// returns the new order object 
function placeorder(name) {
    var pizza = null;
    for (var i = 0; i < menu.length; i++) {
        if (menu[i].name.toLowerCase() === name.toLowerCase()) {
            pizza = menu[i];
            break;
        }
    }
    if (!pizza) {
        console.log("SOrry, that pizza is not in menu");
        return null;
    }
    cashInRegister += pizza.price;
    orderQueue.push(pizza);
    console.log("Order placed:", pizza);
    console.log(" Cash in register:", cashInRegister);
    console.log(" Order queue:", orderQueue);
    return pizza;
}
var pizzaname = readlineSync.question("Enter the pizza you want to search");
placeorder(pizzaname);
