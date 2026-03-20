// let num1 = 10;
// let num2 = 20;

// function sumNumber(first, second) {
//     let sum = first+second;
//     return sum;
// };

// let result = sumNumber(num1, num2);
// console.log(result)

// let sumTwoNum = (num1,num2) => {

//     num1+num2
// };

// let result = sumTwoNum(num1,num2);
// console.log(result);

// let name = `sridhar`;
// console.log(name.charAt(8));

// let text = "Apple";
// let part = text.slice(1,5);
// console.log(part);

// let text1 = "Hello World!";
// let text2 = text1.toUpperCase();
// console.log(text2);

// let text1 = "Hello World!";
// let text2 = text1.toLowerCase();
// console.log(text2);

// let text1 = "     Hello World!     ";
// console.log(text1.length,"before trim");
// let text2 = text1.trim();
// console.log(text2.length,"after trim");
// console.log(text2);

// let text = "Hello arun!";
// let newText = text.replace("arun", "Sridhar");
// console.log(newText);

// let text = "a,b,c,d,e,f";
// const myArray = text.split(",");
// console.log(myArray[0]);

// let text = "Hello world, welcome to the universe.";
// let result = text.includes("world");
// console.log(result);

// let word = "hello";

// // output
// "olleh"

//    let num = 100;
//    console.log(typeof(num));
//    let result = num.toString();
//    console.log(result);
// console.log(result);
//    console.log(typeof(result));

// let x = 9.656;
// console.log(x.toFixed(0));
// console.log(x.toFixed(2));

// Number("10");
// Number("John");

// console.log(Number(true))
// console.log(Number(false))
// console.log(Number("10"))
// console.log(Number("john"))
// console.log(first)

// parseInt("10");
// parseInt("10.33");
// parseInt("10 20 30");
// parseInt("10 years");
// parseInt("years 10");
// console.log(parseFloat("-10"))
// console.log(parseFloat("-10.33"))
// console.log(parseFloat("10 years"))
// console.log(parseFloat("years 10"))
// console.log(parseInt("10 20 30"))
// console.log("10 20 30".split(" ")[2]);

// const user = new Object();

// console.log(user);

// const user ={
//     name:"sridhar",
//     age:24
// };

// console.log(user.name);
// console.log(user["age"]);

// let {name,age} = user
// console.log(name,"\n",age);

// let student = {
//     name: "Sridhar",
//     age: 24,
//     address: {
//         city: "Chennai",
//         area: "Tambaram",
//         pincode: 600045
//     }
// };

// const { name, age, address } = student;
// const { city, area, pincode } = address;
// console.log(address);
// console.log(pincode);
// console.log(student["address"]["area"]);

// let user = {
//     name: "Sridhar",
//     //   account: {
//     //     bank: {
//     //       name: "SBI",
//     //       branch: "Chennai",
//     //       balance: 5000
//     //     }
//     //   }
//     bank:{
//         account:{
//             name:"arun"
//         }
//     },
//     printValue: function () {
//         console.log(this.name)
//     }
// };

// // user.name
// user.printValue();

// console.log(user.account.bank.branch);
// console.log(user.account.bank?.balance.code);

// const{balance,branch} = user.account.bank;
// console.log(`${balance} ${branch}`);

// const printValue = function(){
//     console.log("sridhar")
// };

// printValue()

// let num = 10;
//       let resultp = "prime";
//       if (num <= 1) resultp = "not prime";
//       else if (num == 2) resultp = "even prime";
//       else {
//         for (let i = 2; i <= num / 2; i++) {

//           if (num % i == 0) {
//             resultp = "not prime";
//             break;
//           }
//         }
//       }
//       console.log(resultp);

// function isPrime(num1) {

//     if (num1 <= 1) {
//         return false;
//     }

//     for (let i = 2; i < num1; i++) {
//         if (num1 % i === 0) {
//             return false;
//         }
//     }

//     return true;
// }

// let num = 20;
// if (!num) {
//     alert("Give Number")
// } else {
//     let resultp = "prime";
//     if (num <= 1) resultp = "not prime";
//     else {
//         for (let i = 2; i < num; i++) {
//             if (num % i == 0) {
//                 resultp = "not prime";
//                 break;
//             }
//         }
//     }
//     console.log(resultp);
// }

// let value = 13;

// if(!value){
//     alert("Give some number");
// }else{
//     if(value <= 1)
//     {
//         console.log("Not Prime");
//     }else{
//         let isPrime = true
//         for(let i = 2 ; i < value ;i++)
//         {
//             if(value % i ===0){
//                 isPrime = false
//                 break;
//             }
//         }
//         {isPrime ? console.log("prime"):console.log("not prime")}
//     }
// }

// console.log(Object.entries(user));

// console.log(user["age"]);

// for(let key in user){
//     console.log(`${key} : ${user[key]}`);
// };

// let user = {
//   name: "Sridhar",
//   age: 24,
//   city: "Chennai"
// };

// console.log(typeof(user));

// let num = [10,20,30];

// console.log(typeof(num));

// console.log("in for..in")

// for(let key in num){
//     console.log(num[key]);

// }

//     console.log("in for..of")

//     for(let value of num){
//     console.log(value)

// }

// let a = [10,20,30,40,50];

// const test = a.forEach((value)=>value);
// console.log(test);

// const headElememt = document.getElementById("test1");
// console.log(headElememt);
// headElememt.innerHTML = "<b> welcome to js </b>"
// headElememt[0].innerText='Sridhar'
// console.log(headElememt[0].textContent);
// console.log(headElememt[1].textContent.trim());

// const input = document.getElementById("input1");

// // const btn = document.getElementById("btn");

// const form = document.getElementById("myform");

// form.addEventListener("submit",()=>alert(input.value))

// const data = [];
// let isEdit = null;

// const addValue = () => {
//   const input = document.getElementById("inputBox");
//   if (input.value === "") {
//     alert("type any value");
//     return;
//   }

//   if (isEdit == null) {
//     data.push(input.value);
//   } else {
//     data[isEdit] = input.value;
//     isEdit = null;
//   }

//   displayValue();
//   input.value = "";
// };

// const displayValue = () => {
//   const ul = document.getElementById("list");
//   ul.innerHTML = "";
//   data.forEach((value, index) => {
//     const li = document.createElement("li");
//     li.innerHTML = `
//         ${value}
//         <button onclick="editAction(${index})">Edit</button>
//         <button onclick="deleteAction(${index})">Delete</button>
//         `;
//     ul.appendChild(li);
//   });
// };

// const editAction = (index) => {
//   document.getElementById("inputBox").value = data[index];
//   input.value = data[index];
//   isEdit = index;
// };

// const deleteAction = (index) => {
//   data.splice(index, 1);
//   displayValue();
// };

// const users = [];
// let isEdit = null;

// const handleSubmit = (e) => {
//   e.preventDefault();
//   const name = document.getElementById("name").value;
//   const email = document.getElementById("email").value;
//   const phone = document.getElementById("phone").value;
//   const age = document.getElementById("age").value;

//   const userObj = {
//     userName: name,
//     email: email,
//     phone: phone,
//     age: age,
//   };

//   if (isEdit === null) {
//     users.push(userObj);
//   } else {
//     users[isEdit] = userObj;
//     isEdit = null;
//   }

//   handleDisplay();
//   handleClear();
// };

// const handleDisplay = () => {
//   const table = document.getElementById("table_body");
//   table.innerHTML = "";
//   users.forEach((user, index) => {
//     table.innerHTML += `
//         <tr>
//         <td>${user.userName}</td>
//         <td>${user.email}</td>
//         <td>${user.phone}</td>
//         <td>${user.age}</td>
//         <td>
//         <button onclick="handleEdit(${index})"> Edit </button>
//         </td>
//         <td>
//           <button onclick = "handleDelete(${index})"> Delete </button>
//         </td>
//         </tr>
//         `;
//   });
// };

// const handleClear = () => {
//   document.getElementById("name").value = "";
//   document.getElementById("email").value = "";
//   document.getElementById("phone").value = "";
//   document.getElementById("age").value = "";
// };

// const handleEdit = (index) => {
//   document.getElementById("name").value = users[index].userName;
//   document.getElementById("email").value = users[index].email;
//   document.getElementById("phone").value = users[index].phone;
//   document.getElementById("age").value = users[index].age;

//   isEdit = index;
// };

// const handleDelete = (index) =>{
//     users.splice(index,1);
//     handleDisplay();
// };

// const products = [
// {
//   _id: "p101",
//   productName: "Golden Heal",
//   ingredients: "Ashwagandha, Turmeric, Black Pepper, Cinnamon",
//   benefits: "Builds immunity, Reduces stress, Anti inflammatory",
//   tagline: "The golden way to heal within",
//   costPrice: 180,
//   mrpPrice: 350,
//   discount: 10,
//   sellingPrice: 315,
//   stock: 40,
//   ratings: 4.2,
//   numOfRatings: 95,
//   category: "Stress Relief"
// },

// {
//   _id: "p102",
//   productName: "Morning Bloom",
//   ingredients: "Lemongrass, Ginger, Tulsi",
//   benefits: "Boosts energy, Improves digestion",
//   tagline: "Start your day with freshness",
//   costPrice: 150,
//   mrpPrice: 320,
//   discount: 10,
//   sellingPrice: 288,
//   stock: 30,
//   ratings: 4.1,
//   numOfRatings: 88,
//   category: "Energy"
// },

// {
//   _id: "p103",
//   productName: "Rose Glow",
//   ingredients: "Rose Petals, Hibiscus, Cardamom",
//   benefits: "Improves skin health, Heart wellness",
//   tagline: "A floral beauty tea",
//   costPrice: 220,
//   mrpPrice: 390,
//   discount: 10,
//   sellingPrice: 351,
//   stock: 25,
//   ratings: 4.3,
//   numOfRatings: 60,
//   category: "Beauty"
// },

// {
//   _id: "p104",
//   productName: "Blue Calm",
//   ingredients: "Butterfly Pea Flower, Mint, Lemongrass",
//   benefits: "Reduces stress, Improves mental clarity",
//   tagline: "Peace in every sip",
//   costPrice: 260,
//   mrpPrice: 420,
//   discount: 10,
//   sellingPrice: 378,
//   stock: 20,
//   ratings: 4.6,
//   numOfRatings: 72,
//   category: "Relaxation"
// },

// {
//   _id: "p105",
//   productName: "Serene Sleep",
//   ingredients: "Chamomile, Lavender, Lemongrass",
//   benefits: "Deep sleep, Reduces anxiety",
//   tagline: "End your day in calm",
//   costPrice: 300,
//   mrpPrice: 450,
//   discount: 10,
//   sellingPrice: 405,
//   stock: 18,
//   ratings: 4.5,
//   numOfRatings: 55,
//   category: "Sleep"
// },

// {
//   _id: "p106",
//   productName: "Spiced Harmony",
//   ingredients: "Clove, Cinnamon, Cardamom, Ginger",
//   benefits: "Improves digestion, Natural warming",
//   tagline: "Tradition in every cup",
//   costPrice: 280,
//   mrpPrice: 430,
//   discount: 10,
//   sellingPrice: 387,
//   stock: 22,
//   ratings: 4.4,
//   numOfRatings: 40,
//   category: "Ayurvedic"
// },

// {
//   _id: "p107",
//   productName: "Mint Refresh",
//   ingredients: "Mint Leaves, Green Tea",
//   benefits: "Refreshes body, Improves digestion",
//   tagline: "A refreshing herbal sip",
//   costPrice: 120,
//   mrpPrice: 300,
//   discount: 10,
//   sellingPrice: 270,
//   stock: 35,
//   ratings: 4.0,
//   numOfRatings: 30,
//   category: "Refreshment"
// },

// {
//   _id: "p108",
//   productName: "Detox Herbal Tea",
//   ingredients: "Tulsi, Ginger, Lemon Peel",
//   benefits: "Detox body, Boost metabolism",
//   tagline: "Cleanse naturally",
//   costPrice: 340,
//   mrpPrice: 480,
//   discount: 10,
//   sellingPrice: 432,
//   stock: 28,
//   ratings: 4.3,
//   numOfRatings: 44,
//   category: "Detox"
// },

// {
//   _id: "p109",
//   productName: "Immunity Boost Tea",
//   ingredients: "Turmeric, Black Pepper, Ginger",
//   benefits: "Strengthens immunity, Prevents cold",
//   tagline: "Stay strong every day",
//   costPrice: 410,
//   mrpPrice: 520,
//   discount: 10,
//   sellingPrice: 468,
//   stock: 15,
//   ratings: 4.7,
//   numOfRatings: 80,
//   category: "Immunity"
// },

// {
//   _id: "p110",
//   productName: "Green Vitality",
//   ingredients: "Green Tea, Lemon Grass",
//   benefits: "Weight management, Improves metabolism",
//   tagline: "Fresh energy for your body",
//   costPrice: 200,
//   mrpPrice: 360,
//   discount: 10,
//   sellingPrice: 324,
//   stock: 32,
//   ratings: 4.2,
//   numOfRatings: 50,
//   category: "Fitness"
// }
// ];

// console.log("start")
// setInterval(()=>{
//   console.log("process ...");
// },2000);
// console.log("end")

// const parent = (data, cb, cb2) => {
//   console.log(data);
//   cb(cb2);
// };

// const grantChild = () => {
//   console.log("back");
// };

// const child = (cb2) => {
//   console.log("welcome");
//   cb2();
// };

// parent("sridhar", child,grantChild);

// const dummyPromise = new Promise((resolve,reject)=>{
//     let data = true;
//     if(data)
//     {
//         resolve("User data fetched");
//     }else{
//         reject("Something wrong");
//     }
// });

// dummyPromise
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// })
// .finally(()=>{
//     console.log("completed");
// });

// const handlePromise = async() =>{
//    try {
//    const result = await dummyPromise;
//     console.log(result);
//    } catch (error) {
//     console.log(error)
//    }finally{
//     console.log("completed")
//    }
// };

// handlePromise();

// fetch('https://dummyjson.com/products') // promise
// .then((res)=>res.json())
// .then((data)=>console.log(data.products[0].price))
// .catch((err)=>console.log(err));

// {
//    data:{
//      "key":"value"
//    }
// }

// async function fetchData() {
//   const response = await fetch("https://dummyjson.com/products");
//   const data = await response.json();
//   console.log(data);
// }

// fetchData();

// const handleClick = () =>{
//   const inputData = document.getElementById('inputdata').value;
//   sessionStorage.setItem('userName',inputData);
// }

// const user = sessionStorage.getItem('userName');
// console.log(user);

// const handleRemove = () =>{
//   sessionStorage.removeItem('userName');
// }
// localStorage.clear();

// const a = [10,20,30];
// console.log(...a)
// const b = [...a,40];
// console.log(b)

// const user = {name:"arun",no:12345};

// const addAge = {...user,age:24};
// console.log(addAge);

// function addNumber(number){
// console.log(number);
// };

// addNumber(...a)

// const {name,...rest} = {name:"arun",no:12345,age:24};
// console.log(name);
// console.log(rest);

// const fetchData = () =>{
//   console.log(Math.round(4.5));
// console.log(Math.floor(4.9));
// console.log(Math.ceil(4.1));
// console.log(Math.random());
// console.log(Math.max(10,20,30));
// console.log(Math.min(10,20,30));
// };

// fetchData();

// function Person(name,age){
//   this.name = name;
//   this.age = age;
//   this.printValue = function(){
//     console.log(`Hello ${this.name}`);
//   }
// };

// const user1 = new Person("sridhar",24);
// const user2 = new Person("arun",24);

// console.log(user1);
// console.log(user2);

// user1.printValue();
// user2.printValue();

// console.log(user1.printValue == user2.printValue)

// class Person{
//   constructor(name,age){
//     this.name = name
//     this.age = age
//   }
//   printValue(){
//     console.log(`Hello ${this.name}`);
//   };
// };

// const user1 = new Person('sridhar',24);
// const user2 = new Person('arun',24);

// console.log(user1);
// console.log(user2);

// user1.printValue();
// user2.printValue();

// console.log(user1.printValue == user2.printValue);

// const numbers = [45, 4, 9, 16, 25];
// let sum = numbers.reduce((total,value)=>{
//   console.log(`total - ${total}`);
//   console.log(`value - ${value}`);
//   return total + value;
//  });

// console.log(sum);
