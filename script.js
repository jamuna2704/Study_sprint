```javascript
// ======================================================
// STUDYSPRINT AI - SCRIPT.JS
// ======================================================


// ======================================================
// MOTIVATIONAL QUOTES
// ======================================================

const quotes = [
    "Small progress every day adds up to big results.",
    "Build projects. Stay consistent. Trust the process.",
    "The expert in anything was once a beginner.",
    "Discipline will take you where motivation cannot.",
    "Become 1% better every single day.",
    "Dream big. Start small. Stay consistent.",
    "Your future self will thank you."
];

const quoteElement = document.getElementById("quote");

if (quoteElement) {
    quoteElement.innerText =
        quotes[Math.floor(Math.random() * quotes.length)];
}


// ======================================================
// LOCAL STORAGE
// ======================================================

let goals = JSON.parse(localStorage.getItem("goals")) || [];


// ======================================================
// GOAL MANAGEMENT MODULE
// ======================================================

function addGoal() {

    const goalInput = document.getElementById("goalInput");

    const goalText = goalInput.value.trim();

    if (goalText === "") {

        alert("Please enter a goal!");

        return;
    }

    goals.push({

        text: goalText,
        completed: false

    });

    goalInput.value = "";

    saveGoals();

    displayGoals();

}


function saveGoals() {

    localStorage.setItem(

        "goals",

        JSON.stringify(goals)

    );

}


function deleteGoal(index) {

    goals.splice(index, 1);

    saveGoals();

    displayGoals();

}


function toggleGoal(index) {

    goals[index].completed =

        !goals[index].completed;


    if (goals[index].completed) {

        updateStreak();

    }

    saveGoals();

    displayGoals();

}


function displayGoals() {

    const container =
        document.getElementById("goalContainer");

    container.innerHTML = "";

    goals.forEach((goal, index) => {

        const card =
            document.createElement("div");


        card.className = goal.completed

            ? "goal-card completed"

            : "goal-card";


        card.innerHTML = `

        <span>${goal.text}</span>

        <div class="goal-buttons">

        <button onclick="toggleGoal(${index})">

        ${goal.completed ? "Undo" : "Done"}

        </button>

        <button onclick="deleteGoal(${index})">

        Delete

        </button>

        </div>

        `;


        container.appendChild(card);

    });


    updateProgress();

}


// ======================================================
// PROGRESS TRACKING MODULE
// ======================================================

function updateProgress() {

    const totalGoals = goals.length;


    const completedGoals =

        goals.filter(goal => goal.completed).length;


    const percentage = totalGoals === 0

        ? 0

        : Math.floor(

            (completedGoals / totalGoals) * 100

        );


    document.getElementById(
        "progressPercentage"
    ).innerText = percentage + "%";


    document.getElementById(
        "progressBar"
    ).style.width = percentage + "%";


    document.getElementById(
        "goalCount"
    ).innerText =

        `${completedGoals}/${totalGoals}`;


    document.getElementById(
        "focusScore"
    ).innerText =

        percentage + "%";


    updateMood(percentage);

    updateInsight(percentage);

    updateWeeklyAnalytics();

}


// ======================================================
// PRODUCTIVITY MODULE
// ======================================================

function updateMood(percentage) {

    const mood =
        document.getElementById("mood");


    if (percentage === 0) {

        mood.innerText =

            "Ready To Learn 🚀";

    }

    else if (percentage <= 25) {

        mood.innerText =

            "Let's Get Started 💪";

    }

    else if (percentage <= 50) {

        mood.innerText =

            "Making Progress 😊";

    }

    else if (percentage <= 75) {

        mood.innerText =

            "Locked In 🔥";

    }

    else if (percentage < 100) {

        mood.innerText =

            "Almost There ⚡";

    }

    else {

        mood.innerText =

            "Mission Accomplished 🏆";

    }

}


function updateInsight(percentage) {

    const insight =
        document.getElementById("insight");


    if (percentage === 0) {

        insight.innerText =

            "Start with one small goal today. Consistency beats motivation.";

    }

    else if (percentage <= 25) {

        insight.innerText =

            "Good beginning! Keep moving forward.";

    }

    else if (percentage <= 50) {

        insight.innerText =

            "You're halfway to becoming more productive today.";

    }

    else if (percentage <= 75) {

        insight.innerText =

            "Great work! Complete a few more goals to finish strong.";

    }

    else if (percentage < 100) {

        insight.innerText =

            "You're almost done. One final push!";

    }

    else {

        insight.innerText =

            "Amazing! You completed every goal today. Keep the momentum going.";

    }

}


// ======================================================
// POMODORO TIMER MODULE
// ======================================================

let time = 1500;

let timerInterval;

let focusSessions =

    Number(localStorage.getItem("sessions")) || 0;


let totalMinutes =

    Number(localStorage.getItem("minutes")) || 0;


document.getElementById("sessions").innerText =
    focusSessions;

document.getElementById("studyMinutes").innerText =
    totalMinutes;


function updateTimerDisplay() {

    const minutes = Math.floor(time / 60);

    const seconds = time % 60;


    document.getElementById("timer").innerText =

        String(minutes).padStart(2, "0")

        + ":"

        + String(seconds).padStart(2, "0");

}


function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        if (time > 0) {

            time--;

            updateTimerDisplay();

        }

        else {

            clearInterval(timerInterval);

            alert(
                "Congratulations! You completed one Focus Session."
            );


            focusSessions++;

            totalMinutes += 25;


            localStorage.setItem(

                "sessions",

                focusSessions

            );


            localStorage.setItem(

                "minutes",

                totalMinutes

            );


            document.getElementById("sessions").innerText =
                focusSessions;

            document.getElementById("studyMinutes").innerText =
                totalMinutes;


            updateWeeklyAnalytics();

            updateStreak();

            resetTimer();

        }

    }, 1000);

}


function pauseTimer() {

    clearInterval(timerInterval);

}


function resetTimer() {

    clearInterval(timerInterval);

    time = 1500;

    updateTimerDisplay();

}


updateTimerDisplay();


// ======================================================
// STUDY STREAK TRACKER
// ======================================================

let streak =

    Number(localStorage.getItem("streak")) || 0;


let longest =

    Number(localStorage.getItem("longest")) || 0;


document.getElementById("currentStreak").innerText =
    streak + " Days";

document.getElementById("longestStreak").innerText =
    longest + " Days";


function updateStreak() {

    const today = new Date().toDateString();


    const lastDate =

        localStorage.getItem("lastStudyDate");


    if (lastDate !== today) {

        streak++;

        localStorage.setItem(

            "streak",

            streak

        );


        localStorage.setItem(

            "lastStudyDate",

            today

        );


        if (streak > longest) {

            longest = streak;

            localStorage.setItem(

                "longest",

                longest

            );

        }

    }


    document.getElementById("currentStreak").innerText =
        streak + " Days";


    document.getElementById("longestStreak").innerText =
        longest + " Days";

}


// ======================================================
// WEEKLY ANALYTICS
// ======================================================

function updateWeeklyAnalytics() {

    const completedGoals =

        goals.filter(

            goal => goal.completed

        ).length;


    const productivity =

        goals.length === 0

            ? 0

            : Math.floor(

                (completedGoals / goals.length) * 100

            );


    document.getElementById(
        "weeklyGoals"
    ).innerText = completedGoals;


    document.getElementById(
        "weeklySessions"
    ).innerText = focusSessions;


    document.getElementById(
        "weeklyHours"
    ).innerText =

        Math.floor(totalMinutes / 60)

        + " Hrs";


    document.getElementById(
        "weeklyProductivity"
    ).innerText =

        productivity + "%";

}


// ======================================================
// INITIALIZE APPLICATION
// ======================================================

displayGoals();

updateWeeklyAnalytics();

updateTimerDisplay();

```
