function findLargest(a, b, c) {
    if (a >= b && a >= c) {
        console.log(`${a} largest Number`);
    } else if (b >= a && b >= c) {
        console.log(`${b} largest Number`);
    } else {
        console.log(`${c} largest Number`);
    }
}

findLargest(10, 25, 15);
findLargest(50, 20, 30);
findLargest(5, 5, 2);