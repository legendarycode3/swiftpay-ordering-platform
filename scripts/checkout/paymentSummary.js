import {cart} from '../../data/cart.js';
import {getProduct} from '../../data/products.js';
import {getDeliveryOption} from '../../data/deliveryOptions.js';
import {formatCurrency} from '../utils/money.js';

export function paymentOrderSummary() {
   let productPriceCents = 0;

   let  shippingPriceCents = 0;

      // (FOR TOTAL-BEFORE-TAX) ON ORDER SUMMARY
   // let totalBeforeTax;

    // (FOR TAX-CENT) ON ORDER SUMMARY
    //let taxCents;

    // (FOR Total Order ) ON ORDER SUMMARY
   //let orderTotal;

   cart.forEach((cartItem) => {
      const product = getProduct(cartItem.productId);
      productPriceCents += product.priceCents * cartItem.quantity; 

      const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);

      shippingPriceCents += deliveryOption.priceCents;

         // (FOR TOTAL-BEFORE-TAX) ON ORDER SUMMARY
      //totalBeforeTax = productPriceCents + shippingPriceCents;

         // (FOR TAX-CENTS) ON ORDER SUMMARY
      //taxCents = totalBeforeTax * 0.1;

         // (FOR ORDER-TOTAL) ON ORDER SUMMARY
      //orderTotal = totalBeforeTax + taxCents;
   });

   //(FOR ALL-ITEMs-SELECTED) ON ORDER SUMMARY
  

   //(FOR SHIPPING) ON ORDER SUMMARY
   // console.log(shippingPriceCents);

      // (FOR TOTAL-BEFORE-TAX) ON ORDER SUMMARY
   // let totalBeforeTax = productPriceCents + shippingPriceCents;
   const totalBeforeTaxCents = productPriceCents + shippingPriceCents;


      // (FOR TAX-CENT) ON ORDER SUMMARY 10/100 * totalBeforeTax
   //const taxCents = totalBeforeTax * 0.1;
   const taxCents = totalBeforeTaxCents * 0.1;


      // (FOR ORDER-TOTAL) ON ORDER SUMMARY
   // const orderTotal =  totalBeforeTaxCents + taxCents;
   const orderTotal = totalBeforeTaxCents + taxCents;












    //B. GENEATE THE HTML (in MVC , THIS IS CALLED THE "View") FOR "PAYMENT-SUMMARY"
   const paymentSummaryHTML = `
      <div class="payment-summary-title">
            Order Summary
      </div>

      <div class="payment-summary-row">
         <div class="js-quantity"> Items (3):</div>
         <div class="payment-summary-money">
            $${formatCurrency(productPriceCents)}
         </div>
      </div>

      <div class="payment-summary-row">
         <div>Shipping &amp; handling:</div>
         <div class="payment-summary-money">
            $${formatCurrency(shippingPriceCents)}
         </div>
      </div>

      <div class="payment-summary-row subtotal-row">
         <div>Total before tax:</div>
         <div class="payment-summary-money">
            $${formatCurrency(totalBeforeTaxCents)}
         </div>
      </div>

      <div class="payment-summary-row">
         <div>Estimated tax (10%):</div>
         <div class="payment-summary-money">
            $${formatCurrency(taxCents)}
         </div>
      </div>

      <div class="payment-summary-row total-row">
         <div>Order total:</div>
         <div class="payment-summary-money">
            $${formatCurrency(orderTotal)}
         </div>
      </div>

      <button class="place-order-button button-primary">
         Place your order
      </button>
   `;


   //3.
   document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;


   function  updateQuantity() {
      let cartQuantity = 0;
      cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
      });
      //  4.1 
      document.querySelector('.js-quantity').innerHTML = `items (${cartQuantity}):`;
   }


      updateQuantity();
}