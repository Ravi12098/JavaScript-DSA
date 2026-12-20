function countDigits(num) {
    let count = 0;

    while (num > 0) {
        num = Math.floor(num / 10);
        count = count + 1;
    }
    console.log(count);
}

countDigits(12345);
