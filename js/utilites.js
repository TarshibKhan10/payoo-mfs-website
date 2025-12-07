
function getInputFieldValueById(id){
    const inputValue = document.getElementById(id).value;
    const inputnumber = parseFloat(inputValue);
    return inputnumber;
}

function getTextFieldValueById(id){
    const textvalue = document.getElementById(id).innerText;
    const textnumber = parseFloat(textvalue);
    return textnumber;
}

//amra eki function bar bar resuse korar jonno utilities e function likhe rakhi

function showSectionById(id){
    document.getElementById('add-money-form').classList.add('hidden');
    document.getElementById('cash-out-form').classList.add('hidden');
    document.getElementById('transaction-section').classList.add('hidden');

    document.getElementById(id).classList.remove('hidden');
}