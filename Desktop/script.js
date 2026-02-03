// Get DOM elements
const adventureForm = document.getElementById('adventure-form');
const adventuresContainer = document.getElementById('adventures-container');
const diaryForm = document.getElementById('diary-form');
const diaryContainer = document.getElementById('diary-container');
const adventuresTab = document.getElementById('adventures-tab');
const diaryTab = document.getElementById('diary-tab');
const adventuresSection = document.getElementById('adventures-section');
const diarySection = document.getElementById('diary-section');

// Tab switching
adventuresTab.addEventListener('click', () => {
    adventuresTab.classList.add('active');
    diaryTab.classList.remove('active');
    adventuresSection.classList.add('active');
    diarySection.classList.remove('active');
});

diaryTab.addEventListener('click', () => {
    diaryTab.classList.add('active');
    adventuresTab.classList.remove('active');
    diarySection.classList.add('active');
    adventuresSection.classList.remove('active');
});

// Load adventures from localStorage
function loadAdventures() {
    const adventures = JSON.parse(localStorage.getItem('adventures')) || [];
    adventures.sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending
    displayAdventures(adventures);
}

// Display adventures
function displayAdventures(adventures) {
    adventuresContainer.innerHTML = '';
    if (adventures.length === 0) {
        adventuresContainer.innerHTML = '<p>No adventures yet. Add your first one!</p>';
        return;
    }
    adventures.forEach((adventure, index) => {
        const adventureElement = document.createElement('div');
        adventureElement.className = 'adventure-item';
        adventureElement.innerHTML = `
            <h3>${adventure.title}</h3>
            <div class="date">${new Date(adventure.date).toLocaleDateString()}</div>
            <p>${adventure.description}</p>
            <div class="actions">
                <button onclick="deleteAdventure(${index})">Delete</button>
            </div>
        `;
        adventuresContainer.appendChild(adventureElement);
    });
}

// Save adventure to localStorage
function saveAdventure(adventure) {
    const adventures = JSON.parse(localStorage.getItem('adventures')) || [];
    adventures.push(adventure);
    localStorage.setItem('adventures', JSON.stringify(adventures));
}

// Delete adventure
function deleteAdventure(index) {
    const adventures = JSON.parse(localStorage.getItem('adventures')) || [];
    adventures.splice(index, 1);
    localStorage.setItem('adventures', JSON.stringify(adventures));
    loadAdventures();
}

// Load diary entries from localStorage
function loadDiaryEntries() {
    const diaryEntries = JSON.parse(localStorage.getItem('diaryEntries')) || [];
    diaryEntries.sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending
    displayDiaryEntries(diaryEntries);
}

// Display diary entries
function displayDiaryEntries(diaryEntries) {
    diaryContainer.innerHTML = '';
    if (diaryEntries.length === 0) {
        diaryContainer.innerHTML = '<p>No diary entries yet. Add your first one!</p>';
        return;
    }
    diaryEntries.forEach((entry, index) => {
        const entryElement = document.createElement('div');
        entryElement.className = 'diary-item';
        entryElement.innerHTML = `
            <h3>${entry.title}</h3>
            <div class="date">${new Date(entry.date).toLocaleDateString()}</div>
            <p>${entry.content}</p>
            <div class="actions">
                <button onclick="deleteDiaryEntry(${index})">Delete</button>
            </div>
        `;
        diaryContainer.appendChild(entryElement);
    });
}

// Save diary entry to localStorage
function saveDiaryEntry(entry) {
    const diaryEntries = JSON.parse(localStorage.getItem('diaryEntries')) || [];
    diaryEntries.push(entry);
    localStorage.setItem('diaryEntries', JSON.stringify(diaryEntries));
}

// Delete diary entry
function deleteDiaryEntry(index) {
    const diaryEntries = JSON.parse(localStorage.getItem('diaryEntries')) || [];
    diaryEntries.splice(index, 1);
    localStorage.setItem('diaryEntries', JSON.stringify(diaryEntries));
    loadDiaryEntries();
}

// Handle adventure form submission
adventureForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('date').value;
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;

    const adventure = { date, title, description };
    saveAdventure(adventure);
    adventureForm.reset();
    loadAdventures();
    updateTitleSuggestions();
});

// Handle diary form submission
diaryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('diary-date').value;
    const title = document.getElementById('diary-title').value;
    const content = document.getElementById('diary-content').value;

    const diaryEntry = { date, title, content };
    saveDiaryEntry(diaryEntry);
    diaryForm.reset();
    loadDiaryEntries();
});

// Update title suggestions for adventure form
function updateTitleSuggestions() {
    const adventures = JSON.parse(localStorage.getItem('adventures')) || [];
    const uniqueTitles = [...new Set(adventures.map(adventure => adventure.title))];
    const datalist = document.getElementById('adventure-titles');
    datalist.innerHTML = '';
    uniqueTitles.forEach(title => {
        const option = document.createElement('option');
        option.value = title;
        datalist.appendChild(option);
    });
}

// Load data on page load
loadAdventures();
loadDiaryEntries();
