  // 5.1
// export const cart = [];



// 1.1  For checkout page
/** SAVING THE DATA's INSIDE OUR JAVASCRIPT  (for checkout.html &  checkout.js)  . it is what we call...  Below is "an array of objects  above*/
export const cart = [{
  productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity: 2,
}, {
  productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  quantity: 1
}];
 



// 3.1 CREATED THE cart.js , SO THAT WHEN "ADD TO CART" IS CLICKED FROM amazon.html PAGE, IT WILL ADD IT      

// const cart =  [
// ];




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
          quantity:  1
        });
      }
    console.log(cart);
}

