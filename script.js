
// =========================================================================
// PLAYGROUND 2: NIVELL INTERMEDI (7 TASQUES)
// =========================================================================


// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================


// TASCA 1: Calculadora d'IMC amb semàfor visual

btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {

    let pes = Number(inT1Pes.value);
    let alcada = Number(inT1Alcada.value);

    let imc = pes / (alcada * alcada);

    outT1.textContent = imc.toFixed(2);

    if (imc < 18.5 || imc > 25) {
        outT1.classList.add("alerta-activa");
    } else {
        outT1.classList.remove("alerta-activa");
    }

}


// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)

let persones = 0;

btnT2Entrar.addEventListener('click', entrarTasca2);
btnT2Sortir.addEventListener('click', sortirTasca2);

function entrarTasca2() {

    if (persones < 5) {
        persones++;
    }

    actualitzarTasca2();

}

function sortirTasca2() {

    if (persones > 0) {
        persones--;
    }

    actualitzarTasca2();

}

function actualitzarTasca2() {

    if (persones == 5) {
        outT2.textContent = "AFORAMENT COMPLET";
        outT2.classList.add("alerta-activa");
    } else {
        outT2.textContent = "Persones dins: " + persones + " / 5";
        outT2.classList.remove("alerta-activa");
    }

}


// TASCA 3: Validador de fortalesa de contrasenya

btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {

    let password = inT3.value;

    if (password.length < 6) {

        outT3.textContent = "Dèbil";
        outT3.style.backgroundColor = "#fee2e2";

    } else if (password.length <= 10) {

        outT3.textContent = "Mitjana";
        outT3.style.backgroundColor = "#fef08a";

    } else {

        outT3.textContent = "Forta";
        outT3.style.backgroundColor = "#dcfce7";

    }

}


// TASCA 4: Calculadora de descompte en botiga

btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {

    let importCompra = Number(inT4Import.value);
    let codi = inT4Codi.value.toUpperCase().trim();

    let descompte = 0;

    let condicioImport = importCompra > 50;
    let condicioCodi = codi == "PROMO10";

    if (condicioImport && condicioCodi) {
        descompte = 20;
    } else if (condicioImport || condicioCodi) {
        descompte = 10;
    }

    let total = importCompra - (importCompra * descompte / 100);

    outT4.textContent = "Preu final: " + total.toFixed(2) + " €";

}



// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================


// TASCA 5: Suma només dels números parells fins a N

btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {

    let numero = Number(inT5.value);
    let suma = 0;

    for (let i = 1; i <= numero; i++) {

        if (i % 2 == 0) {
            suma = suma + i;
        }

    }

    outT5.textContent = suma;

}


// TASCA 6: Taula de multiplicar amb destacat

btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {

    let numero = Number(inT6.value);
    let resultat = "";

    for (let i = 1; i <= 10; i++) {

        let res = numero * i;

        if (res % 5 === 0) {
            resultat += numero + " x " + i + " = " + res + " ⭐<br>";
        } else {
            resultat += numero + " x " + i + " = " + res + "<br>";
        }

    }

    outT6.innerHTML = resultat;

}



// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================


// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents

const numeroSecret = Math.floor(Math.random() * 10) + 1;
let intents = 0;

btnT7.addEventListener('click', executarTasca7);

function executarTasca7() {

    let numero = Number(inT7.value);

    if (numero < 1 || numero > 10 || numero == 0) {
        outT7.textContent = "Introdueix un número de l'1 al 10";
        return;
    }

    intents++;

    if (numero == numeroSecret) {

        outT7.textContent = "Correcte! Has encertat!";
        btnT7.disabled = true;

    } else if (intents == 3) {

        outT7.textContent = "Has esgotat els 3 intents. El número era " + numeroSecret;
        btnT7.disabled = true;

    } else if (numero < numeroSecret) {

        outT7.textContent = "El número secret és més alt. Intents: " + intents;

    } else {

        outT7.textContent = "El número secret és més baix. Intents: " + intents;

    }

}
