
const myfs = require('fs')

const handleWriteRepsponse = function(error){
    console.log(error);
}

function callback_demo() {
    myfs.readFile('data.csv', function (error, data) {
        console.log(error,data);
        myfs.writeFile('output.csv',data,handleWriteRepsponse)
    });
    console.log('123');
}

//function callback_demo1() { --> make it try catch
//    myfs.readFile('data.csv', function (error, data) {        
//        console.log(data);
//    });
//    console.log('123');
//}

callback_demo();

