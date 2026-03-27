let btn = document.querySelector('#btn');

btn.addEventListener("click", function(event){
    event.preventDefault(); // prevents form from submitting and reloading page

    let fName = document.getElementById('fname').value;
    let lName = document.getElementById('lname').value;
    let email = document.getElementById('email').value;
    let txtArea = document.querySelector('textarea').value;
    document.getElementById('form-layout').reset();// this resets the inputs and everything inside the form layout.

    if(fName === "" || lName === "" || email === "" || txtArea === ""){
        document.querySelector('#result').textContent = "Please enter details to be submitted..";
    }
    else{
        document.querySelector('#result').textContent = "Submitted ✅";
    }

})

