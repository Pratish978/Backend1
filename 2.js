let args=process.argv

for(let i=2;i< args.length;i++){
    console.log("Hello to ",args[i]);
}

//In Terminal

/*

C:\Users\DELL>cd Desktop 

C:\Users\DELL\Desktop>cd Backend

C:\Users\DELL\Desktop\Backend>node 2.js Shradha Rahu Rajat Neha
Hello to  Shradha
Hello to  Rahu
Hello to  Rajat
Hello to  Neha

*/