//id dabušana
const PI =3.14;
const inputFilde =  document.getElementById("garums");
const calcButton = document.getElementById("spiest");
const outputconteiner = document.getElementById("output");

//addeventlisener un funkciju
calcButton.addEventListener("click",lisener);
function lisener(){
    let radius = inputFilde.value;
    let area = PI * radius * radius;
    let circum = 2 * PI * radius
    outputconteiner.innerHTML = `laukums: ${area}; r.l garums: ${circum}`;
};