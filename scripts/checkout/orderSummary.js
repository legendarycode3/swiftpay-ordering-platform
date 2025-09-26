//1.2 for checkout page
import {cart, removeFromCart, calculateCartQuantity, addToCart, saveToStorage, updateDeliveryOption} from '../../data/cart.js';

import {products, getProduct} from '../../data/products.js';

// 1.2 formatCurrency for utils file , imported
import {formatCurrency} from '../utils/money.js';

import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';

import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';


import {deliveryOptions, getDeliveryOption, calculateDeliveryDate} from '../../data/deliveryOptions.js';

import {paymentOrderSummary} from '../checkout/paymentSummary.js';



/** MAIN IDEA OF JAVASCRIPT (NUMBERING THEM ALL FROM 1  TO  3) FOR  CHECKOUT PAGE
 *  1.    SAVE THE DATA.
 *  2.    GENERATE THE HTML USING JAVASCRIPT (AFTER “SAVING” ,WE USE THE DATA TO GENERATE OUR HTML) , INSTEAD OF WRITING THE HTML.
 * 3. `   MAKE IT INTERACTIVE  (WE MAKE THE WEBSITE INTERACTIVE).
*/


   

export function renderOrderSummary() {


    //2.4 combinnning all html
    let cartSummaryHTML = '';



    //2. For Checkout Page.  GENERATE THE HTML USING JAVASCRIPT (after “saving” , we use the data to generate our html) , instead of writing the html.
    cart.forEach((cartItem) => {
            //2.1 This below will be used tosearch for the full product.
            const productId = cartItem.productId;
            
            //2.2 creating a variable to save the result. This for checkout page 
            // let matchingProduct;
            // SAVE IT AS (const) SINCE WE ARE NOT CHANGING ANY VALUE
            const matchingProduct = getProduct(productId);

            //2.3 CHECKING IF THE "product.id" FOR "product.js" IS EQUAL-TO "product.js" PAGE
                // products.forEach((product) => {
                //     if (product.id === productId){
                //         matchingProduct = product;
                //     }
                // });

            // console.log(matchingProduct);

            // shared on utils js file instead of using this  for formating curreny 
            // $${(matchingProduct.priceCents / 100).toFixed(2)}


            
            const deliveryOptionId = cartItem.deliveryOptionId;
                //2.8 Same as we did for ProductId
            // let deliveryOption;

            let deliveryOption = getDeliveryOption(deliveryOptionId);

            // deliveryOptions.forEach((option) => {
            //     if(option.id === deliveryOptionId){
            //         deliveryOption = option;
            //     }
            // })


            // const today = dayjs();
            // const deliveryDate = today.add(
            //     deliveryOption.deliveryDays, 
            //     'days'
            // );
            // const dateString = deliveryDate.format(
            //     'dddd, MMMM, D'
            // );
            const dateString = calculateDeliveryDate(deliveryOption); 

            
            cartSummaryHTML += `
            <div class="cart-item-container 
                js-cart-item-container-${matchingProduct.id}">
                <div class="delivery-date">
                    Delivery date: ${dateString}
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
                
                        ${deliveyOptionsHTML(matchingProduct, cartItem)}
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

                
                renderOrderSummary();
                
                paymentOrderSummary();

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
        
            // paymentOrderSummary();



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
                if (newQuantity > 1) {
                    alert('Please enter a number 1');
                    return;
                }
    
                
                // Hide edit fields and show display fields
                updateControl.style.display = 'none';

                quantityLabe1.style.display = 'block';
                quantityLabe2.style.display = 'block';

                addToCart(productId);
                updateCartQuantity();

                
            
                //document.querySelector('.current-quantity').innerHTML = `${newQuantity}`;
                document.querySelector('.current-quantity').innerHTML = `${cartQuantity}`;
                //newQuantity =  document.querySelector('.current-quantity').innerHTML = `${cartQuantity}`;
            
                
                // In a real application, you would send this new quantity to your backend
                // For example, using fetch() or XMLHttpRequest
                console.log(`Updated quantity for product to: ${newQuantity}`);

                // paymentOrderSummary();
            });

            saveToStorage();   
        });
            
        });
    });





    // For External Link we used on the <Script> </Script>
    hello();

    // console.log(dayjs());

    /* 4. ALGORITHM (STEPS)TO GET THE DATES FOR THE "checkout.js"   FOR  checkout.js page
        1. Get todays  date.
        2. Do calculations(Add 7 days, ...)
        3. Display the date in easy-to-read format. 
    */
    // INSTEAD OF THESE  STEPS (long steps , we will rather use a shorter way wih similar to go) , WE GONNA USE AN EXTERNAL LIBRARY CALLED "DayJS"


    // 4.1  takes 2 parameters: 1st, "is the number of time that we want to add", 2nd "is the length of time that we want to add"
    const today = dayjs();

    //4.2 Do calculation 
    const deliveryDate = today.add(7, 'days');

    let realTime = deliveryDate.format('dddd, MMMM, D');
    console.log(realTime);



    function deliveyOptionsHTML(matchingProduct, cartItem) {
        let deliveryHTML = '';

        deliveryOptions.forEach((deliveryOption) => {
            // const today = dayjs();

            // const deliveryDate = today.add(
            //     deliveryOption.deliveryDays, 
            //     'days'
            // );

            // const dateString = deliveryDate.format(
            //     'dddd, MMMM, D'
            // );
            const dateString = calculateDeliveryDate(deliveryOption); 


            const priceDeliveryString =  deliveryOption.priceCents === 0 ? 'FREE' :  `$${ formatCurrency(deliveryOption.priceCents)} -`;

            const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

        deliveryHTML += ` 
                <div class="delivery-option js-delivery-option" data-product-id="${matchingProduct.id}" data-delivery-option-id="${deliveryOption.id}">
                    <input type="radio"
                    ${isChecked ? 'checked' : ''}
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                    <div>
                        <div class="delivery-option-date">
                        ${dateString}
                        </div>
                        <div class="delivery-option-price">
                            ${priceDeliveryString} Shipping
                        </div>
                    </div>
                </div>
            `;
        });

        return deliveryHTML;
    }




    document.querySelectorAll('.js-delivery-option')
        .forEach((deliveryElement) => {
            deliveryElement.addEventListener('click', () => {
            
            const productId = deliveryElement.dataset.productId;
            const deliveryOptionId  = deliveryElement.dataset.deliveryOptionId;
            
            updateDeliveryOption(productId, deliveryOptionId);


            renderOrderSummary();

            paymentOrderSummary() 
        })
    });

}


// renderOrderSummary(); 