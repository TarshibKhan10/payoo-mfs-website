
document.getElementById('btn-cash-out').addEventListener('click',function(event){
   
      event.preventDefault();
      // const cashoutadd= document.getElementById('input-cash-out').value;
      //  const cashpin = document.getElementById('cash-out-pin').value;
      const cashoutadd = getInputFieldValueById('input-cash-out');
      const cashpin = getInputFieldValueById('cash-out-pin');

        if (isNaN(cashoutadd)) {
        alert('Please enter a valid amount');
        return;
      }
      if(cashpin==1234)
      {
        // const balanceText = document.getElementById('account-balance').innerText;
          const balance = getTextFieldValueById('account-balance');

        // const cashoutNumber = parseFloat(cashoutadd);
      // const balanceNumber = parseFloat(balanceText);

        if(cashoutadd > balance){
                alert('You do not have enough money to cash out');
                return;
            }

      const newBalance =  balance-cashoutadd;
      document.getElementById('account-balance').innerText = newBalance;

      console.log('New balance:', newBalance);
        const div = document.createElement('div');
            div.classList.add('bg-yellow-300');
            div.innerHTML = `
                <h4 class="text-2xl font-bold">Cash Out</h4>
                <p>${cashoutadd} withdraw. New Balance ${newBalance}</p>
            `

            document.getElementById('transaction-container').appendChild(div);

      }
});