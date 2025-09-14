//Part 1: Setup
//1.1 Create a string variable 

let basketString="Apple, Banana, Grape, Mango, Orange";
console.log(basketString);

//1.2 Convert this string into an array of fruits, making sure each fruit has no spaces around it. Print the cleaned fruit array.

let firstFruitArray = basketString.split(",");

let cleanFruits = [];
for(let i=0; i<firstFruitArray.length; i++){
    cleanFruits.push(firstFruitArray[i].trim());
};

console.log(cleanFruits);


//Part 2: String Operations (Using the original basketString, do the following:)
//2.1 Print the length of the string.

console.log("this is length of strings - ", basketString.length);

//2.2 Convert it to uppercase and print.
console.log("uppercased string -", basketString.toUpperCase());

//2.3 Convert it to lowercase and print.

console.log("lowercased string -", basketString.toLowerCase());

//2.4 Replace "Banana" with "Strawberry" and print.

let replacedString = basketString.replace("Banana", "Strawberry");
console.log("Replaced string - ", replacedString);

//2.5 Check if the string starts with "Apple" and ends with "Orange". Print the results.

let startApple = basketString.startsWith("Apple") ? "Start with Apple" : "Does not start with Apple";

console.log(startApple);

let endOrange = basketString.endsWith("Orange") ? "End with Orange" : "Does not end with orange";

console.log(endOrange);

//2.6 Join the fruit array into a new string separated by " | " (using a loop, not join()) and print it.

let newString = "";
let separator = " ";
for(let i=0; i<cleanFruits.length; i++){
    newString += separator + cleanFruits[i];
    separator = " | ";
};
console.log(newString);


//Part 3: Array Basket Operations (Using your fruit array, perform these operations:)
// Add "Pineapple" to the end of the basket (push).

cleanFruits.push("Pineapple");

// Remove the last fruit from the basket (pop).

cleanFruits.pop();

// Add "Watermelon" to the start of the basket (unshift).

cleanFruits.unshift("Watermelon");

// Remove the first fruit from the basket (shift).

cleanFruits.shift();

// Print the final state of the basket after all operations.

console.log(cleanFruits);


// Part 4: Searching & Checking
//4.1 Use includes() to check if "Grape" is in the basket.

let element="Grape";
let containsElement = basketString.includes(element) ? "Grape is available": "Grape is not available";
console.log(containsElement);

//4.2 Use indexOf() to find the position of "Mango" and print it. -> in cleanFruits

let mangosPosition = cleanFruits.indexOf("Mango");

console.log("The position of Mango is -", mangosPosition);

//4.3  Use a ternary operator to check if the basket has more than 5 fruits.

let numberOfElements = cleanFruits.length >= 5 ? "The basket is full" : "The basket has space";
console.log(numberOfElements);


// Part 5: Bonus Challenge

// 5.1 Ask the user for a fruit name using prompt(); - If the fruit exists in the basket → remove it. ; -  If it doesn’t exist → add it to the end. ; Print the updated basket.

let userFruit = prompt("Pleas enter the name of a fruit:");

// ->  if... else - solution

// if(cleanFruits.includes(userFruit)){
//     let index = cleanFruits.indexOf(userFruit);
//     cleanFruits.splice(index, 1);
//     console.log(userFruit + " was removed from the basket.");
// } else {
//     cleanFruits.push(userFruit);
//     console.log(userFruit + " was added to the basket.");
// };
// console.log(cleanFruits);


// -> ternary operator

let existsFruite = cleanFruits.includes(userFruit) ? 
(cleanFruits.splice(cleanFruits.indexOf(userFruit), 1), console.log(userFruit + " was removed from the basket.")) :
 (cleanFruits.push(userFruit), console.log(userFruit + " was added to the basket."));

console.log(cleanFruits);


// 5.2 Reverse the basket and print it.

cleanFruits.reverse();

console.log("Reverse - ", cleanFruits);

// 5.3 Print the basket repeated 2 times as a string (using a loop).

let repeatedFruits = "";
let separatorComma = "";

for (let repeat = 0; repeat < 2; repeat++) {
for (let i = 0; i < cleanFruits.length; i++) {
     repeatedFruits += separatorComma + cleanFruits[i];
     separatorComma = " , ";
}
};
console.log(repeatedFruits);