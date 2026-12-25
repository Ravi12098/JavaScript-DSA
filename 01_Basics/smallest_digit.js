function smallestDigit(num) {
    let smallest = 9;

    while(num > 0) {
        let lastDigit = num % 10;
        num = Math.floor(num / 10);

        if(lastDigit < smallest) {
            smallest = lastDigit;
        }
    }

    console.log(smallest);
}

smallestDigit(56321);