let amountInFigures = document.getElementById('amount'); 
let display = document.getElementById('display'); 
let inputValue; //this will use the capture groups to register the amount as the user has input them. 
let negative_positive; 
let transformedValue ; 


function prevent(){
    //let only numbers and signs to be the only possible entries. 

    amountInFigures.value = amountInFigures.value.replace( /[^0-9 ,\.+-]/g, "").replace(/[ ,\.]{2,}/g , (match) => match[0]).replace(/(?!^)[+\-]/g, ''); 
}



function validate(){
//let's also validate what the client has entered when the cursor leaves the input field.
    let regex = /^([+-])?(\d+|\d{1,3}(?:[ ,\.]\d{3})+)([ ,\.]\d{1,2})?$/;

    if (!regex.test(amountInFigures.value)){
        alert("I can't recognize this format, I expect amounts in multiples of 1,000,000 or 1,000.00");

        amountInFigures.value = ''; 
        display.innerHTML =''; 
    }
    else {
       let result = amountInFigures.value.match(regex); 
       
       inputValue =  result[2].replace(/[ ,\.]/g,'+'); 
       negative_positive = result[1] == '-' ? 'Negative':''; 

       
    }

}

function grasp(){

    //this is an event listener, anytime the button is clicked, it checks what is in the input and translates it. 

    if (inputValue.length > 12) {

        transformedValue = 'Trillions';
    }

    else if (inputValue.length > 9) {
        transformedValue = 'Billions';

    }

    else if (inputValue.length > 6) {
        transformedValue = 'Millions';

    }


    else if (inputValue.length > 3) {
        transformedValue = 'Thousands';

    }

    else {
        transformedValue = 'Units'; 
    }
    
 
    console.log(transformedValue);

    display.innerHTML = transformedValue ? transformedValue : `We are working on the translation of ${negative_positive}${inputValue}`; 

}



