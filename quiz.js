const levels = [
    // ----------------- LEVEL 1 -----------------
    {
        levelName: "Level 1: Help the Farmer",
        questions: [
            { q: "2 + 3 = ?", options: ["4","5","6"], answer: "5", story: "Bridge will build if correct!" },
            { q: "Plant needs ___ to grow?", options: ["Water","Oil","Plastic"], answer: "Water", story: "Plant grows if correct!" },
            { q: "5 - 2 = ?", options: ["2","3","4"], answer: "3", story: "Path clears!" },
            { q: "3 x 2 = ?", options: ["5","6","7"], answer: "6", story: "Cart moves!" },
            { q: "Which gas do humans breathe?", options: ["Oxygen","Carbon Dioxide","Nitrogen"], answer: "Oxygen", story: "Breath easier!" },
            { q: "7 + 8 = ?", options: ["14","15","16"], answer: "15", story: "Road opens!" },
            { q: "10 ÷ 2 = ?", options: ["4","5","6"], answer: "5", story: "River crossing safe!" },
            { q: "Synonym of 'Happy'?", options: ["Sad","Joyful","Angry"], answer: "Joyful", story: "Farmer smiles!" },
            { q: "Antonym of 'Hot'?", options: ["Warm","Cold","Boiling"], answer: "Cold", story: "Ice blocks removed!" },
            { q: "5 x 5 = ?", options: ["20","25","30"], answer: "25", story: "Cart moves forward!" },
            { q: "12 ÷ 3 = ?", options: ["3","4","5"], answer: "4", story: "Bridge completes!" },
            { q: "8 - 3 = ?", options: ["4","5","6"], answer: "5", story: "Path safe!" },
            { q: "Which animal lays eggs?", options: ["Dog","Hen","Cow"], answer: "Hen", story: "Collect eggs!" },
            { q: "Water freezes at ___°C?", options: ["0","100","50"], answer: "0", story: "Ice forms!" },
            { q: "Sun rises in the ___?", options: ["East","West","North"], answer: "East", story: "Farmer wakes up!" },
            { q: "Which is primary color?", options: ["Red","Green","Purple"], answer: "Red", story: "Paint barn!" },
            { q: "7 x 3 = ?", options: ["20","21","22"], answer: "21", story: "Cart moves!" },
            { q: "10 - 7 = ?", options: ["2","3","4"], answer: "3", story: "River crossing safe!" },
            { q: "12 + 6 = ?", options: ["18","17","19"], answer: "18", story: "Collect fruits!" },
            { q: "Which planet is Red Planet?", options: ["Mars","Venus","Jupiter"], answer: "Mars", story: "Astronomy lesson!" }
        ]
    },

    // ----------------- LEVEL 2 (Image Recognition) -----------------
    {
        levelName: "Level 2: Recognize the Object (Image Quiz)",
        questions: [
            { q: "Which fruit is this?", story: "Pick the correct fruit!", options:[{img:"images/level2/apple.jpg", value:"Apple"}, {img:"images/level2/banana.jpg", value:"Banana"}, {img:"images/level2/orange.jpg", value:"Orange"}], answer:"Banana"},
            { q: "Which animal is shown?", story: "Identify the animal!", options:[{img:"images/level2/lion.jpg", value:"Lion"}, {img:"images/level2/tiger.jpg", value:"Tiger"}, {img:"images/level2/elephant.jpg", value:"Elephant"}], answer:"Tiger"},
            { q: "Identify the vehicle", story: "Choose the correct vehicle!", options:[{img:"images/level2/bike.jpg", value:"Bike"}, {img:"images/level2/tractor.jpg", value:"Tractor"}, {img:"images/level2/car.jpg", value:"Car"}], answer:"Tractor"},
            { q: "Which fruit is shown?", story: "Pick the correct fruit!", options:[{img:"images/level2/mango.jpg", value:"Mango"}, {img:"images/level2/papaya.jpg", value:"Papaya"}, {img:"images/level2/guava.jpg", value:"Guava"}], answer:"Mango"},
            { q: "Which animal is shown?", story: "Identify the animal!", options:[{img:"images/level2/cow.jpg", value:"Cow"}, {img:"images/level2/goat.jpg", value:"Goat"}, {img:"images/level2/sheep.jpg", value:"Sheep"}], answer:"Cow"},
            { q: "Identify the tool", story: "Pick the correct tool!", options:[{img:"images/level2/hammer.jpg", value:"Hammer"}, {img:"images/level2/screwdriver.jpg", value:"Screwdriver"}, {img:"images/level2/axe.jpg", value:"Axe"}], answer:"Axe"},
            { q: "Pick the vegetable", story: "Select correct vegetable!", options:[{img:"images/level2/tomato.jpg", value:"Tomato"}, {img:"images/level2/potato.jpg", value:"Potato"}, {img:"images/level2/onion.jpg", value:"Onion"}], answer:"Potato"},
            { q: "Which fruit?", story: "Pick the correct fruit!", options:[{img:"images/level2/grapes.jpg", value:"Grapes"}, {img:"images/level2/melon.jpg", value:"Melon"}, {img:"images/level2/banana.jpg", value:"Banana"}], answer:"Grapes"},
            { q: "Identify the animal", story: "Select correct animal!", options:[{img:"images/level2/monkey.jpg", value:"Monkey"}, {img:"images/level2/elephant.jpg", value:"Elephant"}, {img:"images/level2/tiger.jpg", value:"Tiger"}], answer:"Elephant"},
            { q: "Which fruit is shown?", story: "Pick the correct fruit!", options:[{img:"images/level2/orange2.jpg", value:"Orange"}, {img:"images/level2/apple2.jpg", value:"Apple"}, {img:"images/level2/mango2.jpg", value:"Mango"}], answer:"Apple"},
            // ... continue until 20 questions with different images
        ]
    },

    // ----------------- LEVEL 3 (Puzzle Image Recognition) -----------------
    {
        levelName: "Level 3: Puzzle Recognition",
        questions: [
            { q:"Identify the object from puzzle", story:"Unscramble the image to recognize!", options:[{img:"images/level3/puzzle1.jpg", value:"Tree"}, {img:"images/level3/puzzle2.jpg", value:"Car"}, {img:"images/level3/puzzle3.jpg", value:"House"}], answer:"Tree"},
            { q:"Identify the object from puzzle", story:"Unscramble the image to recognize!", options:[{img:"images/level3/puzzle4.jpg", value:"Apple"}, {img:"images/level3/puzzle5.jpg", value:"Banana"}, {img:"images/level3/puzzle6.jpg", value:"Orange"}], answer:"Apple"},
            { q:"Identify the object from puzzle", story:"Unscramble the image to recognize!", options:[{img:"images/level3/puzzle7.jpg", value:"Lion"}, {img:"images/level3/puzzle8.jpg", value:"Tiger"}, {img:"images/level3/puzzle9.jpg", value:"Elephant"}], answer:"Tiger"},
            // ... continue until 20 puzzle questions
        ]
    }
];

let currentLevel = 0;
let currentQuestion = 0;
let score = 0;
let coins = 0;
let leaderboard = [];

function showQuestion() {
    const container = document.getElementById("quiz-container");
    const storyDiv = document.getElementById("story");
    const rewardsDiv = document.getElementById("rewards");

    if(currentLevel < levels.length){
        const level = levels[currentLevel];
        const q = level.questions[currentQuestion];

        storyDiv.innerHTML = `<h2>${level.levelName}</h2><p>${q.story}</p>`;

        if(q.options[0].img){ 
            container.innerHTML = `<h3>${q.q}</h3>` +
                q.options.map(opt => 
                    `<img src="${opt.img}" onclick="checkAnswer('${opt.value}')" 
                     style="width:120px; height:120px; margin:10px; cursor:pointer; border:2px solid #3498db; border-radius:10px;">`
                ).join('') +
                `<div id="feedback" style="margin-top:15px; font-size:1.2em;"></div>`;
        } else {
            container.innerHTML = `<h3>${q.q}</h3>` +
                q.options.map(opt => `<button onclick="checkAnswer('${opt}')">${opt}</button>`).join('') +
                `<div id="feedback" style="margin-top:15px; font-size:1.2em;"></div>`;
        }

        rewardsDiv.innerHTML = `Score: ${score} | Coins: ${coins}`;
    } else {
        container.innerHTML = `<h2>🎉 You completed all levels!</h2><p>Final Score: ${score}</p>`;
        storyDiv.innerHTML = "🏆 EduQuest Adventure Completed!";
        updateLeaderboard("You", score);
    }
}

function checkAnswer(option){
    const feedback = document.getElementById("feedback");
    const level = levels[currentLevel];
    const correctAnswer = level.questions[currentQuestion].answer;

    if(option === correctAnswer){
        score++;
        coins += 10;
        feedback.innerHTML = "✅ Correct!";
        feedback.style.color = "green";
    } else {
        feedback.innerHTML = `❌ Wrong! Correct answer: ${correctAnswer}`;
        feedback.style.color = "red";
    }

    setTimeout(() => {
        currentQuestion++;
        if(currentQuestion >= level.questions.length){
            currentLevel++;
            currentQuestion = 0;
        }
        showQuestion();
    }, 1000);
}

function updateLeaderboard(name, score){
    leaderboard.push({name, score});
    leaderboard.sort((a,b) => b.score - a.score);
    const list = document.getElementById("leaderboard-list");
    list.innerHTML = leaderboard.map(item => `<li>${item.name}: ${item.score}</li>`).join('');
}

showQuestion();
