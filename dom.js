// Single element

// let form= document.getElementById("my-form")
// let heading1 = document.querySelector("h1")




// Multiple element

// const items = document.querySelectorAll(".item")
// console.log(document.getElementsByClassName("item"))
// console.log(document.getElementsByTagName("li"))
//  items.forEach(item => {
//     console.log(item)
//  });

// const ul = document.querySelector(".items")
// ul.remove();
// // ul.lastElementChild.remove()
// ul.firstElementChild.textContent = "hello"
// ul.children[0].textContent = "Hello"
// ul.lastElementChild.innerHTML = "<h4>HEllo world</h4>"

// let btn = document.querySelector(".btn");

// btn.addEventListener("click",(e)=>{
//     e.preventDefault()
// btn.style.backgroundColor = "blue";
// // document.getElementById("my-form").style.backgroundColor = "grey"
// document.querySelector("body").classList.add('bg-dark')
// document.querySelector(".items").lastElementChild.innerHTML = "<h4>The form is submitted</h4>"
// })

const form= document.querySelector("#my-form")
const btn = document.querySelector(".btn")
const msg= document.querySelector(".msg")
const name1= document.querySelector("#name").value
const email= document.querySelector("#email").value
const li= document.querySelector("#users")


form.addEventListener("submit" ,onSumbit)

function onSumbit(e){
e.preventDefault();
if(name1 ==="" || email===""){
    
    msg.innerHTML = "Please fill up the form"
    msg.classList.add("error")
setTimeout(()=> msg.remove() ,3000)
}
else{
    
}
}