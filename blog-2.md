Blog 2: How Generics Help Build Reusable and Strictly Code in TypeScript

- Introduction
  In TypeScript, Generics help us write flexible and reusable code. They allow us to use a single function or component for different data types while still keeping type safety. This means we don't lose control over what type of sata we are working with.

  Instead of writing multiple similar functions for different type, we can write one generic solution.

- How Generics can help us :
  Without Generics :
  If we don't use generics, we need separate function for different types:

  Example:
  function getString(data: string) : string {
  return data;
  }
  function getNumber(data: number) : number {
  return data;
  }
  The problem is we use duplication of code and not scalable.

  With Generics:
  Generics use a placeholder type T that works with any data type.

  Example:
  function getValue<T>(data: T): T {
  return data;
  }
  Now we can use the function for any type;
  getValue<string>("Hello");
  getValue<number>(100);
  getValue<boolean>(true);

  Example of Generic Array Function:
  Generics are very common with arrays:
  like :
  function getFirstItem<T>(arr: T[]): T{
  return arr[0];
  }
  now you can use it for arr of number and arr of string
  console.log(getFirstItem<number>([1, 2, 3]));
  console.log(getFirstItem<string>(["a", "b", "c"]));

- Conclusion
  Generics make TypeScript more powerful because:
  - We can reuse the same function for different types
  - Code becomes cleaner and shorter
  - Type safety is still maintained
  - It reduces duplication in large projects
