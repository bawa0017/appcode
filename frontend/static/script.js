document.getElementById('user-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;

    const response = await fetch('http://172.18.0.4:30007/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, age })
    });

    const result = await response.json();
    document.getElementById('response').textContent = result.message || result.error;
});

