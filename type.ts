type Address ={
    street:string
    city:string
    country:string

}
type Person ={
    name:string
    age:number
    isStudent:boolean
    address ?:Address
}
let person1:Person={
    name:"Joe",
    age:34,
    isStudent:true,
    address:{
        street:"123",
        city:"jaunpur",
        country:"USA"
    }

}
let person2:Person={
    name:"Joe",
    age:34,
    isStudent:true,
    

}
let people:Person[]=[person1,person2]

let myname="bob"
const myName="bob"

type User = {
    username:string
    role:"guest"|"member" | "admin"
}

type UserRole="guest"|"member"|"admin"