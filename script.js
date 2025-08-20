function showMessage() {
    alert("Thanks for visiting my portfolio! 😊");
}

function changeColor() {
    var colors = [
        "linear-gradient(135deg, #74b9ff, #0984e3)",
        "linear-gradient(135deg, #fd79a8, #e84393)", 
        "linear-gradient(135deg, #fdcb6e, #e17055)",
        "linear-gradient(135deg, #00b894, #00a085)",
        "linear-gradient(135deg, #a29bfe, #6c5ce7)"
    ];
    var randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.background = randomColor;
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('messageError').textContent = '';
    
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var message = document.getElementById('message').value;
    var isValid = true;

    if (name === '') {
        document.getElementById('nameError').textContent = 'Please enter your name';
        isValid = false;
    }
  
    if (email === '') {
        document.getElementById('emailError').textContent = 'Please enter your email';
        isValid = false;
    } else if (!email.includes('@')) {
        document.getElementById('emailError').textContent = 'Please enter a valid email';
        isValid = false;
    }
    
    if (message === '') {
        document.getElementById('messageError').textContent = 'Please write a message';
        isValid = false;
    }
    
    if (isValid) {
        alert('Thank you ' + name + '! Your message has been sent (not really, but thanks!)');
        document.getElementById('contactForm').reset();
    }
});