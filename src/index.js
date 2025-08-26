import { Node } from "./Node.js";
import { LinkedList } from "./LinkedList.js";

console.log("Testing LinkedList...");

// Create list
const list = LinkedList();

console.log("Empty list:", list.toString()); // null

// list.append("dog");
// list.append("cat");
// list.append("parrot");
// list.append("hamster");
// list.append("snake");
// list.append("turtle");


// Test append and prepend
list.append("Sunny");
list.append("Rainy");
list.prepend("Cloudy");
console.log("List after append/prepend:", list.toString()); // ( Cloudy ) -> ( Sunny ) -> ( Rainy ) -> null
console.log("Size:", list.size()); // 3
console.log("Head value:", list.getHead().value); // Cloudy
console.log("Tail value:", list.tail().value); // Rainy

// Test at(index)
console.log("Node at index 1:", list.at(1).value); // Sunny
console.log("Node at index 5:", list.at(5)); // null
console.log("Node at index -1:", list.at(-1)); // null

// Test pop
console.log("Popped value:", list.pop()); // Rainy
console.log("List after pop:", list.toString()); // ( Cloudy ) -> ( Sunny ) -> null
console.log("Size after pop:", list.size()); // 2

// Test contains
console.log("Contains 'Sunny':", list.contains("Sunny")); // true
console.log("Contains 'Rainy':", list.contains("Rainy")); // false

// Test find
console.log("Find 'Sunny':", list.find("Sunny")); // 1
console.log("Find 'Rainy':", list.find("Rainy")); // null

// Test insertAt
console.log("Insert 'Windy' at index 1:", list.insertAt("Windy", 1)); // true
console.log("List after insertAt:", list.toString()); // ( Cloudy ) -> ( Windy ) -> ( Sunny ) -> null
console.log("Insert at index 5:", list.insertAt("Stormy", 5)); // false

// Test removeAt
console.log("Remove at index 1:", list.removeAt(1)); // true
console.log("List after removeAt:", list.toString()); // ( Cloudy ) -> ( Sunny ) -> null
console.log("Remove at index 5:", list.removeAt(5)); // false

// Test edge cases
const emptyList = LinkedList();
console.log("Pop empty list:", emptyList.pop()); // null
console.log("Remove at 0 on empty:", emptyList.removeAt(0)); // false
console.log("Insert at 0 on empty:", emptyList.insertAt("Foggy", 0)); // true
console.log("Empty list with insert:", emptyList.toString()); // ( Foggy ) -> null