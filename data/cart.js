  // 5.1
// export const cart = [];



// 1.1  For checkout page
/** SAVING THE DATA's INSIDE OUR JAVASCRIPT  (for checkout.html &  checkout.js)  . it is what we call...  Below is "an array of objects  above*/
// export let cart = [{
//   productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//   quantity: 2,
// }, {
//   productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
//   quantity: 1
// }];
 

// 
/** SAVING THE DATA's INSIDE OUR JAVASCRIPT  (for checkout.html)  . it is what we call...  Below is "an array of objects */

// 7.3  Getting the cart from "Local Storage" instead of just using a "variable saving" which is (json) 
export let cart = JSON.parse(localStorage.getItem('cart'));
// for now we are using a default value for the "cart" localstoring
if(!cart) {
  cart = [{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
    productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity: 1,
    deliveryOptionId: '2'
  }];
}


// 3.1 CREATED THE cart.js , SO THAT WHEN "ADD TO CART" IS CLICKED FROM amazon.html PAGE, IT WILL ADD IT      

// const cart =  [
// ];


// 7. Saving the checkout.js file(added to the carts) locally instead of just using ordinary json variable asigning.  We will use this function , so that when ever we "update the cart" we will save it to the Local Storage.
export function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}







// 6.1 THE "FUNCTION" CREATED TO JUST CALL IT WHEN NEEDED
export function addToCart(productId) {
    let matchingItem;
       // 3.2.1.
      cart.forEach((cartItem) => {
        if(productId  === cartItem.productId){
           matchingItem = cartItem;
        }
      });

      // 3.2.2.
      if(matchingItem) {
        matchingItem.quantity += 1;
      } else 
      {
        // 3.2.3.
        cart.push (
        {
          // productName: productName
          productId: productId,
          quantity:  1,
          deliveryOptionId: '1'
        });
      }
     
      console.log(cart);
      // 7.1
      saveToStorage();      
}



export function calculateCartQuantity() {
    let cartQuantity = 0;
    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });
    //  4.1 
    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
    console.log(cartQuantity);
}



// 3.2 for checkout page (A function for removing the product in the cart)
/** 3.2.1 Algorithm steps
 * 1. Create a new array
 * 2. Loop through the cart
 * 3. Add each product to the new array except for this "productId".
 * 
 */

export function removeFromCart(productId) {
  // 3.2.1
  const newCart = [];

  // 3.2.2
  cart.forEach((cartItem) => {
  
    //3.2.3
    if(cartItem.productId !== productId) {
      // The result of this , is goona contain all the "cartItem" that dont match the productID. 
      // It will show us the remaining product
      newCart.push(cartItem);
    }
  });

  // taking our newCart and replace it with the cart up 
  cart = newCart;

  //7.2
  saveToStorage();
} 




export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem;
      // 3.2.1.
  cart.forEach((cartItem) => {
      if(productId  === cartItem.productId){
          matchingItem = cartItem;
      }
  });

  //3.1.2 
  matchingItem.deliveryOptionId = deliveryOptionId;

  //3.1.3 
  saveToStorage();
}