function sumNumbers(num) {
    let sum = 0;
    for (let index = 0; index <= num; index++) {
        sum = sum + index;
    };    

    console.log(sum);
}

sumNumbers(5);
sumNumbers(15);