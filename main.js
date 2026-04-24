function juftlarniBolish(array) {
    // Stringdan olingan sonlarni raqamga aylantiramiz va filtrlaymiz
    return array
        .filter(son => son % 2 === 0) // Faqat juftlarini olamiz
        .map(juft => juft / 2);       // 2 ga bo'lamiz
}

function hisobla() {
    const inputElement = document.getElementById('inputArray');
    const resultElement = document.getElementById('result');

    // Inputdagi qiymatni olib, massivga aylantiramiz
    const qiymat = inputElement.value;
    const sonlarMassivi = qiymat.split(',').map(s => Number(s.trim()));

    // Funksiyani chaqiramiz
    const natija = juftlarniBolish(sonlarMassivi);

    // Natijani ekranga chiqaramiz
    if (natija.length > 0) {
        resultElement.innerText = `[${natija.join(', ')}]`;
    } else {
        resultElement.innerText = "Juft sonlar topilmadi!";
    }
}