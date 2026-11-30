// Flourish Gadgets and Accessories product catalogue.
// Edit this list whenever your stock or prices change.
const products = [
 {id:1,name:"Samsung Galaxy A17 (4GB/128GB)",category:"Samsung",price:285000,desc:"Samsung Galaxy A17 • 4GB RAM • 128GB storage",emoji:"📱"},
 {id:2,name:"Samsung Galaxy A17 (6GB/128GB)",category:"Samsung",price:300000,desc:"Samsung Galaxy A17 • 6GB RAM • 128GB storage",emoji:"📱"},
 {id:3,name:"Samsung Galaxy A17 (8GB/256GB)",category:"Samsung",price:425000,desc:"Samsung Galaxy A17 • 8GB RAM • 256GB storage",emoji:"📱"},
 {id:4,name:"Samsung Galaxy A17 5G (4GB/128GB)",category:"Samsung",price:312000,desc:"Samsung Galaxy A17 5G • 4GB RAM • 128GB storage",emoji:"📱"},
 {id:5,name:"Samsung Galaxy A18 (4GB/128GB)",category:"Samsung",price:310000,desc:"Samsung Galaxy A18 • 4GB RAM • 128GB storage",emoji:"📱"},
 {id:6,name:"Samsung Galaxy A18 (6GB/128GB)",category:"Samsung",price:355000,desc:"Samsung Galaxy A18 • 6GB RAM • 128GB storage",emoji:"📱"},
 {id:7,name:"Samsung Galaxy A18 (8GB/256GB)",category:"Samsung",price:485000,desc:"Samsung Galaxy A18 • 8GB RAM • 256GB storage",emoji:"📱"}
];
const cart = {};
let category = "All";
const naira = n => "₦" + Number(n).toLocaleString("en-NG");
const categories = ["All",...new Set(products.map(p=>p.category))];
const filters = document.getElementById("filters");
categories.forEach(c=>{const b=document.createElement("button");b.className="filter"+(c==="All"?" active":"");b.textContent=c;b.onclick=()=>{category=c;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()};filters.append(b)});
function renderProducts(){
 const q=document.getElementById("search").value.toLowerCase();
 const list=products.filter(p=>(category==="All"||p.category===category)&&(p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
 document.getElementById("products").innerHTML=list.map(p=>`<article class="product"><div class="product-art">${p.emoji}</div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${naira(p.price)}</div><button class="add" onclick="addToCart(${p.id})">Add to cart</button></div></article>`).join("")||'<p class="muted">No products found.</p>';
}
function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart();toast("Added to your cart")}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];renderCart()}
function renderCart(){
 const ids=Object.keys(cart);const count=ids.reduce((s,id)=>s+cart[id],0);
 document.getElementById("cartCount").textContent=count;
 const total=ids.reduce((s,id)=>{const p=products.find(x=>x.id==id);return s+p.price*cart[id]},0);
 document.getElementById("subtotal").textContent=naira(total);
 document.getElementById("cartItems").innerHTML=ids.length?ids.map(id=>{const p=products.find(x=>x.id==id);return `<div class="cart-row"><div><strong>${p.name}</strong><small>${naira(p.price)}</small></div><div class="qty"><button type="button" onclick="changeQty(${id},-1)">−</button><b>${cart[id]}</b><button type="button" onclick="changeQty(${id},1)">+</button></div></div>`}).join(""):'<p class="muted">Your cart is empty. Add a product to get started.</p>';
}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
document.getElementById("search").addEventListener("input",renderProducts);
document.getElementById("cartJump").onclick=()=>document.getElementById("cart").scrollIntoView();
document.getElementById("checkout").addEventListener("submit",e=>{
 e.preventDefault();const ids=Object.keys(cart);if(!ids.length){toast("Please add a product first");return}
 const f=new FormData(e.target);const name=f.get("customer"),phone=f.get("phone"),address=f.get("address");
 const lines=ids.map(id=>{const p=products.find(x=>x.id==id);return `• ${p.name} x ${cart[id]} — ${naira(p.price)}`});
 const total=ids.reduce((s,id)=>s+products.find(p=>p.id==id).price*cart[id],0);
 const msg=`Hello Flourish Gadgets and Accessories! I would like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${naira(total)}\n\nCustomer: ${name}\nPhone: ${phone}\nDelivery address: ${address}\n\nPlease confirm availability and delivery details.`;
 window.open("https://wa.me/2348144661791?text="+encodeURIComponent(msg),"_blank","noopener");
});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
