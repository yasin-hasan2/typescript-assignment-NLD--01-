Blog 1: any VS unknown - TypeScript's Safe vs Dangerous Types and Type of narrowing

- Introduction :
  Think of TypeScript as a security guard. any gives everyone a master key (dangerous). unknown checks ID before letting anyone is (safe). Let explain why.

- (any) Why any is Called a "Type Safety Hole" :
  any disables TypeScript's checking completely. It's called a safety hole because it pokes a hole in TypeScript's protective shield.

  let try to code example:
  let data: any = "hello"; // remember that value.
  data.toFixed(2); // can you notice the line? (strings don't have toFixed)! But TypeScript Stays silent, But these crash at runtime.

  data.missing.property; // now you will got error

  The problem: TypeScript's job is to catch errors before running. any makes it blind. Errors still happen - just when users are using app.

- (unKnown) unKnown - The Safe Choice :

  unKnown says : "I don't know what this is, but you MUST check before using it."

  let try to code example:
  let userInput : unKnown = "hello";
  userInput.toUpperCase(); // err: unKnown type
  // you must check first
  if(typeof userInput === "string"){
  console.log(userInput.toUpperCase());
  }

  Key Difference :
  any = "I don't know and I don't care"
  unknown = "I don't know but you better check"

- What is Type Narrowing ?

  Type narrowing means:
  Reducing a broad type like unknown, into a specific type like string or number using check.

  Example:
  function printValue(value: unknown) {
  if(typeof value === "number") {
  console.log(value.toFixed(2)) ;
  }
  if(typeof value === "string") {
  console.log(value.toUpperCase()) ;
  }}

- Conclusion
  Never use any - it's like removing your TypeScript safety
  unknown keeps safety and forces checks
  Type narrowing helps you safely use unknown data
