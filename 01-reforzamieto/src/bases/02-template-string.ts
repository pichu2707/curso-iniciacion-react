// Template strings (plantillas literales): cadenas delimitadas por comillas
// invertidas (`) que permiten interpolar variables y saltos de línea reales.

// Las comillas dobles delimitan la cadena, por eso el apóstrofe de O'neil
// no rompe nada. Si usáramos comillas simples habría que escaparlo: 'O\'neil'.
const firstName = "Javi";
const lastName = "Lázaro";

const americanLastName = "O'neil";

console.log(firstName + " " + americanLastName);

// Concatenación clásica con el operador +: hay que ir "pegando" a mano
// cada espacio y cada signo, lo que se vuelve ilegible en cuanto crece.
console.log(firstName + " " + lastName + ":");

// Misma idea con template string:
// - ${...} interpola el valor de la expresión dentro de la cadena.
// - El salto de línea del código se conserva tal cual en la salida.
// - Las comillas dobles internas no necesitan escape, porque el delimitador
//   de la cadena es la comilla invertida.
const fullName = `Javi Lázaro que también puedo poner el nombre
de la siguiente manera ${firstName} ${lastName} "aprendiendo a programar"`;

console.log(fullName);
