//1.2 for checkout page
import {cart, removeFromCart, calculateCartQuantity, addToCart, saveToStorage} from '../data/cart.js';
import {products} from '../data/products.js';

// 1.2 formatCurrency for utils file , imported
import {formatCurrency} from './utils/money.js';

/** MAIN IDEA OF JAVASCRIPT (NUMBERING THEM ALL FROM 1  TO  3) FOR  CHECKOUT PAGE
 *  1.    SAVE THE DATA.
 *  2.    GENERATE THE HTML USING JAVASCRIPT (AFTER “SAVING” ,WE USE THE DATA TO GENERATE OUR HTML) , INSTEAD OF WRITING THE HTML.
 * 3. `   MAKE IT INTERACTIVE  (WE MAKE THE WEBSITE INTERACTIVE).
*/



//2.4 combinnning all html
let cartSummaryHTML = '';



//2. For Checkout Page.  GENERATE THE HTML USING JAVASCRIPT (after “saving” , we use the data to generate our html) , instead of writing the html.
cart.forEach((cartItem) => {
        //2.1 This below will be used tosearch for the full product.
        const productId = cartItem.productId;
        
        //2.2 creating a variable to save the result. This for checkout page 
        let matchingProduct;

        //2.3 Checking if the "product.id" for product.js is equal-to "productId" for checkout.js page
        products.forEach((product) => {
            if (product.id === productId){
                matchingProduct = product;
            }
        });

        // console.log(matchingProduct);

        // shared on utils js file instead of using this  for formating curreny 
        // $${(matchingProduct.priceCents / 100).toFixed(2)}

        cartSummaryHTML += `
        <div class="cart-item-container 
            js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
                Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
                <img class="product-image"
                src="${matchingProduct.image}">

                <div class="cart-item-details">
                <div class="product-name">
                    ${matchingProduct.name}
                </div>
                <div class="product-price">
 
                    $${formatCurrency(matchingProduct.priceCents)}
                    
                </div>
                <div class="product-quantity">
        
                    <span>
                    Quantity: <span class="quantity-label1 current-quantity"> ${cartItem.quantity} </span>
                    </span>
                    <span class="update-quantity-link link-primary quantity-label2 js-update-link" data-product-id="${matchingProduct.id}">
                        Update 
                    </span>

                    <div class="update-controls">
                        <input type="number" class="quantity-input input-quantity-link js-quantity-input" min="1" value="1">
                        <span class="save-quantity-link link-primary js-save-link"> Save  </span>
                    </div>
                    
                    <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
                        Delete
                    </span>
                </div>
                </div>

                <div class="delivery-options">
                <div class="delivery-options-title">
                    Choose a delivery option:
                </div>
                <div class="delivery-option">
                    <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                    <div>
                    <div class="delivery-option-date">
                        Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                        FREE Shipping
                    </div>
                    </div>
                </div>
                <div class="delivery-option">
                    <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                    <div>
                    <div class="delivery-option-date">
                        Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                        $4.99 - Shipping
                    </div>
                    </div>
                </div>
                <div class="delivery-option">
                    <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                    <div>
                    <div class="delivery-option-date">
                        Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                        $9.99 - Shipping
                    </div>
                    </div>
                </div>
                </div>
            </div>
        </div>
        `;
    });

    //3.  for "checkout page"  MAKING IT INTERATIVE (WE MAKE THE WEBSITE INTERACTIVE):-  PUT IT ON THE WEB PAGE (TAKE THE HTML , PUT IT ON THE WEB PAGE) , and we will do that using the “DOM”
    document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

    updateCartQuantity();
    //calculateCartQuantity();

    //console.log(cartSummaryHTML);



    //3.1 for checkout page
    document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
        // forEach of the link we gonna add an EvenetListener
        link.addEventListener('click', () => {
            // console.log('deletes');

            /* 3.2 Algorithm Steps For The 'DELETE' Buttons (steps)
                1. Remove the product from the cart .
                2. Update the HTML
            */

           //geting it the data attribute, to access it.
           const productId = link.dataset.productId;

           //console.log(productId);

           removeFromCart(productId);
           
           updateCartQuantity();
           //calculateCartQuantity();

            /* 3.3 How to delete the element from the page (STEPS) 
            1.) Use the DOM to get the element to remove
            2.) Use .remove() method
            */
            // 3.3.1  for checkout page 
            const container = document.querySelector(
                `.js-cart-item-container-${productId}`
            );
             console.log(container);
            // to remove it from the page
            container.remove();

        });
    });

        // ADDING LOCAL STORAGE TO OUR CART (checkout.js) INSTEAD OF VARIABLE SAVING (which will not be saved even after refreshed the deleted cart)
    

function updateCartQuantity() {
    let cartQuantity = 0;
    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });
    //  4.1 
    document.querySelector('.js-header-quantity').innerHTML = `Checkout (${cartQuantity} items)`;
    console.log(cartQuantity);
}

    

document.querySelectorAll('.js-update-link')
.forEach((link) => {

    link.addEventListener('click', (event) => {
        const productId = link.dataset.productId;

        // removeFromCart(productId);

        // console.log(productId);

        const cartItem = event.target.closest('.cart-item-container');

        const quantityLabe1 = cartItem.querySelector('.quantity-label1');
        const quantityLabe2 = cartItem.querySelector('.quantity-label2');

        const updateControl = cartItem.querySelector('.update-controls');
        
        const currentQuantity = cartItem.querySelector('.current-quantity');
        const quantityInput = cartItem.querySelector('.quantity-input');


       
        // Hide the display and show the edit fields
        quantityLabe1.style.display = 'none';
        quantityLabe2.style.display = 'none';

        updateControl.style.display = 'block';
        

        // Set the input field's value to the current quantity
        quantityInput.value = currentQuantity.textContent;
    




        // Get all 'save' buttons
    const saveButtons = document.querySelectorAll('.js-save-link');

    saveButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            
            const cartItem = event.target.closest('.cart-item-container');

            const quantityLabe1 = cartItem.querySelector('.quantity-label1');
            const quantityLabe2 = cartItem.querySelector('.quantity-label2');

            const updateControl = cartItem.querySelector('.update-controls');
            
            const currentQuantity = cartItem.querySelector('.current-quantity');
            const quantityInput = cartItem.querySelector('.quantity-input');

            
            
            const newQuantity = parseInt(quantityInput.value);
            

            // Basic validation: Ensure quantity is a positive number
            if (isNaN(newQuantity) || newQuantity < 1) {
                alert('Please enter a valid quantity (a positive number).');
                return;
            }

             
            
             
            // Hide edit fields and show display fields
            updateControl.style.display = 'none';

            quantityLabe1.style.display = 'block';
            quantityLabe2.style.display = 'block';

            addToCart(productId);
            updateCartQuantity();

        
            newQuantity =  document.querySelector('.current-quantity').innerHTML = `${cartQuantity}`;

       

            // In a real application, you would send this new quantity to your backend
            // For example, using fetch() or XMLHttpRequest
            console.log(`Updated quantity for product to: ${newQuantity}`);
        });

         saveToStorage();   
    });
        


    });
});
