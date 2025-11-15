// import { HashMap } from "./Hashmapclass.js"
// const test = new HashMap() // or HashMap() if using a factory
// test.set('apple', 'red')
// test.set('banana', 'yellow')
// test.set('carrot', 'orange')
// test.set('dog', 'brown')
// test.set('elephant', 'gray')
// test.set('frog', 'green')
// test.set('grape', 'purple')
// test.set('hat', 'black')
// test.set('ice cream', 'white')
// test.set('jacket', 'blue')
// test.set('kite', 'pink')
// test.set('lion', 'golden')
// console.log("Entries:", test.entries());
// console.log("Keys:", test.keys());
// console.log("Values:", test.values());
// console.log("Size:", test.length());

import { HashMap } from "./Hashmapclass.js";

const test = new HashMap();
console.log("---- INITIAL INSERTS ----");

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log("Entries after insert:", test.entries());
console.log("Keys:", test.keys());
console.log("Values:", test.values());
console.log("Length should be 12 →", test.length());
console.log("Capacity should still be 16 →", test.capacity);

console.log("---- UPDATE VALUES ----");
test.set('apple', 'dark red');
test.set('dog', 'light brown');

console.log("Updated apple should be 'dark red' →", test.get('apple'));
console.log("Updated dog should be 'light brown' →", test.get('dog'));
console.log("Length still should be 12 →", test.length());

console.log("---- TRIGGER RESIZE ----");
test.set('moon', 'silver'); // 13th should exceed 0.75 load factor

console.log("Capacity should now be 32 →", test.capacity);
console.log("Length still 13 →", test.length());
console.log("All entries after resize:", test.entries());

console.log("---- BASIC GET / HAS TESTS ----");
console.log("Has 'banana'? →", test.has('banana'));
console.log("Get 'grape' →", test.get('grape'));
console.log("Get non-existing key →", test.get('unknown'));

console.log("---- REMOVE TEST ----");
console.log("Remove 'carrot' →", test.remove('carrot'));
console.log("Remove 'carrot' again (should fail) →", test.remove('carrot'));
console.log("Length should now be 12 →", test.length());
console.log("Has 'carrot'? →", test.has('carrot'));

console.log("---- CLEAR TEST ----");
test.clear();
console.log("Length after clear should be 0 →", test.length());
console.log("Keys after clear should be [] →", test.keys());
console.log("Values after clear should be [] →", test.values());
console.log("Entries after clear should be [] →", test.entries());