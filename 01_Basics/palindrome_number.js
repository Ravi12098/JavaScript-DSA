function isPalindrome(num) {
    let originalNum = num;
    let reverse = 0;

    while (num > 0) {
        let lastDigit = num % 10;
        num = Math.floor(num / 10);
        reverse = reverse * 10 + lastDigit;
    }

    if (reverse === originalNum) {
        console.log(`${originalNum} Palindrome`);
    } else {
        console.log(`${originalNum} Not Palindrome`);
    }
}

isPalindrome(121);
isPalindrome(123);  
isPalindrome(1331); 