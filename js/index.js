


var productList = []
var product = {}
var update_btn = document.getElementById("update-btn")
var add_btn = document.getElementById("add-btn")
var currentIndex

var productName = document.getElementById("productName")
var productPrice = document.getElementById("productPrice")
var productCategory = document.getElementById("productCategory")
var productDescription = document.getElementById("productDescription")
var productImage = document.getElementById("productImage")

var nameRegex = /^[A-Za-z]{3,20}$/;




if (localStorage.getItem("productList") !== null) {
    productList = JSON.parse(localStorage.getItem("productList"))
    displayProduct(productList);


}

function createProduct() {

    product = {
        productName: document.getElementById("productName").value,
        productPrice: document.getElementById("productPrice").value,
        productCategory: document.getElementById("productCategory").value,
        productDescription: document.getElementById("productDescription").value,
        productImage: document.getElementById("productImage").value
    }
     
    if(!nameRegex.test(productName.value)){
        document.getElementById("pnError").classList.remove("d-none");
        return
    } else {
        document.getElementById("pnError").classList.add("d-none");
    }

    console.log(product);

    productList.push(product)
    localStorage.setItem("productList", JSON.stringify(productList))

    displayProduct(productList)

    clearForm()


}

// single responsibility principle
// DRY
// ${} <<<< template literal 

function displayProduct(list) {
    var productBody = document.getElementById("productBody")

    productBody.innerHTML = ""

    for (var i = 0; i < list.length; i++) {
        var element = list[i];
        productBody.innerHTML += `
        <tr>
        <td>${i + 1}</td>
        <td>${element.productName}</td>
        <td>${element.productPrice}</td>
        <td>${element.productCategory}</td>
        <td>${element.productDescription}</td>
        <td>   <img src="${element.productImage}" width="70" height="70" class="rounded"></td>
        <td><i class="fa-regular fa-pen-to-square" onclick="getUpdatedProduct(${i})"></i></td>
        <td><i class="fa-solid fa-trash" onclick="deleteProduct(${i})"></i></td>
    
        </tr>
        `
    }

}



function clearForm() {
    document.getElementById("productName").value = ""
    document.getElementById("productPrice").value = ""
    document.getElementById("productCategory").value = ""
    document.getElementById("productDescription").value = ""
    document.getElementById("productImage").value = ""
}






function deleteProduct(i) {
    console.log(i);
    productList.splice(i, 1)
    console.log(productList);
    localStorage.setItem("productList", JSON.stringify(productList))
    displayProduct(productList);
}




function searchProduct(list) {

    var searchTerm = document.getElementById("searchInput").value

    var founded = []

    for (var i = 0; i < productList.length; i++) {
        var element = productList[i];


        if (element.productName.toLowerCase().includes(searchTerm.toLowerCase())) {
            founded.push(element);
            console.log(founded);

        }

        displayProduct(founded)

    }


}

function getUpdatedProduct(i) {
    // console.log(i);
    add_btn.classList.add("d-none")
    update_btn.classList.remove("d-none")




    currentIndex = i
    // console.log(currentIndex);
    console.log(productList[currentIndex]);

    document.getElementById("productName").value = productList[currentIndex].productName
    document.getElementById("productPrice").value = productList[currentIndex].productPrice
    document.getElementById("productCategory").value = productList[currentIndex].productCategory
    document.getElementById("productDescription").value = productList[currentIndex].productDescription

}


function updateProduct() {
    console.log(currentIndex);

    productList[currentIndex].productName = document.getElementById("productName").value
    productList[currentIndex].productPrice = document.getElementById("productPrice").value
    productList[currentIndex].productCategory = document.getElementById("productCategory").value
    productList[currentIndex].productDescription = document.getElementById("productDescription").value


    localStorage.setItem("productList", JSON.stringify(productList))
    displayProduct(productList)
    add_btn.classList.remove("d-none")
    update_btn.classList.add("d-none")
    clearForm()
}


// regularExpression << pattern 
// /pattern/modifiers << syntax  abdelwahab Abdelwahab  /pattern/ig
// modifiers>>>flags
// i<<<<case insensitive
// g<<<<global
// m<<<<<multiline


// search method
// match <<<<< returns an array or null

// range
// [0-9]
//^ <<     not
//[^0-9]  not in range
// [a-z]
//[^a-z]
// [A-Z]
// [^A-Z]
//[abc] << specific character
//[^abc]
// [a-zA-Z]
// [a-zA-Z0-9]
// [a-z^A-Z0-9]
// .<< match any character
// \s << match white space
// \S << match any character except white space
// \d << match any digit
// \D << match any character except digit
// \w << match any word character
// \W << match any character except word character
// \b << match word in start or end
// \B << match any character except word in start or end
// test method << returns true or false

//quantifier
// + << one or more
// * << zero or more
// ? << zero or one  
// {n} << exactly n
// {minN,maxN} << n or more
// {n,m} << at least n but not more than m (range)
//^ << start of string
//$ << end of string
// ?= + value >> followed by something
// ?! + value >> not followed by something



var mystring = "Javascript Is a 12Programming language that i  love so i want to learn javascript"
var range = "12345678912456310"

var numSpecial = "1$2456^7$8#91_@31"
var list = "spamfdjhsfsdj sdmbgspamfgjsfbg ospam abspam"
var emails= "V6FpB@example.com 7yO4M@example.com 2v0kI@example.com"
var serials = "s200s s2000s s20000s s200000s s200@@0000s s20000000s s200000000s"


var colour = "colouuur color colouur colouuuuur"
var reg = /^javascript(?!\d)/ig
    // << result <<< use it in search method
console.log(mystring.match(reg)); 


// true , false <<< use it in condition
// console.log(reg.test(colour));







// DOM >>> document object model
// SELECT Element
// getElementById >> get a single element by id
// getElementsByClassName << get a collection of elements by class name and it returns an HTMLCollection
// getElementsByTagName << get a collection of elements by tag name and it returns an HTMLCollection
// getElementsByName << get a collection of elements by name and it returns a NodeList works with form elements
// querySelector << get a single element by css selector
// querySelectorAll << get a collection of elements by css selector and it returns a NodeList


// after accessing  we can now manipulate the element and add event listeners

// myElement = document.getElementById("myElement")

// myElement.addEventListener("click", function(e ) {
//     console.log("clicked");
// })

// event info  >> event info
// clientX
// clientY
// target

// the types of events
// click
// mouseover
// mouseenter
// mouseleave
// keyup
// keydown
// change








// git init >  for initializing a git repository
// git status >> for checking the status of the repository
// git add . >> for adding all files to staging area
// git commit -m "message" >> for committing the changes with a message
// git push origin master >> for pushing the changes to the remote repository