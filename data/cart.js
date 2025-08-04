// 5.1
export const cart = [];

// 3.1 CREATED THE cart.js , SO THAT WHEN "ADD TO CART" IS CLICKED FROM amazon.html PAGE, IT WILL ADD IT  
    

// const cart =  [
// ];




// 6.1 THE "FUNCTION" CREATED TO JUST CALL IT WHEN NEEDED
export function addToCart(productId) {
    let matchingItem;
       // 3.2.1.
      cart.forEach((item) => {
        if(productId  === item.productId){
           matchingItem = item;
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

