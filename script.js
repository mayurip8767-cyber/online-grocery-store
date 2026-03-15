let products = JSON.parse(localStorage.getItem("cart")) || [];

function addProduct(){

let name = document.getElementById("productName").value;
let price = document.getElementById("productPrice").value;

let product = {
name:name,
price:price
};

products.push(product);

localStorage.setItem("products", JSON.stringify(products));

displayProducts();

}

function displayProducts(){

let list = document.getElementById("productList");

list.innerHTML="";

products.forEach((p,index)=>{

let li = document.createElement("li");

li.innerHTML = p.name + " - ₹" + p.price +
" <button onclick='deleteProduct("+index+")'>Delete</button>";

list.appendChild(li);

});

}

function deleteProduct(index){

products.splice(index,1);

localStorage.setItem("products", JSON.stringify(products));

displayProducts();

}

function removeItem(index){

let cartData = JSON.parse(localStorage.getItem("cart")) || [];

cartData.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cartData));

location.reload();

}

function placeOrder() {
    alert("Order Placed Successfully!");
    window.location.href = "order-confirmation.html";
}

function addCart(product){
alert(product + " added to cart");
}

function searchProduct(){

let input = document.getElementById("search").value.toLowerCase();

if(input === "rice"){
window.location.href="products.html";
}
else if(input === "sugar"){
window.location.href="products.html";
}
else{
alert("Product not found");
}

}
else{

alert("Invalid Email or Password");

}

}

function addCart(product){
cart.push(product);
localStorage.setItem("cart", JSON.stringify(cart));
alert(product + " added to cart");
}

window.onload = function(){
let cartData = JSON.parse(localStorage.getItem("cart")) || [];
let list = document.getElementById("cartItems");

cartData.forEach(function(item){
let li = document.createElement("li");
li.innerText = item;
list.appendChild(li);
});
}

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartContainer = document.getElementById("cart-items");

  cartContainer.innerHTML = "";

  cart.forEach(function(product) {
    cartContainer.innerHTML += `
      <div>

 function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({name: name, price: price});

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart");
}     

<script src="script.js"></script>
<footer>

<p>© 2026 Grocery Store Website</p>

<p>Contact: grocery@email.com</p>

<p>Phone: +91 9876543210</p>

</footer>