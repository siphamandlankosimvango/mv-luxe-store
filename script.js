let cart=[];
function addToCart(name,price){let x=cart.find(i=>i.name===name);if(x)x.qty++;else cart.push({name,price,qty:1});render();openCart()}
function removeItem(i){cart.splice(i,1);render()}
function render(){document.getElementById('cart-count').textContent=cart.reduce((s,i)=>s+i.qty,0);let total=cart.reduce((s,i)=>s+i.price*i.qty,0);document.getElementById('total').textContent='R'+total;document.getElementById('items').innerHTML=cart.length?cart.map((i,n)=>`<div class="item"><span>${i.name} × ${i.qty}</span><span>R${i.price*i.qty} <button onclick="removeItem(${n})" style="background:none;border:0;color:#999">Remove</button></span></div>`).join(''):'<p style="color:#999">Your cart is empty.</p>'}
function openCart(){document.getElementById('modal').style.display='flex';render()}
function closeCart(){document.getElementById('modal').style.display='none'}
function checkout(){if(!cart.length){alert('Your cart is empty.');return}let total=cart.reduce((s,i)=>s+i.price*i.qty,0);let lines=cart.map(i=>`${i.name} x ${i.qty}`).join('\n');let msg=`Hello MV Luxe! I would like to place an order.\n\n${lines}\n\nTotal: R${total}\n\nPlease send me payment and delivery details.`;window.open('https://wa.me/27825481957?text='+encodeURIComponent(msg),'_blank')}
render();