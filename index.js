// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();


class MathOperations {
  static operationCount = 0;
  static add(a,b){
    MathOperations.operationCount++;
    return a+b;
  }
  static multiply(a,b){
    MathOperations.operationCount++;
    return a*b;
  }
}

const sum = MathOperations.add(3,5);
const product = MathOperations.multiply(2,4);

console.log(`Sum: ${sum}, Product: ${product}`)
console.log(`Total number of operations performed: ${MathOperations.operationCount}`)