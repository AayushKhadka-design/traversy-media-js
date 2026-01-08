// console.log("Travesy media")


// const x = null;
// const y = undefined;
// let z ;
// // z and y are undefined

// let str ="aayush-khadka"
// console.log(str.split("-"))
// // converts the sring into array from spiltted part here the array will be with two elements aayush and khadka
// let items = "potato,cauliflower,tamato,carrot"
// console.log(items.split(","))
// // array of four elements will be formed elements will be potato cauliflower tamato carrot

// // way to create array 
// let arr = new Array(1,2,3,4,5,6)
// console.log(arr)
// // array can  have different data types
// // eg
// let me = ["aayush","khadka",17,{interest:"cricket",isStudent:true}]

// // elements of array can be reassigned but the array can not be reassigned
// console.log(me[4]="bsc csit")
// console.log(me)

// console.log(Array.isArray(arr))
// // Array.isArray()  -> checks variablea is array or not
// console.log(me.indexOf("aayush"))
// // gives the index of element 
// // if the elemet do not exists then it will return -1



// const person={
//      firstName :"Bro",
//      lastName :'code',
//      age:17,
//      hobbies:['cricket',"music","coding"],
//     address:{
//         district:"Kathmandu",
//         place:"New Baneshowor",
//         street:"Kharibot"
//     }
// }
// // alert will not work for objects
// console.log(person)
// console.log(person.firstName)
// console.log(person.hobbies[1])
// console.log(person.address.district)

// // Destructing
// const  {firstName,lastName} = person
// console.log(firstName)
// const{age} = person;
// console.log(age)

// // for embedded objects  object inside object
// const {address:{place}}=person;
// console.log(place)


// // adding new properties in objects
// person.email = "aayushpoudelkhadka322@gmail.com"
// console.log(person)


// const todos =[{
//     id:1,
//     task:"take out the trash",
//     isCompleted:true

// },{ 
//     id:2,
//     task:"clean the room",
//     isCompleted:true},
//     {
//          id:3,
//     task:"buy the goods",
//     isCompleted:false}]

//     console.log(todos[1].task)

//     // converting the array into json
//     todoJson = JSON.stringify(todos)
//     console.log(todoJson)
    // JSONs.stringfy() ->convert an array to json

    // to = JSON.parse(todoJson)
    // console.log(to)
    // JSON.parse() ->used to convert the json into array
// let i =0
//     while(i<=10){
//         console.log("i am smaller or equal to ten")
//         i++;
//     }

//     // let num = prompt("Enter a number : ")
//     // while (num != 10){
//     //     alert("You entered the wrong number")
//     //     num = prompt("Enter a number again : ")
//     // }
//     console.log("you entered the right number")
//  let arr= [1,2,34,45,6,6]
//    for (const element of arr) {
//     console.log(element)
//    }
//    const todos =[{
//     id:1,
//     task:"take out the trash",
//     isCompleted:true

// },{ 
//     id:2,
//     task:"clean the room",
//     isCompleted:true},
//     {
//          id:3,
//     task:"buy the goods",
//     isCompleted:false}]

// for (const element of todos) {
//     console.log(element.task)
// }
// todos.forEach(element => {
//     console.log(element.task)
// });

// // map() ->returns a  new array from an existing array
// const TODOS =todos.map(element => {
//     return element.id
// });
// console.log(TODOS)
// // filter -> returns an array which fulfils the given condition
// const TODO =todos.filter(element => {
//     return element.isCompleted === true
// }).map(element=>{
//     return element.task
// });
// console.log(TODO)

// arrow function 
// const sum = (a,b)=>{
//     return a +b
// }
// console.log(sum(2,3))


// const sum1 =(a=2,b=2)=> a+b;
// console.log(sum1())
   
// function Person (firstName,lastName,age,dob){
//     this.firstName  =firstName
//     this.lastName = lastName
//     this.age = age
//     this.dob = new Date(dob)
    // this.getFullYear = function(){
    //     return this.dob.getFullYear()
    // }
    // this.getFullName = function(){
    //     return this.firstName +" " +this.lastName
    // }
// }
// Prototype
    // Person.prototype.getFullYear = function(){
    //     return this.dob.getFullYear()
    // }
    // Person.prototype.getFullName = function(){
    //     return`${this.firstName} ${this.lastName}`
    // }



// const person = new Person("Jhon","Doe","12","2018-01-12")
// const person1= new Person("Jhon","Doe","12","2018-01-12")
// const person2 = new Person("Jhon","Doe","12","2018-01-12")


// console.log(person.dob.getFullYear())
// console.log(person.getFullName())

// Date method

// let date = new Date()
// console.log(date)
// console.log(date.getTimezoneOffset())
// console.log(date.getDay())
// console.log(date.getMilliseconds())
// and many more functions


// class

class Person {
    constructor(firstName,lastName,age,dob){
    this.firstName  =firstName
    this.lastName = lastName
    this.age = age
    this.dob = new Date(dob)
    }
    getFullName(){
        return`${this.firstName} ${this.lastName}`
    }
    getFullYear(){
        return this.dob.getFullYear()
    }
}

const person = new Person("Bro","code","12","2034-12-23")
console.log(person.getFullName())