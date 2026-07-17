import cart from "./cart";
let quantity=
setQuantity();

function getQuantity(){
  if(cart){

cart.forEach(element => {
  quantity+=element.quantity;
});

  }
 else{
  return 0;
 }
}

export default  quantity;
