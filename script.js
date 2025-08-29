document.addEventListener('DOMContentLoaded', () => {
    const spinner = document.getElementById('spinner');
    const answerContainer = document.getElementById('answer-container');
    const answerText = document.getElementById('answer-text');
    const messageText = document.getElementById('message-text');

    const apiUrl = 'https://mercuryretrogradeapi.com';

    const fetchRetrogradeStatus = async () => {
        try {
            // Simulate a delay for the spinner to be visible
            await new Promise(resolve => setTimeout(resolve, 2000));

            const response = await fetch(apiUrl);
            const data = await response.json();
            displayResult(data.is_retrograde);
        } catch (error) {
            console.error('Error fetching retrograde data:', error);
            displayError();
        }
    };

    const displayResult = (isRetrograde) => {
        spinner.style.display = 'none';
        answerContainer.classList.add('visible');

        if (isRetrograde) {
            document.body.classList.add('retrograde-yes');
            answerText.textContent = 'YES';
            messageText.textContent = 'OMG, yes. Don\'t even bother today. Go back to bed. Or, like, blame all your problems on it. That\'s what I\'m doing.';
            document.body.classList.add('glitch');
        } else {
            document.body.classList.add('retrograde-no');
            answerText.textContent = 'NO';
            messageText.textContent = 'Nope. So now what\'s your excuse? Get your life together.';
        }
    };

    const displayError = () => {
        spinner.style.display = 'none';
        answerContainer.classList.add('visible');
        answerText.textContent = 'Error';
        messageText.textContent = 'The cosmos are not speaking to us right now. Try again later.';
    }

    fetchRetrogradeStatus();
});
