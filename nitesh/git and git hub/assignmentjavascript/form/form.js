// Section 1 – Form and Input Events 
// 1. Handle Form Submit Event 
// Create a simple form with a name input and submit button. Use the submit event to display a message 
// when the form is submitted. 
// Example: 
// Input: 
// Name: Rahul 
// Output: 
// Form submitted successfully! 

const form = document.querySelector(`#myForm`)
const message = document.querySelector(`#message`)
form.addEventListener(`submit`, function (event) {
    event.preventDefault();
    message.textContent = ` Form submitted successfully!`
})


// 2. Prevent Form Submission 
// Create a form with a submit button and use preventDefault() inside the submit event to stop the page 
// from refreshing. 
// Example: 
// Expected Result: 
// When the user clicks Submit, the form should not reload the page.



const nextForm = document.querySelector(`#nextForm`)
const show = document.querySelector(`#show`)
click.textContent = `submit button 1`
nextForm.addEventListener(`submit`, function (event) {
    event.preventDefault();
    show.textContent = ` Form submitted successfully!`
})


// 3. Display Input Using the input Event 
// Question: 
// Create an input field and use the input event to display the value entered by the user in a paragraph. 
// HTML: 
// <input type="text" id="inputBox" placeholder="Enter something"> 
// <p id="result"></p>

const newname = document.getElementById(`newname`)
newname.addEventListener(`input`, (e) => {
    console.log(e.target.value)
})


// 4. Detect Changes Using the change Event 
// Create a <select> dropdown containing three programming languages. Use the change event to display 
// the selected language. 
// Example: 
// Options: 
// HTML 
// CSS 
// JavaScript 
// When JavaScript is selected: 
// Selected Language: JavaScript 


const chooseLanguae=document.querySelector(`#chooseLanguage`)
// const option=document.querySelector(`option`)
const showMessage=document.querySelector(`#showMessage`)
chooseLanguage.addEventListener(`change`,(e)=>{
    showMessage.textContent=`selected language:${e.target.value}`
})


// 5. Handle the focus Event 
// Create an input field and use the focus event to change its border or background color when the user 
// clicks inside it. 
// Example: 
// Before Focus: 
// Normal input style 
// After Focus: 
// Input border changes.

const inputText=document.querySelector(`#inputText`)
inputText.addEventListener(`focus`,(e)=>{
    inputText.style.border="5px solid red"
    inputText.style.backgroundColor="lightgray"
})

// 6. Handle the blur Event 
// Create an input field and use the blur event to display a message when the user moves away from the 
// input field. 
// Example: 
// After leaving the input: 
// You left the input field.


const blurText=document.querySelector(`#blurText`)
const water=document.querySelector(`#water`)
blurText.addEventListener(`blur`,(e)=>{
water.textContent= `You left the input field.`
})


// Section 2 – Basic Form Validation 
// 7. Validate a Required Name Field 
// Create a form with a name input. When the form is submitted, check whether the name field is empty. 
// Display an error message if it is empty. 
// Example: 
// Input: 
// Name: 
// Output: 
// Name is required.

const second=document.querySelector(`#second`)
const secondSubmit=document.querySelector(`#secondSubmit`)
const experience=document.getElementById(`experience`)

second.addEventListener(`submit`,function(event){
   event.preventDefault();
   if(experience.value.trim()===""){
secondSubmit.textContent=`name is required`
   }
   else{
    secondSubmit.textContent=""
   }
})

// 8. Validate Email Field 
// Create a form with an email input and check whether the email field is empty during form submission. 
// Display an appropriate message if no email is entered. 
// Example: 
// Input: 
// Email: 
// Output: 
// Email is required.

let third=document.getElementById(`third`)
let emailinput=document.getElementById(`emailinput`)
let error=document.getElementById(`error`)
third.addEventListener(`submit`,function(event){
event.preventDefault();
if(emailinput.value.trim()===""){
    error.textContent='email dalna nahi to yaha se bhag'
}
else{
    error.textContent="bahut sahi kiya gadhe"
}
})


// 9. Validate Password Length 
// Create a password field and validate that the password contains at least 6 characters. 
// Example: 
// Input: 
// Password: abc 
// Output: 
// Password must be at least 6 characters.

let fourth=document.getElementById(`fourth`)
let password=document.querySelector(`##password`)
let submitjaldi=document.getElementById(`submitjaldi`)
let passwordError=document.getElementById(`passwordError`)
fourth.addEventListner(`submit`,(e)=>{
    if(password.length<6){
        passwordError.textContent=`Password must be at least 6 characters.`
    }
    else{
        passwordError.textContent=""
    }
})



// 10. Validate Multiple Form Fields 
// Create a form containing name, email, and password fields. On submission, check whether any of the 
// fields are empty and display an appropriate error message. 
// Example:
// Input: 
// Name: Rahul 
// Email: 
// Password: 123456 
// Output: 
// Email is required. 