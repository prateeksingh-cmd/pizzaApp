"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlineSync = require("readline-sync");
var menu = [
    { id: 1, name: "Margherita", price: 8 },
    { id: 2, name: "pepperoni", price: 10 },
    { id: 3, name: "Hawannian", price: 10 },
    { id: 4, name: "Veggie", price: 9 }
];
var cashInRegister = 100;
var orderQueue = [];
//  here orderque can also be done by making its tyope and implenet it same manner 
//  First Challenge
//  a utility fn to add new pizza that adds pizza object and add new to menu
var a = readlineSync.question("Enter name of Pizza: ");
var p = Number(readlineSync.question("Enter price to be add: "));
var q = Number(readlineSync.question("Enter id of the pizza: "));
function AddPizzaMenu(name, price, id) {
    menu.push({ id: id, name: name, price: price });
    console.log("updated menu:", menu);
}
AddPizzaMenu(a, p, q);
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
var pizzaname = readlineSync.question("Enter the pizza you want to search: ");
placeorder(pizzaname);
//  challenge
//  write a code to check a parameter is string or a number, and use the menu.fin() method accordingly
var identifiers = readlineSync.question("Enter an identifier: ");
function getPizzaDetails(identifier) {
    // check if identifier is a number or string
    if (typeof identifier === "string") {
        var pizza = menu.find(function (p) { return p.name.toLowerCase() === identifier.toLowerCase(); });
        return pizza;
    }
    else if (typeof identifier === "number") {
        var pizza = menu.find(function (p) { return p.id === identifier; });
        return pizza;
    }
}
// convert input to number if it looks like one
var parsedIdentifier = !isNaN(Number(identifiers)) && identifiers.trim() !== ""
    ? Number(identifiers)
    : identifiers;
var result = getPizzaDetails(parsedIdentifier);
if (result) {
    console.log("Pizza found:", result);
}
else {
    console.log("Pizza not found");
}
