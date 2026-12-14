let amountInFigures = document.getElementById('amount'); 
let display = document.getElementById('display'); 



function prevent(){
    //let only numbers and signs to be the only possible entries. 

    amountInFigures.value = amountInFigures.value.replace( /[^0-9 .,_]/g, ''); 
}



function validate(){
//let's also validate what the client has entered when the cursor leaves the input field.

    if (!/^(?:\d+|\d{1,3}(?:[,.]\d{3})+)(?:[,\.]\d{1,2})?$/.test(amountInFigures.value)){
        alert("I can't recognize this format, I expect amounts in multiples of 1,000,000 or 1,000.00");

        amountInFigures.value = ''; 
        display.innerHTML =''; 
    }

}

function grasp(){

    //this is an event listener, anytime the button is clicked, it checks what is in the input and translates it. 

    let inputValue = amountInFigures.value ; 
    let transformedValue ; 

    display.innerHTML = transformedValue ? transformedValue : `We are working on the translation of ${inputValue}`; 

}