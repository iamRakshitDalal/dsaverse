// 🧩 Problem: Delete Value at Given Path

// Write a function deletePath that takes:
// 1. An object
// 2. A string path with keys separated by dots

// The function should:
// - Delete the value at the given path if it exists
// - Return true if deletion was successful
// - Return false if the path does not exist

// Example:

const obj = {
  a: {
    b: {
      c: undefined,
      d: 20,
    },
  },
};



const deletePath = (originalObject, path) => {
  // write logic here
  const object = structuredClone(originalObject)
  const pathArr = path.split('.');

  let obj = object;
  for(let i=0;i<pathArr.length-1;i++){
   const key = pathArr[i];
   obj = obj?.[key];
   if(obj === undefined)
    return false;   
  }
  const key = pathArr[pathArr.length-1];
  if(!obj.hasOwnProperty(key))
     return false;
  delete obj[key];
  return object;
  
};
console.log(deletePath(obj, "a.b.c")); // → true
// After deletion, obj becomes:
// { a: { b: { d: 20 } } }

console.log(deletePath(obj, "a.b.x")); //→ false
console.log(deletePath(obj, "a.x.c")); //→ false
console.log(deletePath(obj, "a.b.c.d")); //→ false





