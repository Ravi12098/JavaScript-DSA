function reverseNumber(num) {
    let reverse = 0;

    while (num > 0) {
        let lastDigit = num % 10;
        num = Math.floor(num / 10);
        reverse = reverse * 10 + lastDigit;
    }
    console.log(reverse);
}

reverseNumber(123);