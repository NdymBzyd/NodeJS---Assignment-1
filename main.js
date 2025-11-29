// // // // // // // // // // // // // // // // // // // // // // // // // // // // // //
// // // Question 1
// // A.1
// let x = '123'
// let xNum = Number(x)
// console.log(xNum + 7);

// // A.2
// let x = 0
// let ans = Boolean(x) == false ? 'Invalid' : 'Valid'
// console.log(ans);

// // A.3
// let x = 0
// let ans = ''

// for (i = 0; i < 11; i++){
//     if (x % 2) {
//         ans += `${x}, `
//     }
//     x++
// }
// console.log(ans);

// // A.4
// let arr = []

// for (i = 0; i <= 10; i++){

//     let x = Math.floor(Math.random() * 20)
//     arr.push(x)
// }

// console.log(arr.filter(arr => arr%2 == 0));

// // A.5
// let arr1 = [1, 2, 3]
// let arr2 = [4, 5, 6]

// let merged = [...arr1, ...arr2]
// console.log(merged);

// // A.6
// let day = 2 // Change to display day names

// switch (day) {
//     case 1:
//         console.log('Sunday');
//         break;
//     case 2:
//         console.log('Monday');
//         break;
//     case 3:
//         console.log('Tuesday');
//         break;
//     case 4:
//         console.log('Wednesday');
//         break;
//     case 5:
//         console.log('Thursday');
//         break;
//     case 6:
//         console.log('Friday');
//         break;
//     case 7:
//         console.log('Saturday');
//         break;
//     default:
//         console.log('Only numbers between 1 and 7.');
//         break;
// }

// // A.7
// let arr = ['Kid', 'Truck', 'Bowl', 'Phenomenal']
// let output = arr.map(arr => arr.length)
// console.log(output);

// A.8
// function divisionCheck(x) {
//     let answer
//     if (x % 3 == 0 && x % 5 == 0)
//     {
//         answer ='Divisible by both 3 and 5';
//     } else if (x % 3 == 0) {
//         answer ='Divisible by both 3 and 5';
//     } else if (x % 5 == 0) {
//         answer ='Divisible by both 3 and 5';
//     } else {
//         answer = 'Not Divisible by both';
//     }
//     console.log(answer);
// }
// divisionCheck(15) //Change to test

// // A.9

// let func = (x) => {
//     let ans = Math.sqrt(x)
//     console.log(ans);
// }
// func(49) //Change variable to test

// // A.10
// function userDetails(user) {
//     const {firstName, lastName, gender, age, occupation, children} = user
//     return `This user's name is ${user.firstName} ${user.lastName}. They are a ${user.gender} ${user.occupation}. ${user.age} years of age. They have ${user.children.length} children.`;
// }
// const person = {
//     firstName: 'John',
//     lastName: 'Doe',
//     gender: 'male',
//     age: 25,
//     occupation: 'Engineer',
//     children: ['Jack', 'Jane']
// }
// console.log(userDetails(person));

// // A.11
// function sumOf(x, y, z) {
//     let sum = x + y + z
//     console.log(`The sum of ${x}, ${y}, and ${z} is ${sum}`);
// }
// sumOf(42,266,13)

// // A.12
// function ageCheck(age) {
//     return new Promise((resolve, reject) =>
//         setTimeout(() => {
//             {
//         if (age >= 18) {
//             resolve({ message: 'Above age limit', age })
//         } else {
//             reject({message: 'Below age limit'})
//         }}
//     }, 3000)
//     )
// }
// ageCheck(18).then((data) => {
//         console.log(data);
//         console.log('Success');
        
// }).catch((error) => {
//         console.log(error);
//         console.log('Fail');
//     })

// // A.13
// function largestNum(arr) {
//     let largest = arr[0]
//     for (i = 0; i < arr.length; i++)
//     {
//         if (arr[i] > largest) {
//             largest = arr[i]
//         }
//     }
//     return largest;
// }

// ans = largestNum([2, 66, 12, 8, 2366, 44,152])
// console.log(ans);

// A.14
// function userDetails(user) {
//     const {firstName, lastName, gender, age, occupation, children} = user
//     return `This user's name is ${user.firstName} ${user.lastName}. They are a ${user.gender} ${user.occupation}. ${user.age} years of age. They have ${user.children.length} children.`;
// }
// const person = {
//     firstName: 'John',
//     lastName: 'Doe',
//     gender: 'male',
//     age: 25,
//     occupation: 'Engineer',
//     children: ['Jack', 'Jane']
// }
// console.log(Object.keys(person));

// // A.15
// let message = 'The quick brown fox jumps over the lazy dog'
// let splitting = message.split(" ")

// console.log(splitting);
// // // // // // // // // // // // // // // // // // // // // // // // // // // // // //
// // // Question 2

// // B.1
// For each runs simultaneously. Output for all variables executes at the same time.
// For .. of can handle async/await. Output will compile all data and returns result before the next loop.

// // B.2
// Hoisting refers to the process which elevates the declarations/initializations to the top of the run order before executing the code
// Example:
// {
// console.log(x);
// var x = 1
// } This will result in x being undefined because it wasn't initialized until later.

// However, the following will display the log with no issue because it hoisted the initialization to the top:

// message()
// function message() {
//     console.log('This is hoisted function. This displays regardless of order');
// }

// Temporal dead zone refers to the timeframe when a variable is declared but it cannot be referenced until the code execution reaches where it was declared or initialized
// Example:
// try { console.log(myMessage); }
// catch (error) {
//     console.log(error);
// }
// let myMessage = 'This displays error with first log'
// console.log(myMessage);

// // B.3
// == compares value while === compares value and type
// '2' is == 2 but '2' is not === 2. 10 === 10 and is == '10'

// // B.4
// try...catch are important because it can handle executions that return exceptions (See B.2 TDZ example) Without using try...catch the script would not run. Now, it still runs and logs the error the script faced.
// This is important with asynchronous tasks as it can help identify at which step the code fails to execute / faces an error

// // B.5
// Conversion refers to the methods to convert data like x = '5', Number(x) -> x = 5
// Coercion is automatically done when the values are interacting with each other such as '10' + 2. The '10' is automatically converted to number in order to achieve the result of 12.


