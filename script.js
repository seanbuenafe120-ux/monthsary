const heartBg = document.getElementById('heartBg');
const totalHearts = 15;

for (let i = 0; i < totalHearts; i++) {
    const li = document.createElement('li');
    li.classList.add('floating-heart');
    
    const size = Math.floor(Math.random() * 40) + 20;
    li.style.width = `${size}px`;
    li.style.height = `${size}px`;
    
    li.style.left = `${Math.random() * 100}%`;
    li.style.animationDelay = `${Math.random() * 12}s`;
    li.style.animationDuration = `${Math.random() * 10 + 12}s`;
    
    heartBg.appendChild(li);
}

let rawInput = "";
const display = document.getElementById('calcDisplay');

function updateDisplay() {
    if (rawInput.length === 0) {
        display.innerText = "00-00-0000";
        return;
    }
    
    let formatted = "";
    for (let i = 0; i < rawInput.length; i++) {
        if (i === 2 || i === 4) {
            formatted += "-";
        }
        formatted += rawInput[i];
    }
    display.innerText = formatted;
}

function pressNum(num) {
    if (rawInput.length < 8) {
        rawInput += num;
        updateDisplay();
    }
}

function deleteLast() {
    rawInput = rawInput.slice(0, -1);
    updateDisplay();
}

function clearDisplay() {
    rawInput = "";
    updateDisplay();
}

function checkDate() {
    let formattedValue = display.innerText;
    const correctDate = "05-09-2006";

    if (rawInput.length < 8) {
        alert("Please enter the full date, love! 💕");
        return;
    }

    if (formattedValue === correctDate) {
        alert("Correct! Processing to the next page... Happy Monthsary! 😍");
        window.location.href = "nextpage.html"; 
    } else {
        document.getElementById('errorModal').style.display = 'flex';
    }
}

function closeModal() {
    document.getElementById('errorModal').style.display = 'none';
    clearDisplay();
}