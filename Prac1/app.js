// Initial votes
const votes = {
  "JavaScript": 0,
  "Python": 0,
  "Java": 0
};

// Handle vote
function vote(language) {
  votes[language]++;
  updateVotes();
}

// Update results in UI
function updateVotes() {
  for (const lang in votes) {
    document.getElementById(`${lang}-count`).textContent = votes[lang];
  }
}

// Simulate real-time votes from other users
setInterval(() => {
  const languages = Object.keys(votes);
  const randomLang = languages[Math.floor(Math.random() * languages.length)];
  votes[randomLang]++;
  updateVotes();
}, 2000);

// Initial display
updateVotes();
