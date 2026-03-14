
// ==============================
// PLANT DATA (30 PLANTS)
// ==============================

const plants = [

{
name:"Snake Plant",
price:299,
category:"Indoor",
desc:"Air purifying indoor plant.",
image:"https://images.unsplash.com/photo-1593691509543-c55fb32e7355"
},

{
name:"Aloe Vera",
price:199,
category:"Medicinal",
desc:"Medicinal plant used for skin care.",
image:"https://images.unsplash.com/photo-1599423300746-b62533397364"
},

{
name:"Money Plant",
price:249,
category:"Indoor",
desc:"Popular plant for prosperity.",
image:"https://images.unsplash.com/photo-1604762512525-8b9f88b6e5b1"
},

{
name:"Peace Lily",
price:349,
category:"Indoor",
desc:"Beautiful flowering indoor plant.",
image:"https://images.unsplash.com/photo-1601985705806-5b9a71f6004f"
},

{
name:"Spider Plant",
price:199,
category:"Indoor",
desc:"Easy growing air purifier plant.",
image:"https://images.unsplash.com/photo-1614594975525-e45190c55d0b"
},

{
name:"Areca Palm",
price:399,
category:"Indoor",
desc:"Decorative indoor palm plant.",
image:"https://images.unsplash.com/photo-1598887142487-3c854d51d6c7"
},

{
name:"Rubber Plant",
price:349,
category:"Indoor",
desc:"Large glossy leaves plant.",
image:"https://images.unsplash.com/photo-1598880940080-ff9a29891b85"
},

{
name:"Tulsi",
price:149,
category:"Medicinal",
desc:"Holy medicinal plant in India.",
image:"https://images.unsplash.com/photo-1615484477201-9c7e1d69a1a2"
},

{
name:"Lavender",
price:299,
category:"Outdoor",
desc:"Fragrant flowering plant.",
image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
},

{
name:"Rose",
price:199,
category:"Outdoor",
desc:"Classic beautiful flowering plant.",
image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93"
},

{
name:"Jasmine",
price:249,
category:"Outdoor",
desc:"Sweet smelling flower plant.",
image:"https://images.unsplash.com/photo-1617196037304-26b5e98c0245"
},

{
name:"Mint",
price:99,
category:"Medicinal",
desc:"Herb used in cooking.",
image:"https://images.unsplash.com/photo-1604908176997-4312d4e46f8f"
},

{
name:"Basil",
price:119,
category:"Medicinal",
desc:"Healthy herbal plant.",
image:"https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2"
},

{
name:"Cactus",
price:179,
category:"Indoor",
desc:"Low water desert plant.",
image:"https://images.unsplash.com/photo-1509423350716-97f2360afc0c"
},

{
name:"Succulent",
price:199,
category:"Indoor",
desc:"Small decorative succulent plant.",
image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
},

{
name:"Bamboo Plant",
price:299,
category:"Indoor",
desc:"Symbol of good luck.",
image:"https://images.unsplash.com/photo-1506744038136-46273834b3fb"
},

{
name:"Hibiscus",
price:229,
category:"Outdoor",
desc:"Beautiful tropical flower plant.",
image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
},

{
name:"Neem Plant",
price:199,
category:"Medicinal",
desc:"Natural medicinal tree.",
image:"https://images.unsplash.com/photo-1601758064221-3a7029d9bfb2"
},

{
name:"Mango Plant",
price:399,
category:"Outdoor",
desc:"Fruit producing tree.",
image:"https://images.unsplash.com/photo-1594282418426-ecb7c3dfab4e"
},

{
name:"Guava Plant",
price:349,
category:"Outdoor",
desc:"Fruit tree rich in vitamin C.",
image:"https://images.unsplash.com/photo-1587049352851-8d4e89133924"
},

{
name:"Papaya Plant",
price:249,
category:"Outdoor",
desc:"Healthy fruit tree.",
image:"https://images.unsplash.com/photo-1574226516831-e1dff420e8f8"
},

{
name:"Lemon Plant",
price:299,
category:"Outdoor",
desc:"Citrus fruit plant.",
image:"https://images.unsplash.com/photo-1582284540020-8acbe03f4924"
},

{
name:"Curry Leaves",
price:149,
category:"Medicinal",
desc:"Used in Indian cooking.",
image:"https://images.unsplash.com/photo-1604908176997-4312d4e46f8f"
},

{
name:"Dracaena",
price:299,
category:"Indoor",
desc:"Popular decorative houseplant.",
image:"https://images.unsplash.com/photo-1593691509543-c55fb32e7355"
},

{
name:"Ficus",
price:349,
category:"Indoor",
desc:"Large indoor ornamental plant.",
image:"https://images.unsplash.com/photo-1598880940080-ff9a29891b85"
},

{
name:"Geranium",
price:229,
category:"Outdoor",
desc:"Colorful flowering plant.",
image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93"
},

{
name:"Orchid",
price:499,
category:"Indoor",
desc:"Elegant exotic flower.",
image:"https://images.unsplash.com/photo-1519681393784-d120267933ba"
},

{
name:"Marigold",
price:99,
category:"Outdoor",
desc:"Traditional garden flower.",
image:"https://images.unsplash.com/photo-1470509037663-253afd7f0f51"
},

{
name:"Peepal Plant",
price:199,
category:"Medicinal",
desc:"Sacred oxygen producing tree.",
image:"https://images.unsplash.com/photo-1598887142487-3c854d51d6c7"
},

{
name:"Banyan Plant",
price:249,
category:"Outdoor",
desc:"Huge long living tree.",
image:"https://images.unsplash.com/photo-1601758064221-3a7029d9bfb2"
}

];


// ==============================
// DISPLAY PLANTS
// ==============================

const container = document.getElementById("plantContainer");

function displayPlants(list){

if(!container) return;

container.innerHTML="";

list.forEach(plant => {

container.innerHTML += `

<div class="plant-card">

<img src="${plant.image}" alt="${plant.name}">

<h3>${plant.name}</h3>

<p>₹${plant.price}</p>

<p>${plant.desc}</p>

<button onclick="viewDetails('${plant.name}')">View Details</button>
<button onclick="addToCart('${plant.name}')">Add to Cart</button>
</div>

`;

});

}

displayPlants(plants);


// ==============================
// SEARCH PLANTS
// ==============================

const search = document.getElementById("search");

if(search){

search.addEventListener("keyup",function(){

const value = search.value.toLowerCase();

const filtered = plants.filter(p =>
p.name.toLowerCase().includes(value)
);

displayPlants(filtered);

});

}


// ==============================
// FILTER PLANTS
// ==============================

function filterPlants(category){

if(category==="all"){

displayPlants(plants);

}

else{

const filtered = plants.filter(p=>p.category===category);

displayPlants(filtered);

}

}


// ==============================
// PLANT DETAILS POPUP
// ==============================

function viewDetails(name){

const plant = plants.find(p=>p.name===name);

selectedPlant = plant;

document.getElementById("modalImage").src = plant.image;

document.getElementById("modalName").innerText = plant.name;

document.getElementById("modalDesc").innerText = plant.desc;

document.getElementById("modalPrice").innerText = "Price: ₹"+plant.price;

document.getElementById("plantModal").style.display="flex";

}


function closeModal(){

document.getElementById("plantModal").style.display="none";

}


// ==============================
// PLANT A TREE
// ==============================

function plantTree(type){

const name = prompt("Enter your name");

if(!name) return;

const garden = document.getElementById("garden");

const tree = document.createElement("div");

tree.className="tree";

/* random position */

const x = Math.random()*85;

const y = Math.random()*75;

tree.style.left = x + "%";
tree.style.top = y + "%";

tree.innerHTML = `

<img src="https://cdn-icons-png.flaticon.com/512/628/628324.png">

<div class="tag">${name}'s ${type}</div>

`;

garden.appendChild(tree);

alert("🌱 Thank you "+name+"! Your "+type+" tree has been planted.");

}

// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been sent 🌿");

contactForm.reset();

});

}
// ==============================
// AMAZON STYLE CART SYSTEM
// ==============================

// get cart from browser storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ADD TO CART
function addToCart(name){

const plant = plants.find(p => p.name === name);

const existing = cart.find(item => item.name === name);

if(existing){

existing.qty += 1;

}else{

cart.push({
name: plant.name,
price: plant.price,
image: plant.image,
qty: 1
});

}

localStorage.setItem("cart", JSON.stringify(cart));

alert(name + " added to cart 🌿");

}



// DISPLAY CART ITEMS
function displayCart(){

const cartContainer = document.getElementById("cartItems");

if(!cartContainer) return;

cartContainer.innerHTML="";

let total = 0;

cart.forEach((item,index)=>{

const itemTotal = item.price * item.qty;

total += itemTotal;

cartContainer.innerHTML += `

<div class="cart-item">

<img src="${item.image}">

<div class="cart-details">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<div class="qty">

<button onclick="decreaseQty(${index})">−</button>

<span>${item.qty}</span>

<button onclick="increaseQty(${index})">+</button>

</div>

<p>Total: ₹${itemTotal}</p>

<button onclick="removeItem(${index})" class="remove">Remove</button>

</div>

</div>

`;

});

document.getElementById("cartTotal").innerText = "₹"+total;

localStorage.setItem("cart", JSON.stringify(cart));

}

displayCart();



// INCREASE QUANTITY
function increaseQty(index){

cart[index].qty++;

displayCart();

}



// DECREASE QUANTITY
function decreaseQty(index){

if(cart[index].qty > 1){

cart[index].qty--;

}

displayCart();

}



// REMOVE ITEM
function removeItem(index){

cart.splice(index,1);

displayCart();

}



// PLACE ORDER
function placeOrder(){

if(cart.length === 0){

alert("Your cart is empty!");

return;

}

alert("🎉 Order placed successfully!\nYour plants will be delivered soon.");

cart=[];

localStorage.removeItem("cart");

displayCart();

}
window.addEventListener("load",function(){

setTimeout(function(){

document.getElementById("splash").style.display="none";

},1500);

});