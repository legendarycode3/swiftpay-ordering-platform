//1.2 for checkout page
import {cart, removeFromCart} from '../data/cart.js';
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
                    Quantity: <span class="quantity-label"> ${cartItem.quantity} </span>
                    </span>
                    <span class="update-quantity-link link-primary">
                    Update
                    </span>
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
    


   

    
    