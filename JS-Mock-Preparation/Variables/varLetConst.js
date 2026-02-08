var a = 10
var a = 20    //No error : Redeclaration allowed
a = 30        //update allowed


//Global Scope:
// var x = 10;
// function demo()
// {
//     var x = 20
//     console.log(x)    //20
// }
// demo()
// console.log(x)      //10
// console.log(window.x)    //10        



// var x = 30
// function test(){
//     console.log(x)      //30
// }
// test()
// console.log(x)       //30
// console.log(window.x)     //30


//function scope:

// function demo(){
//     var x = 10
//     console.log(x)
// }
// demo()          //10
// console.log(x)     //ReferenceError: x is not defined


// function test(){
//     var x = 10
//     if(true)
//     {
//         var x = 20
//         console.log(x)     //20
//     }
//     console.log(x)        //20
// }
// test()


//console.log(a)
//a = 10                     //undefined







// let a = 10
// let a = 20        //cannot redeclare
// a = 30            //update allowed

// function demo()
// {
//     let x = 10
//     if(true){
//         let x = 20
//         console.log(x)    //20
//     }
//     console.log(x)     //10
// }
// demo()         
// console.log(x)    //Reference error: x is not defined


// console.log(x)
// let x = 25                //ReferenceError: Cannot access 'x' before initialization



//  let x = 10;
// function demo()
// {
//     let x = 20
//     console.log(x)    //20
// }
// demo()
// console.log(x)      //10
// console.log(window.x)    //undefined      








// const x = 20
// x = 25         //Error : cannot reassign


// console.log(x)
// const x = 88                 //ReferenceError: Cannot access 'x' before initialization


//In case of Objects and Array
// const obj = {name : "gunjan"}
// obj.name = "shivani"                 //Allowed, modifying content
// console.log(obj.name)             
// obj = {}                     //Error : cannot reassign reference



// const arr = [1, 2, 3]
// arr.push(4)      //Allowed
// console.log(arr)
// arr = [5, 6, 7]    //Error

const y = 10;
function demo()
{
    const y = 20
    console.log(y)    //20
}
demo()
console.log(y)      //10
console.log(window.y)    //undefined   