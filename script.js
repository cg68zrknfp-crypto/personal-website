document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Saleh Shahbazli's Website!");

    let experiencePoints = 0;

    const pointsButton = document.getElementById("pointsButton");
    const pointsDisplay = document.getElementById("pointsDisplay");
    const achievementMessage = document.getElementById("achievementMessage");

    if (pointsButton && pointsDisplay) {

        pointsButton.addEventListener("click", function () {

            experiencePoints += 10;

            pointsDisplay.textContent = experiencePoints + " XP";

            if (experiencePoints >= 50) {
                achievementMessage.textContent = "🏆 Skill Master - 50 XP";
            } 
            else if (experiencePoints >= 30) {
                achievementMessage.textContent = "🚀 Fast Learner - 30 XP";
            } 
            else if (experiencePoints >= 10) {
                achievementMessage.textContent = "⭐ Beginner - 10 XP";
            }

        });

    }

});