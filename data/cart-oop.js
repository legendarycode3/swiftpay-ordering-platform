const cart = {
    cartItems: undefined,

    loadFromStorage: function () {
        this.cartItems = JSON.parse(localStorage.getItem('cart-oop'));
        // for now we are using a default value for the "cart" localstoring
        if(!this.cartItems) {
            this.cartItems = [{
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 2,
                deliveryOptionId: '1'
                }, {
                productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
                quantity: 1,
                deliveryOptionId: '2'
            }];
        }
    },


    saveToStorage() {
        localStorage.setItem('cart-oop', JSON.stringify(this.cartItems));
    },

    
    addToCart(productId) {
        let matchingItem;
        
        this.cartItems.forEach((cartItem) => {
            if(productId  === cartItem.productId){
            matchingItem = cartItem;
            }
        });

        if(matchingItem) {
            matchingItem.quantity += 1;
        } else 
        {
            this.cartItems.push (
            {
                productId: productId,
                quantity:  1,
                deliveryOptionId: '1'
            });
        }
    
        this.saveToStorage();      
    },


    calculateCartQuantity() {
        let cartQuantity = 0;
        this.cartItems.forEach((cartItem) => {
         cartQuantity += cartItem.quantity;
        });
        
        document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
    },


    removeFromCart(productId) {

        const newCart = [];

        this.cartItems.forEach((cartItem) => {
  
            if(cartItem.productId !== productId) {

                newCart.push(cartItem);
            }
        });
 
          this.cartItems = newCart;

        this.saveToStorage();
    },


    updateDeliveryOption(productId, deliveryOptionId) {
        let matchingItem;
      
        this.cartItems.forEach((cartItem) => {
            if(productId  === cartItem.productId){
                matchingItem = cartItem;
            }
        });
        matchingItem.deliveryOptionId = deliveryOptionId;

        this.saveToStorage();
    }




};









// 1.1  For checkout page
/** SAVING THE DATA's INSIDE OUR JAVASCRIPT  (for checkout.html &  checkout.js)  . it is what we call...  Below is "an array of objects  above*/

 


// 
/** SAVING THE DATA's INSIDE OUR JAVASCRIPT  (for checkout.html)  . it is what we call...  Below is "an array of objects */

// 7.3  Getting the cart from "Local Storage" instead of just using a "variable saving" which is (json) 


cart.loadFromStorage();

// 3.1 CREATED THE cart.js , SO THAT WHEN "ADD TO CART" IS CLICKED FROM amazon.html PAGE, IT WILL ADD IT      



// 7. Saving the checkout.js file(added to the carts) locally instead of just using ordinary json variable asigning.  We will use this function , so that when ever we "update the cart" we will save it to the Local Storage.

console.log(cart);








// 3.2 for checkout page (A function for removing the product in the cart)
/** 3.2.1 Algorithm steps
 * 1. Create a new array
 * 2. Loop through the cart
 * 3. Add each product to the new array except for this "productId".
 * 
 */





