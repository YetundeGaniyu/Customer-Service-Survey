// Customer Feedback Survey
//Using function declaration, array, loop, logical operators and type conversion 

// Function to start the feedback process
function collectFeedback() {
    // Declare an empty array to store feedback entries
    let feedbackList = [];

    // Ask the customer if ready to take the survey
    let ready = prompt("Are you ready to proceed with the survey? (yes/no)").toLowerCase();

    if (ready !== "yes") {
        alert("Survey cancelled. Thank you!");
        return; // Exit if not ready
    }

    // Collect one feedback entry
    let name = prompt("Enter your name:");

    // Ensure name is not empty
    if (!name) {
        alert("Name cannot be empty. Survey cancelled.");
        return;
    }

    // Collect textual feedback
    let comment = prompt(`Please enter your overall feedback, ${name}:`);

    // Ask the 5 rating questions and store responses
    let ratings = [];

    // Questions array
    const questions = [
        "How would you rate your overall satisfaction with our service?",
        "How well did our service meet your needs and expectations?",
        "How likely are you to recommend our company to a friend or colleague?",
        "How satisfied were you with the quality of the customer support you received?",
        "How responsive were we to your questions or concerns?"
    ];

    // Loop through the questions
    for (let q = 0; q < questions.length; q++) {
        let score = Number(prompt(`${questions[q]} (Rate 1 - 5)`));

        // Validate the score (must be a number between 1 and 5)
        if (isNaN(score) || score < 1 || score > 5) {
            alert("Invalid rating. Please enter a number between 1 and 5.");
            score = 0; // Set to 0 if invalid
        }

        ratings.push(score); // Store each rating in the array
    }

    // Store the feedback entry as an object
    feedbackList.push({
        customer: name,
        comment: comment || "No additional comment.",
        ratings: ratings
    });

    // Display all collected feedback - function
    displayFeedback(feedbackList);
}

// Function to display all feedback
function displayFeedback(feedbacks) {
    if (feedbacks.length === 0) {
        console.log("No valid feedback collected.");
    } else {
        console.log("Customer Feedback Summary");
        console.log("==========================\n");

        // Questions to show with ratings
        const questions = [
            "Overall satisfaction",
            "Meeting needs & expectations",
            "Likelihood to recommend",
            "Customer support satisfaction",
            "Responsiveness to concerns"
        ];

        // Loop through each feedback
        for (let i = 0; i < feedbacks.length; i++) {
            const entry = feedbacks[i];
            console.log(`${i + 1}. ${entry.customer}`);
            console.log(`   Feedback: "${entry.comment}"`);

            // Show each rating with its corresponding question
            for (let r = 0; r < entry.ratings.length; r++) {
                console.log(`   ${questions[r]}: ${entry.ratings[r]}/5`);
            }
            console.log("--------------------------------------");
        }
    }
}

// Start the program
collectFeedback();
