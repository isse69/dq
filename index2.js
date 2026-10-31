const input = document.getElementById('input-text');

function reverseString(str) {

    return str.split('').reverse().join('');
}

function checkPalindrome() {
    const value = input.value
    const reversed = reverseString(value);
    const result = document.getElementById('result');
    if (value === reversed) {
        result.textContent = 'The text is a palindrome!';
    } else {
        result.textContent = 'The text is not a palindrome.';
    }
}

input.addEventListener('input', checkPalindrome);

