
document.getElementById('button-login')
.addEventListener('click',function(event){

    event.preventDefault();
    console.log('login button clicked');

// form e kisu likhe login chap dile default behaviour hoy
// tai preventdefault() use hoy ar event ta holo browser ekta default parameter
//dey

const phoneNumber = document.getElementById('phone-number').value;
const pinNumber = document.getElementById('pin-number').value;
// console.log(phoneNumber,pinNumber);

if(phoneNumber=='5' && pinNumber=='1234')
{
    console.log('you are logged in');
    window.location.href='/home.html';
}
else{
  alert('wrong number or pin');   
}

})