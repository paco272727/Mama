document.addEventListener('DOMContentLoaded', function() {
    const facts = [
        "El ajolote es capaz de regenerar extremidades completas, órganos y hasta partes de su cerebro.",
        "A diferencia de otras salamandras, el ajolote vive permanentemente en el agua.",
        "La palabra 'ajolote' proviene del náhuatl 'axolotl', que significa 'perro de agua'.",
        "Los ajolotes son nativos únicamente del complejo de lagos de Xochimilco, cerca de la Ciudad de México.",
        "Pueden respirar a través de sus branquias, pulmones y piel."
    ];

    const factButton = document.getElementById('fact-button');
    const factText = document.getElementById('fact-text');

    factButton.addEventListener('click', function() {
        const randomIndex = Math.floor(Math.random() * facts.length);
        factText.textContent = facts[randomIndex];
    });
});