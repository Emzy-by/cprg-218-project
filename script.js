// Collapsing mobile menu
document.getElementById('menu-toggle').addEventListener('click', function() {
  const nav = document.getElementById('nav-links');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

// Function to load a quote from the API
function loadQuote() {
  fetch('https://api.quotable.io/random') // free public API
    .then(response => response.json())
    .then(data => {
      document.getElementById('quote').textContent = `"${data.content}" — ${data.author}`;
    })
    .catch(() => {
      document.getElementById('quote').textContent = 'Could not load quote. Please try again.';
    });
}

// Load the first quote when the page opens
loadQuote();

// Change the quote when the button is clicked
document.getElementById('new-quote').addEventListener('click', loadQuote);
