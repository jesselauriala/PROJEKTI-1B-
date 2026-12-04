const form = document.querySelector('#kyselylomake');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Kenttävalinnat poimitaan //
    const data = new FormData(event.currentTarget);
    const name = data.get('nimi');
    const email = data.get('email');
    const age = data.get('ika');
    const selectedOption = data.get('tilanne');
    const radioOption = data.get('kayttotiheys');
    const checkBox = data.get('kiinnostus');
    const comments = data.get('kommentit');
    // Jonka jälkeen ne tulostetaan konsoliin
    console.log(name);
    console.log(email);
    console.log(age);
    console.log(selectedOption);
    console.log(radioOption);
    console.log(checkBox);
    console.log(comments);
