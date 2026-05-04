let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

console.log("Number of drinks:", drinks.length);
console.log("Number of pastries:", pastries.length);

console.log(drinks[0], pastries[2]);
console.log(drinks[1], pastries[0]);
console.log(drinks[2], pastries[1]);

let drinkChoice = 1;
let pastryChoice = 2;

console.log(drinks[drinkChoice]);
console.log(pastries[pastryChoice]);

for (let i = 0; i < drinks.length; i++) {
  console.log(drinks[i]);
}

drinks.push("Flat White");

console.log("Updated number of drinks:", drinks.length);

// use variables again
console.log(drinks[drinkChoice]);
console.log(pastries[pastryChoice]);