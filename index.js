// function sum(a,b) {
//     return a + b;
// }
// function sumWithMsg(clbk,msg){
//     const result=clbk(20,40);
//     console.log(msg +":" + result)
// }
// sumWithMsg(sum,"Hey using calculation with js");


// function login(msg,error){
//     console.log(msg);
//     if(error){
//         console.error(error);
//     }
// }

// function loginVerification(username,password,clbk){
//     if(username === "admin" && password === "12345"){
//         clbk("Login successful",null);
//     }else{
//         clbk(null,"Login failed");
//     }
// }

// loginVerification("admin","12345",login);

function randomNumberRepeated(num, clbk) {
    let randomNum = Math.floor(Math.random() * 10); 
    clbk(randomNum);
}

randomNumberRepeated(10, (result) => console.log("Random number generated: " + result));