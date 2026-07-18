import productsList from './productList.js';
import cart  from './cart.js';
 let productContainer=document.querySelector('.products');
let quantityCounter=document.querySelector('.cartCounter');



          function productsDisplay() {

            let sum='';
           Object.keys(productsList).forEach(id=>{
            let item=productsList[id];
              sum+=`
              <div class="card grid gap-2 p-4  hover:shadow-2xl hover:border-0.5 rounded-xl transition-shadow duration-300 ease" data-id='${id}'>
            <div class="overflow-hidden rounded-xl p-6 bg-accent-yellow group "><img src="${item.path}" alt="" class="object-cover w-full aspect-square group-hover:scale-115 transition-transform duration-600 ease "></div>
            <div class="text-xl px-2">${item.name}</div>
            <div class="text-lg px-2" >${FullPrice(item.priceInCents)}$</div>
             <div class="text-lg px-2 flex items-center gap-1" >
             <div class="bg-gray-300 px-0.5 flex items-center justify-center text-white hover:bg-gray-300 cursor-pointer plus">+</div>
             <input class="border-2 text-[#111b1d] border-gray-400 max-w-7 text-center quantity" value='1' name='quantity'>
                <div class="bg-gray-500 px-1 flex items-center justify-center text-white hover:bg-gray-300 cursor-pointer minus">-</div>
             </div>
            
            <button class="bg-[#111b1d] px-6 py-3 text-white text-2xl rounded-lg   hover:bg-[#313232] cursor-pointer duration-300 ease-out text-center active:scale-90 transition-[transform,background-color] purchase">purchase it</button>
            

          </div>
          `
            })
            productContainer.innerHTML=sum;

            
          }
        
          productsDisplay();













  document.addEventListener('click',(e)=>{
    if(e.target.classList.contains('minus')){
      let quantity=e.target.previousElementSibling;
      if(quantity.value<=1){
        return
      }
      else{
        quantity.value=quantity.value-1;
      }
    }
    if(e.target.classList.contains('plus')){
   
          let quantity=e.target.nextElementSibling;
      if(quantity.value>100){
        return
      }
      else{
        quantity.value=Number(quantity.value)+1;
      }
    }
    if(e.target.classList.contains('purchase')){
      let card=e.target.closest('.card');
      let inp=card.querySelector('.quantity');
      let id=card.dataset.id;
      let quantity=parseInt(inp.value);
      if(checkId(id)!==null){
      let cart2=checkId(id);
      cart2.quantity+=quantity;
      inp.value=1;
      }


   else{
       let purchasedItem={
        id:id,
        quantity:quantity
      }
      inp.value=1;
      cart.push(purchasedItem);
   }

      localStorage.setItem('cart',JSON.stringify(cart))

      localStorage.setItem('quantity',JSON.stringify(getQuntity()));
      quantityCounter.textContent=JSON.parse(localStorage.getItem('quantity'));
      console.log(cart)

      handlePurchase(e.target);


    }
  })
  function handlePurchase(btn){
    btn.innerHTML=`
    <span class='flex items-center gap-2 text-center'>added to cart <i class="fa-solid fa-check text-green-500"></i> </span>
    `
    setTimeout(()=>{
      btn.innerHTML='purchase now'
    },2000)
  }
  function checkId(id) {

    let wantedId=null;
    let counter=0;
    let i =0
    for( i =0;i<cart.length;i++){
      if(id==cart[i]['id']){
        wantedId=cart[i];

        break;
      }
      

    }
   return wantedId;
    
  }


  export function FullPrice(price){
            return (price/100).toFixed(2);

          }




          function getQuntity(){
            let q=0
            cart.forEach(item=>{
              q+=item.quantity;

            })
            return q;
          }
    quantityCounter.textContent=JSON.parse(localStorage.getItem('quantity'))||0;

// quantity works with . notation but not with []