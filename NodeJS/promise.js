
const myfs = require('fs').promises;

const handleWriteRepsponse = function (error) {
    console.log(error);
}

function callback_demo() {
    const promise = myfs.readFile('data.csv');
    promise.then(function (data) {
        console.log(data);
        const writePromise = myfs.writeFile(data)
        promise.then(function () {

        })
        promise.catch(function (error) {

        })
    })
    promise.catch(function (error) {
        console.error(error);
    })
    console.log('123');
}

callback_demo();


// Promise.js and callback_demo.js both are same output only code approch are diff
//callback
//promise
//async_await -> have to use try catch block
