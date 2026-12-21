function sumOfDigits(num) {
    let sum = 0;
    while (num > 0) {
        let lastDigit = num % 10;
        num = Math.floor(num / 10);
        sum = sum + lastDigit; 
    }

    console.log(sum);
}

sumOfDigits(1234);