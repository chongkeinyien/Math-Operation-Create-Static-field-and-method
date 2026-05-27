Here's a coding exercise demonstrating the use of both static fields and methods inside a class.

**Objective:** Create a simple program that demonstrates static fields and methods in a class with basic arithmetic calculations.

## Steps
1. Define a class called `MathOperations` and create a static field named `operationCount`.
```javascript
class MathOperations {
  static operationCount = 0;
```
2. Create a static method called `add` that takes two parameters `a` and `b`, adds them, increments the `operationCount`, and returns the sum.
```javascript
  static add(a, b) {
    MathOperations.operationCount++;
    return a + b;
  }
```
3. Create another static method called `multiply` that takes two parameters `a` and `b`, multiplies them, increments the `operationCount`, and returns the product.
```javascript
  static multiply(a, b) {
    MathOperations.operationCount++;
    return a * b;
  }
}
```
4. Now, use the `MathOperations` class to perform a few operations.
```javascript
const sum = MathOperations.add(3, 5);
const product = MathOperations.multiply(2, 4);
```
5. Use `console.log` with template literals to output the results of the operations and the total number of operations performed.
```javascript
console.log(`Sum: ${sum}, Product: ${product}`);
console.log(`Total number of operations performed: ${MathOperations.operationCount}`);
```
6. Run the code and observe the output.
Output:
```
Sum: 8, Product: 8
Total number of operations performed: 2
```

<details>
<summary>Full Code</summary>

```javascript
class MathOperations {
  static operationCount = 0;

  static add(a, b) {
    MathOperations.operationCount++;
    return a + b;
  }

  static multiply(a, b) {
    MathOperations.operationCount++;
    return a * b;
  }
}

const sum = MathOperations.add(3, 5);
const product = MathOperations.multiply(2, 4);

console.log(`Sum: ${sum}, Product: ${product}`);
console.log(`Total number of operations performed: ${MathOperations.operationCount}`);
```
</details>