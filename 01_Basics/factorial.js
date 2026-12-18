function factorial(num) {
    let result = 1;

    for (let i = 1; i <= num; i++) {
        result = result * i;
    }

    console.log(result);
}

factorial(5); 
factorial(4);
factorial(3);