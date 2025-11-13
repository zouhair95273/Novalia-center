 document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Merci pour votre intérêt! Nous vous contacterons très prochainement.');
            this.reset();
        });