// Cart Data
let cart = [];

// Elements
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");

const cartBtn = document.getElementById("cartBtn");
const cartBox = document.getElementById("cartBox");
const closeCart = document.getElementById("closeCart");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginBox = document.getElementById("loginBox");
const closeLogin = document.getElementById("closeLogin");
const loginSubmit = document.getElementById("loginSubmit");

// Add To Cart
function addToCart(productName){

    cart.push(productName);

    cartCount.innerText = cart.length;

    displayCart();

    alert(productName + " added to cart!");
}

// Display Cart Items
function displayCart(){

    cartItems.innerHTML = "";

    cart.forEach((item)=>{

        let li = document.createElement("li");

        li.innerText = item;

        cartItems.appendChild(li);

    });
}

// Open Cart
cartBtn.addEventListener("click", ()=>{

    cartBox.style.display = "flex";

});

// Close Cart
closeCart.addEventListener("click", ()=>{

    cartBox.style.display = "none";

});

// Open Login
loginBtn.addEventListener("click", ()=>{

    loginBox.style.display = "flex";

});

// Close Login
closeLogin.addEventListener("click", ()=>{

    loginBox.style.display = "none";

});

// Login Button
loginSubmit.addEventListener("click", ()=>{

    alert("Login Successful!");

    loginBox.style.display = "none";

});

// Logout Button
logoutBtn.addEventListener("click", ()=>{

    alert("Logged Out Successfully!");

});

// Search Function
function searchProduct(){

    let input = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    let products =
    document.querySelectorAll(".product-card");

    products.forEach((product)=>{

        let title = product
        .querySelector("h3")
        .innerText
        .toLowerCase();

        if(title.includes(input)){

            product.style.display = "block";

        }
        else{

            product.style.display = "none";

        }

    });

}

// Close Popup When Clicking Outside
window.onclick = function(event){

    if(event.target === loginBox){

        loginBox.style.display = "none";

    }

    if(event.target === cartBox){

        cartBox.style.display = "none";

    }

};