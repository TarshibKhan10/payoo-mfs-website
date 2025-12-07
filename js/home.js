document.getElementById('btn-add-money')
    .addEventListener('click', function (event) {
        event.preventDefault();

        const addMoney = getInputFieldValueById('input-add-money');
        const pinNumber = getInputFieldValueById('input-pin-number');

        if(isNaN(addMoney)){
            alert('Failed to add money');
            return;
        }
        
        // wrong way to verify. do not try it at your serious website
        if(pinNumber === 1234){
            const balance = getTextFieldValueById('account-balance');
            const newBalance = balance + addMoney;

            document.getElementById('account-balance').innerText = newBalance;
           
            if(isNaN(addMoney))
            {
              alert('Failed to add Money' );
              return;
            }
            // add to transaction history
    
             const div = document.createElement('div');
            div.classList.add('bg-green-600');
            div.innerHTML = `
                <h4 class="text-2xl font-bold">Add Money</h4>
                <p>${addMoney} withdraw. New Balance ${newBalance}</p>
            `

            document.getElementById('transaction-container').appendChild(div);
        }
        else{
            alert('Failed to add the money.')
        }

    })