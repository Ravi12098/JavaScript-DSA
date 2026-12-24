function largestDigit(num) {
    let largest = 0;

    while(num > 0) {
        let lastDigit = num % 10;
        num = Math.floor(num / 10);

        if(lastDigit > largest) {
            largest = lastDigit;
        }
    }

    console.log(largest);
}

largestDigit(58321);