document.addEventListener('DOMContentLoaded', function() {
    const loginPage = document.getElementById('loginPage');
    const portfolioPage = document.getElementById('portfolioPage');
    const loginButton = document.getElementById('loginButton');
    const galleryItem = document.getElementById('galleryItem'); // Added Gallery Item
    const galleryPage = document.getElementById('galleryPage'); // Added Gallery Page
    const codingPage = document.getElementById('codingPage');

    loginButton.addEventListener('click', function() {
        loginPage.style.display = 'none';
        portfolioPage.style.display = 'flex';
    });

    galleryItem.addEventListener('click', function() { // Added Gallery Item Click Event
        portfolioPage.style.display = 'none';
        galleryPage.style.display = 'flex';
    });
});


document.querySelector('#home-button').addEventListener('click', () => {
    window.location.href = '#portfolioPage';
    portfolioPage.style.display = 'block';
    galleryPage.style.display = 'none';
  });
  
    codingPage.addEventListener('click', function() { // Added Gallery Item Click Event
    portfolioPage.style.display = 'none';
    galleryPage.style.display = 'none';
});

document.querySelector('#codingPage').addEventListener('click', () => {
    window.location.href = '#codingPage';
    portfolioPage.style.display = 'block';
    galleryPage.style.display = 'none';
    codingPage.style.display = 'block';
  });
