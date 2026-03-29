function generateWelcome() {
    // 1. Grab the values from the input fields
    const name = document.getElementById('firstName').value;
    const job = document.getElementById('role').value;

    // 2. Validation: Check if fields are empty
    if (name === "" || job === "") {
        alert("Error: Please fill in both boxes first!");
        return; // Stop the function here
    }

    // 3. CONCATENATION (Joining strings and variables)
    // We combine text in quotes " " with variables using the + sign
    const message = "Access Granted! \n\nWelcome, " + name + ". Your new rank is: " + job + " at Astra Creative.";

    // 4. Trigger the concatenated alert
    alert(message);
    
    console.log("Joined string: " + message);
}