

// Section 1 - Selecting and Modifying Elements 
// 1. Select an Element by ID 
// Create a heading with an id of title and use getElementById() to select it and change its text. 
// Example: 
// HTML: <h1 id="title">Welcome</h1> 
// Output: Hello JavaScript


let h1 = document.getElementById(`title`)
h1.textContent = `javascript`;


// 2. Select an Element Using querySelector() 
// Create a paragraph with a class description and use querySelector() to select it and change its text 
// content. 
// Example: 
// HTML: <p class="description">Old Text</p> 
// Output: New Description

let p1 = document.querySelector(".description")
p1.textContent = "new description logic"




// question 3
// Create three <li> elements with the class item. Use querySelectorAll() to select all of them and change 
// their text color using the style property. 
// Example: 
// HTML: <li class="item">HTML</li> 
// <li class="item">CSS</li> 
// <li class="item">JavaScript</li> 
// Expected Result: All three list items should have the changed text color. 


const li = document.querySelectorAll(".item")
li.forEach(item => {
    item.style.color = "red";
})



// question 4
// Create a paragraph containing some text and use textContent to replace its content with a new message. 
// Example: 
// Before: <p id="message">Old Message</p> 
// After: Welcome to JavaScript! 

let message = document.querySelector("#message")
message.textContent = `welcome to javascript`




// Question 5
// Create a <div> with an id of container and use innerHTML to add a heading and a paragraph inside it. 
// Example: 
// Expected HTML inside the container: 
// <h2>My Website</h2> 
// <p>Welcome to my website!</p> 

let container = document.querySelector("#container")
container.innerHTML = ` <h2>My Website</h2>
<p> welcome to my website</p> `



// Question 6
// 6. Change an Attribute Using setAttribute()
// Create an image element and use setAttribute() to change its src and alt attributes.
// Example:
// HTML: <img id="profileImage" src="old.jpg" alt="Old Image">
// Expected Result: The image should have the new src and alt values. 




let img = document.querySelector("#profileimg")
img.setAttribute("src", "new.jpg")
img.setAttribute("alt", "new Image")


// Question 7
// Create a button and use classList.add() to add a class to it. Then use classList.remove() to remove the 
// class. 
// Example: 
// HTML: <button id="btn">Click Me</button> 
// Expected Result: The button should have the class added and then removed using JavaScript


let btn = document.querySelector("#btn")
btn.textContent = "click me"
btn.classList.add("btnclass")

btn.classList.remove("btnclass")
// btn.classList.add("style.red")




// Question 8
// Create a heading and use the style property to change its color, fontSize, and backgroundColor. 
// Example: 
// HTML: <h1 id="heading">JavaScript</h1> 
// Expected Result: The heading should display with the new styles applied through JavaScript.


let heading = document.querySelector("#heading")
heading.style.color = "red";
heading.style.backgroundColor=`black`;
heading.style.font="italic"



// Question 9
// Create a button with a custom data-id attribute and use the dataset property to read its value. 
// Example: 
// HTML: <button id="productBtn" data-id="101">View Product</button> 
// Output: 101 

let productbtn=document.querySelector("#productBtn");
// productbtn.dataSet()
console.log(productbtn.dataset.id)
productbtn.dataset.id



// Question 10
// 10. Create an Element Using createElement() 
// Create a new <p> element using createElement(), add some text to it using textContent, and display it 
// on the webpage. 
// Example: 
// Expected Output: This paragraph was created using JavaScript

let p2 = document.createElement("p")
p2.textContent = "p is create by javascriopt to "
window.document.body.appendChild(p2)



// Queston 11
// Create a <ul> in HTML. Use JavaScript to create a new <li> element and add it to the list using 
// appendChild(). 
// Example: 
// HTML: <ul id="skills"></ul> 
// Expected Output: HTML, CSS, JavaScript

let skills = document.createElement("ul")
skills.id = skill;
let skillitems= document.createElement("li")
skillitems.textContent= "HTML, CSS, JavaScript"
skills.appendChild(skillitems)
document.body.appendChild(skills)



// Question 12
// Create a list and use append() to add an item at the end and prepend() to add an item at the beginning. 
// Example: 
// Before: CSS, JavaScript 
// After: HTML, CSS, JavaScript, React 

let list = document.createElement("ul")
list.innerHTML=`<li> CSS</li><li> JavaScript  </li>`
document.body.appendChild(list)

react=document.createElement("li")
react.innerHTML="react"
list.prepend(react)

html=document.createElement("li")
html.innerHTML="html"
list.append(html)



// Question 13
// Create a list containing three items and use insertBefore() to insert a new item before the second item. 
// Example: 
// Before: HTML, JavaScript, React 
// After: HTML, CSS, JavaScript, React 

let css=document.createElement("ul")
css.innerHTML= "<li>HTML,</li> <li>JavaScript </li><li>React</li> "
document.body.appendChild(css)

 let css1=document.createElement("li")
css1.innerHTML="CSS"

css.insertBefore(css1 ,css.children[1])



// Question 14
// Create a list containing three items and remove one item using either removeChild() or remove(). 
// Example: 
// Before: HTML, CSS, JavaScript 
// After: HTML, JavaScript 


let rem=document.createElement("p")
rem.innerHTML= `<li>HTML</li><li> CSS</li><li> JavaScript  </li> `;
// rem.removeChild(rem.children[1])
// document.body.appendChild(rem)

let removeitem=rem.children[1]
rem.removeChild((removeitem))
document.body.appendChild(rem)

// Question 15 last
// Create a button and use cloneNode() to create a copy of the button. Add the cloned button to the 
// webpage. 
// Example: 
// HTML: <button id="btn">Click Me</button> 
// Expected Result: [Click Me] [Click Me] 

let btn2=document.createElement("button");
btn2.textContent="click me";
document.body.appendChild(btn2)
let btn3=btn2.cloneNode(true)
document.body.appendChild(btn3)