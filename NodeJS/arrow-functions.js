// Traditional Function 
function add_new() {
    console.log(arguments[0]);
    let sum = 0;
    for (let index = 0; index < arguments.length; index++) {
        const element = arguments[index];
        sum = sum + element;
    }
    return sum;
}

// arrow function
const add = (...args) => {
    console.log(args[0]);
    let sum = 0;
    for (let index = 0; index < args.length; index++) {
        const element = args[index];
        sum = sum + element;
    }
    return sum;
};

const result = add(2, 3, 6, 5, 6)
console.log(result);