window.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        signIn()
    }
})

let usersArray = JSON.parse(localStorage.getItem('users')) || [];

function signIn() {
    const userEmail = eMail.value;
    const userPassword = passWord.value;

    if (userEmail.trim() === '' || userPassword.trim() === '') {
        alert("Input cannot be empty.")
    } else {
        const userObject = { userEmail, userPassword }
        const foundUser = usersArray.find(signedIN => signedIN.userEmail === userObject.userEmail && signedIN.userPassword === userObject.userPassword)

        if (!foundUser) {
            alert("Invalid credentials.")
        } else {
            signInButton.innerText = "loading..."
            localStorage.setItem('currentUser', JSON.stringify(foundUser))
            setTimeout(() => {
                window.location.href = 'dashboard.html'
            }, 1500);
        }
    }
}