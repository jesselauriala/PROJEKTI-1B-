const form = document.querySelector('#surveyForm');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Kenttävalinnat poimitaan //
    const data = new FormData(event.currentTarget);
    const name = data.get('fullName');
    const email = data.get('email');
    const age = data.get('age');
    const selectedOption = data.get('situation');
    const radioOption = data.get('frequency');
    const checkBox = data.get('interests');
    const comments = data.get('comments');
    // Jonka jälkeen ne tulostetaan konsoliin
    console.log(`Käyttäjän nimi: ${name}`);
    console.log(`Käyttäjän sähköposti: ${email}`);
    console.log(`Käyttäjän ikä: ${age}`);
    console.log(`Elämäntila: ${selectedOption}`);
    console.log(`Käyttää palvelua ${radioOption}`);
    console.log(`Kiinnostuksen kohde: ${checkBox}`);
    console.log(`Käyttäjän kommentit: ${comments}`);
});


