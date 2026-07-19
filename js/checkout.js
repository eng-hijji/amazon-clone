import cart from "./cart.js";
import productsList from "./productList.js";

let cartCont = document.querySelector(".cartCont");
let checkoutCont = document.querySelector(".checkout");
let quantityCounter = document.querySelector(".cartCounter");
let totalPrice = 0;

function handleCheck() {
  let sum = "";
  cart.forEach((key) => {
    let item = productsList[key.id];
    totalPrice += Number(FullPrice(key.quantity * item.priceInCents));
    sum += `
      <div class="flex items-center justify-between w-full py-2 px-4">
          <div>${item.name}</div>
          <div>total price: ${FullPrice(key.quantity * item.priceInCents)}$</div>
        </div>

`;
  });
  sum += `
  <div class="flex items-center justify-between w-full py-2 px-4">
          <div>total</div>
          <div>${totalPrice.toFixed(2)}$</div>
        </div>


`;
  checkoutCont.innerHTML = sum;
}

function handleCart() {
  let sum = "";
  cart.forEach((element) => {
    let item = productsList[element.id];
    sum += `<div class="flex items-center gap-4 justify-between py-2 overflow-x-auto ">
            <div class="img max-w-15 sm:w-full   ">
              <img src="${item.path}" alt="" class="aspects-square min-w-[60px]">
            </div>
            <div class="flex flex-col items-center gap-2">
              <div class="name">${item.name}</div>
              <div>${FullPrice(item.priceInCents)}$</div>
            </div>
            <div class="grid items-center  gap-2 quantity ">
              <div >quantity</div>
              <div class="text-center">${element.quantity}</div>
            </div>
            <div class="total">total: ${FullPrice(element.quantity * item.priceInCents)}$</div>

          </div>`;
  });

  cartCont.innerHTML = sum;
}

function FullPrice(price) {
  return (price / 100).toFixed(2);
}

handleCart();
handleCheck();
quantityCounter.textContent = JSON.parse(localStorage.getItem("quantity")) || 0;
