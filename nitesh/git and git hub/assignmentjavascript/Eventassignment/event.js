
// Section 1 - Event Handling Basics 
// 1. Handle a Button Click 
// Create a button and use addEventListener() to display a message when the button is clicked. 
// Example: 
// HTML: 
// <button id="btn">Click Me</button> 
// Output: 
// Button Clicked!

// let btn = document.querySelector("#btn");
btn = document.createElement("button");
btn.textContent = "click me 1"
document.body.appendChild(btn)
btn.addEventListener("click", (e) => {
    let p = document.querySelector("#btn1")
    p.textContent = "button clicked"
    p.classList.remove("btn1")
    document.body.appendChild(p)

})



// Question 2
// Create a paragraph and a button. Use addEventListener() to change the paragraph text when the button 
// is clicked. 
// Example: 
// Before: 
// Welcome to my website! 
// After clicking the button: 
// Thanks for visiting! 

let p1 = document.querySelector("#welcome")
let btn1 = document.createElement("button");
btn1.textContent = "click button 2"
document.body.appendChild(btn1);
function fun1() {
    p1.classList.add("p1")
    p1.textContent = " Thanks for visiting! "
}
btn1.addEventListener("click", fun1)




// Question 3
// Create a heading and use addEventListener() with the mouseover event to change its text when the 
// mouse moves over it
// Example: 
// Before: 
// JavaScript 
// After mouseover: 
// Mouse is over the heading! 

let p2 = document.createElement("p")
p2.textContent = "javascript"
document.body.appendChild(p2)

p2.addEventListener(`mouseover`, (e) => {
    e.preventDefault()
    p2 = document.createElement("p")
    p2.textContent = "Mouse is over the heading! "
    console.log(p2)


})




// Question 4
// Create a button and use the event object to identify the element that was clicked.
// Example:
// HTML:
// <button id="btn">Click Me</button>
// Output:
// BUTTON


let btn3 = document.querySelector("#btn3")
btn3.addEventListener(`click`, (e) => {
    console.log(e.target.tagName)

})


// Question 5
// Create a <div> and use a mousemove event to display the mouse coordinates using the event object's 
// clientX and clientY properties. 
// Example Output: 
// X: 250 
// Y: 180 

let client = document.querySelector("#client")
let cordinate = document.getElementById("cordinate")
client.addEventListener("mousemove", function (event) {
    cordinate.textContent = `X:${event.clientX} y:${event.clientY}`
})




// question 6
// Create an input field and use the event object's target.value to display the entered value. 
// Example: 
// Input: 
// JavaScript 
// Output: 
// You typed: JavaScript 

const inp = document.querySelector("#inp")
inp.textContent = "javascript"
inp.addEventListener("input", (e) => {
    console.log(`you typed,${e.target.value}`)
})


// Section 3 - Removing and Controlling Events 
// 7. Remove an Event Listener 
// Create a button and attach a click event using addEventListener(). Create a separate function and use 
// removeEventListener() to stop the click event when required. 
// Example: 
// Before removing the listener: 
// Button clicked! 
// After removing the listener: 
// Clicking the button should no longer display the message.



const remo = document.querySelector("#remo")
const removeButton = document.querySelector("#removeButton")
function showMessage() {
    console.log("Button clicked! ")
}
remo.addEventListener("click", showMessage)

if (removeButton) {
    removeButton.addEventListener(`click`, function () {
        remo.removeEventListener(`click`, showMessage)
        remo.textContent = `Clicking the button should no longer display the message.`
    })
}


// removeButton.addEventListener('click', function remov() {
//     remo.removeEventListener(`click`, showMessage)
// })



// 8. Run an Event Only Once 
// Create a button and use addEventListener() with the once option so that the event runs only the first 
// time the button is clicked. 
// Example: 
// First click: 
// Welcome! 
// Second click: 
// No message should be displayed.


const message = document.querySelector("#message")
message.addEventListener(`click`, (e) => {
    message.textContent = `welcome`
    console.log(`welcome`)
}, { once: true })




// 9. Stop Event Propagation 
// Create a parent <div> containing a button. Add click events to both parent and button. Use 
// stopPropagation() so that clicking the button does not trigger the parent's click event. 
// Example: 
// Without stopPropagation(): 
// Button clicked 
// Parent clicked 
// With stopPropagation(): 
// Button clicked

const good = document.querySelector(`#good`)
const morning = document.querySelector(`#morning`)

good.addEventListener(`click`, (e) => {
    console.log(`parentClicked`)
})
morning.addEventListener(`click`, (e) => {
    e.stopPropagation()
    console.log(`buttoncClicked`)

})



// Section 4 - Bubbling, Capturing & Default Actions 
// 10. Demonstrate Event Bubbling 
// Create a parent <div> containing a child <button>. Add click events to both elements and observe the 
// order in which the events execute when the button is clicked. 
// Example: 
// HTML Structure: 
// <div id="parent"> 
// <button id="child">Click Me</button> 
// </div> 
// Expected Output: 
// Button clicked 
// Parent clicked



const god = document.querySelector(`#god`)
const night = document.querySelector(`#night`)

night.addEventListener(`click`, (e) => {
    console.log(`buttoncClicked`)
})
god.addEventListener(`click`, (e) => {
    console.log(`parentClicked`)
})


// 11. Demonstrate Event Capturing
// Create a parent <div> containing a button. Add click event listeners to both using the capturing phase
// and observe the order in which the events execute.
// Example:
// Expected Output:
// Parent clicked
// Button clicked




const go = document.querySelector(`#go`)
const Afternoon = document.querySelector(`#Afternoon`)

Afternoon.addEventListener(`click`, (e) => {
    console.log(`buttoncClicked`)
}, { capture: true })
go.addEventListener(`click`, (e) => {

    console.log(`parentClicked`)
}, { capture: true })



// Section 5 - Event Delegation 
// 12. Handle Multiple Buttons Using Event Delegation 
// Create multiple buttons inside a parent <div>. Add only one event listener to the parent and use event 
// delegation to identify which button was clicked. 
// Example: 
// HTML: 
// <div id="buttons"> 
// <button>HTML</button> 
// <button>CSS</button> 
// <button>JavaScript</button> 
// </div> 
// When JavaScript button is clicked: 
// JavaScript button clicked 


const buttons = document.querySelector(`#buttons`)
buttons.addEventListener(`click`, function (event) {
    if (event.target.tagName === "BUTTON") {
        console.log(`you clicked ${event.target.textContent}button`)
    }
})


// 13. Handle a Dynamic List Using Event Delegation
// Create a list of items and add one event listener to the <ul>. Use event delegation to display the text of
// the clicked list item.
// Example:
// HTML:
// <ul id="skills">
// <li>HTML</li>
// <li>CSS</li>
// <li>JavaScript</li>
// </ul>
// When CSS is clicked:
// You clicked: CSS

const list=document.querySelector("#list")
list.addEventListener(`click`,function(event){
    // if(event.target.tagNmae==="LI"){
    //     console.log(`you clicked:${event.target.textContent}`)
    // }
    console.log(event.target.textContent)
})