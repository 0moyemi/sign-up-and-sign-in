window.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        signUp()
    }
}) 


let usersArray = JSON.parse(localStorage.getItem('users')) || [];

function signUp() {
    const userFirstName = firstName.value;
    const userLastName = lastName.value;
    const userEmail = eMail.value;
    const userPassword = passWord.value;

    if (userFirstName.trim() === '' || userLastName.trim() === '' || userEmail.trim() === '' || userPassword.trim() === '') {
        alert("This input cannot be left empty.")
    } else {
        const usersObject = { userFirstName, userLastName, userEmail, userPassword }
        const existingUser = usersArray.find(user => user.userEmail === usersObject.userEmail)

        if (existingUser) {
            alert("User already exists. Enter a new e-mail.")
        } else {
            signInButton.innerText = 'signing up...'
            usersArray.push(usersObject)
            localStorage.setItem("users", JSON.stringify(usersArray))

            setTimeout(() => {
                window.location.href = 'signin.html'
            }, 1500)
        }
    }
}