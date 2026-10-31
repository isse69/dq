const quoteElement = document.getElementById('quote');
const quotes = [
    "The only way to do great work is to love what you do.",
    "Innovation distinguishes between a leader and a follower.",
    "Your time is limited, so don't waste it living someone else's life.",
    "Stay hungry, stay foolish.",
    "The future belongs to those who believe in the beauty of their dreams.",   
    "Life is what happens when you're busy making other plans.",
    "The best way to predict the future is to invent it.",
    "Success is not the key to happiness. Happiness is the key to success. If you love what you are doing, you will be successful. ",
    "Don't watch the clock; do what it does. Keep going.",
    "Believe you can and you're halfway there.",
    "The only limit to our realization of tomorrow will be our doubts of today.",
    "The best way to find yourself is to lose yourself in the service of others.",
    "In the middle of every difficulty lies opportunity.",
    "The only thing we have to fear is fear itself.",
    "The greatest glory in living lies not in never falling, but in rising every time we fall."
];

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteElement.textContent = quotes[randomIndex];
}
const quoteButton = document.getElementById('quote-button');
quoteButton.addEventListener('click', getRandomQuote);
