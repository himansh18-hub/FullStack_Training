const myfs = require('fs').promises;

async function myRead() {
    return await myfs.readFile('data.csv');
}

async function async_await() {
    try {
        const data = await myfs.readFile('data.csv');
        console.log(data);
        await myfs.writeFile('output.csv', data);
    } catch (error) {
        console.log(error);
    }
};

async_await();


// Promise.js and callback_demo.js both are same output only code approch are diff
// callback
// promise
// async_await -> have to use try catch block