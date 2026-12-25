// delivery.js - Calculates delivery fees based on order total, distance, and membership.
// Rules: Base fee 4 GEL + 1 GEL per km. Members get 50% off.
// Orders of 50 GEL or more get free delivery.
// Orders below 30 GEL over 5 km get a 3 GEL surcharge.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = true;

// calculation
let deliveryFee = 4 + distanceKm * 1;

// decision
if (orderTotal >= 50) {
  deliveryFee = 0;
} else {
  if (orderTotal < 30 && distanceKm > 5) {
    deliveryFee = deliveryFee + 3;
  }

  if (isMember) {
    deliveryFee = deliveryFee * 0.5;
  }
}

// result
console.log(`Order: ${orderTotal} GEL`);
console.log(`Distance: ${distanceKm} km`);
console.log(`Member: ${isMember}`);
console.log(`Delivery fee: ${deliveryFee} GEL`);