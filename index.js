// // function sum(a,b) {
// //     return a + b;
// // }
// // function sumWithMsg(clbk,msg){
// //     const result=clbk(20,40);
// //     console.log(msg +":" + result)
// // }
// // sumWithMsg(sum,"Hey using calculation with js");


// // function login(msg,error){
// //     console.log(msg);
// //     if(error){
// //         console.error(error);
// //     }
// // }

// // function loginVerification(username,password,clbk){
// //     if(username === "admin" && password === "12345"){
// //         clbk("Login successful",null);
// //     }else{
// //         clbk(null,"Login failed");
// //     }
// // }

// // loginVerification("admin","12345",login);

// // function randomNumberRepeated(num, clbk) {
// //     let randomNum = Math.floor(Math.random() * 10); 
// //     clbk(randomNum);
// // }

// // randomNumberRepeated(10, (result) => console.log("Random number generated: " + result));

// // console.log("First")
// // // setTimeout(() => {
// //     // 
// // // }, 1000);
// // for(i=0;i<1000000000;i++){
// //     console.log(i)
// // }
// // console.log("Third")

// //callback hell example
// // setTimeout(() => {
// //     setTimeout(() => {
// //         setTimeout(() => {
// //             setTimeout(() => {
// //                 setTimeout(() => {
// //                     setTimeout(() => {
// //                         setTimeout(() => {
// //                             setTimeout(() => {
// //                                 console.log("Hello from the nested setTimeouts!");
// //                             }, 1000);
// //                         }, 1000);
// //                     }, 1000);
// //                 }, 1000);
// //             }, 1000);
// //         }, 1000);
// //     }, 1000);
// // }, 1000);

// //promise example
// const myPromise = new Promise((resolve, reject) => {
//     username = "admin";
//     password = "12345";
//     if (username == "admin" && password == "12345") {
//         resolve("Login successful");
//     } else {
//         reject("Login failed");
//     }   
// })
// // myPromise.then((result) => {
// //     console.log(result);
// // }).catch((error) => {
// //     console.error(error);
// // }).finally(() => {
// //     console.log("Promise execution completed");
// // })
// function handlelogin() {
//     try {
//         await mypromise;
//     } catch (error) {
//         console.error(error);
//     } finally {
//         console.log("Login execution completed");
//     }
// }

// handlelogin();
const myPromise = new Promise((resolve, reject) => {
    let username = "admin";
    let password = "12345";

    if (username === "admin" && password === "12345") {
        resolve("Login successful");
    } else {
        reject("Login failed");
    }
});

async function handleLogin() {
    try {
        const result = await myPromise;
        console.log(result);
    } catch (error) {
        console.error(error);
    } finally {
        console.log("Login execution completed");
    }
}

handleLogin();