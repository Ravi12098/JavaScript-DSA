function primeNumber(num) {
    if (num <= 1) {
    console.log("Not Prime");
    return;
}

    let isPrime = true;

    for(let i = 2; i < num; i++) {
        if(num % i === 0) {
        isPrime = false;
        break;
        }
    } if (isPrime) {
    console.log(`${num} Prime`);
    } else {
        console.log(`${num} Not Prime`);
    }
    
}

primeNumber(7);
primeNumber(10);
primeNumber(10);
primeNumber(1);