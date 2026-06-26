// Selecting DOM items
const openModalBtn = document.getElementById('openModalBtn');
const modalOverlay = document.getElementById('modalOverlay');
const popupForm = document.getElementById('popupForm');
const nameInput = document.getElementById('nameInput');
const itemList = document.getElementById('itemList');

// 1. Open the popup form
openModalBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active');
});

// 2. Close modal when clicking outside the container layout
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

// 3. Form submission handling to add a new person
popupForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    const nameValue = nameInput.value.trim().toLowerCase();
    
    if (nameValue) {
        const newLi = document.createElement('li');
        newLi.className = 'list-item';
        newLi.setAttribute('data-info', `${nameValue.charAt(0).toUpperCase() + nameValue.slice(1)}: New Profile Created Successfully.`);
        
        // Structured HTML structure matching template
        newLi.innerHTML = `
            <span class="name-text"></span>
            <button class="delete-btn">&times;</button>
        `;
        
        itemList.appendChild(newLi);
        
        // Dynamic reindexing execution
        updateListNumbers();
        
        popupForm.reset(); 
        modalOverlay.classList.remove('active'); 
    }
});

// 4. Combined event tracking for element extraction and removal routing
itemList.addEventListener('click', (e) => {
    // Branch A: Delete execution block
    if (e.target.classList.contains('delete-btn')) {
        const itemToRemove = e.target.parentElement;
        itemToRemove.remove(); 
        updateListNumbers(); 
    }
    
    // Branch B: Information tracking popup block
    if (e.target.classList.contains('name-text')) {
        const info = e.target.parentElement.getAttribute('data-info');
        alert(`Profile Information:\n\n${info}`);
    }
});

// 5. Automated sequence logic processor
function updateListNumbers() {
    const items = itemList.querySelectorAll('.list-item');
    items.forEach((item, index) => {
        const nameSpan = item.querySelector('.name-text');
        const currentText = nameSpan.textContent;
        
        const pureName = currentText.includes('. ') ? currentText.split('. ')[1] : currentText;
        
        if(!pureName) {
            nameSpan.textContent = `${index + 1}. ${nameInput.value.trim().toLowerCase()}`;
        } else {
            nameSpan.textContent = `${index + 1}. ${pureName}`;
        }
    });
}