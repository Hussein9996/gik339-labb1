// Uppgift 2 – Variabler och scope

console.log("Före blocket, var:", labbPoang);
console.log("Före blocket, let:", typeof antalForsok);
console.log("Före blocket, const:", typeof maxPoang);

{
  var labbPoang = 8;
  let antalForsok = 2;
  const maxPoang = 10;

  console.log("Inuti blocket, var:", labbPoang);
  console.log("Inuti blocket, let:", antalForsok);
  console.log("Inuti blocket, const:", maxPoang);
}

console.log("Efter blocket, var:", labbPoang);
console.log("Efter blocket, let:", typeof antalForsok);
console.log("Efter blocket, const:", typeof maxPoang);

/*
Reflektion – Uppgift 2

let och const har blockscope. Variablerna är tillgängliga i blocket
där de deklareras. Ett vanligt block begränsar inte en var-variabel.

Före blocket har labbPoang värdet undefined eftersom deklarationen
är tillgänglig redan innan tilldelningen körs. Inuti blocket kan jag
skriva ut alla tre värdena efter att variablerna har fått sina värden.
Efter blocket är labbPoang fortfarande tillgänglig och har värdet 8.

Före och efter blocket ger typeof strängen "undefined" för de två
blockbundna variablerna. Om jag använder deras namn direkt utanför
blocket får jag ett ReferenceError.
*/

// Uppgift 3 – Arrow function för att addera två tal

const add = (num1, num2) => {
  // Uppgift 4 – Jämförelser och specialvärden
  console.log(num1 == 0);
  console.log(num2 === '0');
  console.log(num2 === 0);
  console.log(num1 == NaN);

  console.log(num1 ? "truthy" : "falsy");

  if (
    num1 !== null &&
    num1 !== undefined &&
    num2 !== null &&
    num2 !== undefined &&
    typeof num1 === "number" &&
    typeof num2 === "number" &&
    !Number.isNaN(num1) &&
    !Number.isNaN(num2)
  ) {
    return num1 + num2;
  }
};

/*
Reflektion – Uppgift 3

1. Med let fungerar anropet på samma sätt, men jag kan tilldela
   add ett nytt värde senare. Med const kan jag inte göra det.

2. Så här hade jag skrivit den ursprungliga funktionen som en
   funktionsdeklaration:

   function add(num1, num2) {
     return num1 + num2;
   }

3. return avslutar funktionen och ger tillbaka ett värde till den
   plats där funktionen anropades. Resultatet kan till exempel
   sparas i en variabel eller användas i console.log().
*/

/*
Reflektion – Uppgift 4

1. En ternary operator är ett uttryck som väljer mellan två värden
   utifrån ett villkor. Här väljer den strängen "truthy" eller
   "falsy" utifrån num1. En if-sats styr vilka instruktioner som
   körs, till exempel om funktionen ska returnera summan.

2. == kan omvandla typerna före jämförelsen, så "0" == 0 blir true.
   === jämför utan typomvandling, så "0" === 0 blir false. En
   jämförelse med NaN ger false även om båda sidor är NaN.

3. Jag kontrollerar varje parameter med !== null och !== undefined.
   Med && måste alla delvillkor vara sanna. Jag kontrollerar även
   typen med typeof och utesluter NaN med Number.isNaN. Då går det
   att addera 0 även om 0 ger "falsy" i den ternära operatorn.
*/

// Uppgift 5 – Anropa funktioner

const num1 = 0;
let arg1;
let sum = false;

console.log("Test 1");
console.log("Returvärde:", add(sum, 1));

console.log("Test 2");
console.log("Returvärde:", add("0", 3));

console.log("Test 3");
console.log("Returvärde:", add(3, "num1"));

console.log("Test 4");
sum = add(-5, num1);
console.log("Returvärde:", sum);

console.log("Test 5");
console.log("Returvärde:", add(arg1, 7));

console.log("Test 6");
console.log("Returvärde:", add());

console.log("sum:", sum);
console.log("num1:", num1);

/*
Reflektion – Uppgift 5

1. En variabel är ett namngivet sätt att lagra ett värde.
   En parameter är ett namn i funktionens definition som tar
   emot ett värde vid anropet. Ett argument är ett värde som
   skickas in vid anropet. I add(-5, num1) är argumentens
   värden -5 och 0. De tas emot av parametrarna num1 och num2.

2. Sista utskriften är "num1: 0". Variabeln num1 utanför
   funktionen har värdet 0. Parametern num1 inuti funktionen
   har ett eget scope och får värdet -5 i test 4. Det påverkar
   inte värdet på variabeln utanför funktionen.

3. Genomgång av test 4, add(-5, num1):
   - Parametern num1 får värdet -5 och num2 får värdet 0.
   - num1 == 0 ger false eftersom -5 inte är lika med 0.
   - num2 === "0" ger false eftersom num2 är ett tal.
   - num2 === 0 ger true eftersom num2 är talet 0.
   - num1 == NaN ger false eftersom NaN aldrig är lika
     med något värde, inte ens sig självt.
   - Den ternära operatorn skriver ut "truthy" eftersom
     -5 räknas som sant när det används som villkor.
   - Villkoret i if-satsen är sant eftersom båda värdena
     är tal och inget av dem är null, undefined eller NaN.
   - Funktionen returnerar -5 + 0, alltså -5, som sparas i sum.

   Test 1 returnerar undefined eftersom false är en boolean.
   Test 2 returnerar undefined eftersom "0" är en sträng.
   Test 3 returnerar undefined eftersom "num1" är en sträng.
   Test 5 returnerar undefined eftersom arg1 saknar ett tilldelat värde.
   Test 6 returnerar undefined eftersom båda argumenten saknas.
*/

