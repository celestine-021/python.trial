let promise=new Promise((resolve,reject)=>{
    let a=10;
    let b=20;
    let sum=a+b;
    if(sum==30){
        resolve("Success");
    }
    else{
        reject("Failed");
    }
});
promise.then((message)=>{
    console.log(message);
}).catch((message)=>{
    console.log(message);
}); 