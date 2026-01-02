function addRecommendation() {
    // Get the message from the input box
    let message = document.getElementById("rec-input").value;

    // Name to append
    const name = "Girish Kumar Sahu";

    // Check if the message is not empty
    if (message.trim() !== "") {
        console.log("New recommendation added");

        // Task 9: Show a popup confirmation message
        window.alert(`Thank you, ${name}, for leaving a recommendation!`);

        // Task 7: Add the recommendation to the existing list visible on screen
        let recommendationList = document.getElementById("rec-list");
        
        // Create a new div element
        let newRecommendation = document.createElement("div");
        newRecommendation.classList.add("recommendation-card");

        // Add the recommendation text, along with the name
        newRecommendation.innerText = `"${message}" - ${name}`;

        // Append to the list
        recommendationList.appendChild(newRecommendation);

        // Clear the text box
        document.getElementById("rec-input").value = "";
    } else {
        alert("Please enter a message!");
    }
}
