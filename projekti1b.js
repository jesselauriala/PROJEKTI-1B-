const form = document.querySelector('#form');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Kenttävalinnat poimitaan //
    const data = new FormData(event.currentTarget);
    const name = data.get('nimi');
    const email = data.get('email');
    const age = data.get('ika');
    getSelectedOption();
    
})

// Pudotuslaatikon valinnan poimiminen, testaus kesken
function getSelectedOption() {
    const dropdown = document.getElementById('pudotus');
    const dropIndex = dropdown.selectedIndex;
    const dropOption = dropdown.options[dropIndex];
    const dropValue = dropOption.value;
    console.log(dropValue)
}
