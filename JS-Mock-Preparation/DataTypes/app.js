//Primituve data types :

let a = 10
let b = a

b = 20

console.log(a)      //10
console.log(b)      //20


let x = 5
let y = 5
console.log(x === y)       //true


function changePrimitive(num){
     num =100
}

let number = 50
changePrimitive(number)
console.log(number)         //50




// Reference data types:

let obj1 = {name : 'Gunjan'}
let obj2 = obj1
obj2.name = 'Singh'

console.log(obj1.name)        //Singh
console.log(obj2.name)        //Singh




let arr1 = [1, 2, 3]
let arr2 = [1, 2, 3]
console.log(arr1 === arr2)       //false(different reference)

let arr3 = arr1
console.log(arr1 === arr3)       //true(same reference)





function changeReference(obj)
{
    obj.name = 'gunjan'

}
let person = {name : 'aryan'}
changeReference(person)
console.log(person.name)         //gunjan