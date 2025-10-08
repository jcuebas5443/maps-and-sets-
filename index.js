const prompt = require('prompt-sync')();

let arr =[1,2,3,3,4]
//number1
function removeEven(arr){
    filtered = arr.filter( element=> element % 2 !==0 )
    return filtered
}
console.log(removeEven(arr))
//number 2
function toSet(arr){
    return [new Set(arr)]

}
let results= toSet(arr)
console.log(results)

//number 3
let value = Number(prompt("what are your looking for"))
function checker()
    {
  let index = arr.indexOf(value)
  if(index===-1){
    console.log(`not here sorry`)
  }else{
    console.log(`${value} was found`)
  }
}
    checker(arr,value)



//number 4
    function newObjects(arr){
         return arr.map(num => {
    return { [num.toString()]: String.fromCharCode(num) };
  });
    }
    console.log(newObjects([199,120,199]))