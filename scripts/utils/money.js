
// 1. for utils Page. THIS FOLDER CONTAINS "UTILITIES" FOR ALL REQUIRED PAGES 



// 1.1 Money Utility (utils) that will be shared for amazon.js file , checkout.js file
export function formatCurrency(priceCents){
   return (Math.round(priceCents) / 100).toFixed(2);
}

export default formatCurrency;