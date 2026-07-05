document.addEventListener('DOMContentLoaded', () => {

  // --- Theme Toggle ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
  } else {
    document.body.removeAttribute('data-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });

  // --- Questions Database (15 sample questions) ---
  const questionsDatabase = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyperlinks and Text Markup Language",
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyper Text Markdown Language"
      ],
      correctAnswer: "Hyper Text Markup Language"
    },
    {
      question: "Which HTML element is used to define the title of a document?",
      options: ["<meta>", "<head>", "<title>", "<header>"],
      correctAnswer: "<title>"
    },
    {
      question: "Which CSS property is used to change the background color?",
      options: ["color", "bg-color", "background-color", "background-image"],
      correctAnswer: "background-color"
    },
    {
      question: "Which CSS property controls the size of text?",
      options: ["font-style", "text-size", "font-size", "text-style"],
      correctAnswer: "font-size"
    },
    {
      question: "Which HTML tag is used to define an internal style sheet?",
      options: ["<css>", "<script>", "<style>", "<link>"],
      correctAnswer: "<style>"
    },
    {
      question: "Which HTML attribute is used to define inline styles?",
      options: ["class", "styles", "font", "style"],
      correctAnswer: "style"
    },
    {
      question: "Which sign/operator is used to assign a value to a variable in JavaScript?",
      options: ["=", "==", "===", "=>"],
      correctAnswer: "="
    },
    {
      question: "How do you write 'Hello World' in an alert box in JavaScript?",
      options: [
        "msg('Hello World');",
        "alertBox('Hello World');",
        "alert('Hello World');",
        "console.log('Hello World');"
      ],
      correctAnswer: "alert('Hello World');"
    },
    {
      question: "How do you define a function in JavaScript?",
      options: [
        "function:myFunction()",
        "function myFunction()",
        "def myFunction()",
        "function = myFunction()"
      ],
      correctAnswer: "function myFunction()"
    },
    {
      question: "How do you write a conditional IF statement in JavaScript?",
      options: [
        "if i = 5 then",
        "if (i == 5)",
        "if i == 5 then",
        "if i = 5"
      ],
      correctAnswer: "if (i == 5)"
    },
    {
      question: "Is JavaScript case-sensitive?",
      options: ["Yes", "No", "Only for variable names", "Only for functions"],
      correctAnswer: "Yes"
    },
    {
      question: "How do you insert a comment in an HTML file?",
      options: [
        "// this is a comment",
        "/* this is a comment */",
        "<!-- this is a comment -->",
        "' this is a comment"
      ],
      correctAnswer: "<!-- this is a comment -->"
    },
    {
      question: "Which CSS property is used to make text bold?",
      options: ["font-weight", "font-style", "text-bold", "font-width"],
      correctAnswer: "font-weight"
    },
    {
      question: "Which keyword is NOT used to declare a variable in JavaScript?",
      options: ["var", "let", "const", "define"],
      correctAnswer: "define"
    },
    {
      question: "Which HTML tag is used to create a hyperlink?",
      options: ["<link>", "<a>", "<href>", "<url>"],
      correctAnswer: "<a>"
    }
  ];

  // --- DOM Elements ---
  const screenStart = document.getElementById('screen-start');
  const screenQuiz = document.getElementById('screen-quiz');
  const screenResult = document.getElementById('screen-result');

  const btnStart = document.getElementById('btn-start');
  const btnNext = document.getElementById('btn-next');
  const btnRestart = document.getElementById('btn-restart');

  const questionCounter = document.getElementById('question-counter');
  const timerSec = document.getElementById('timer-sec');
  const progressBar = document.getElementById('progress-bar');
  const questionText = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options-container');

  const scoreCorrect = document.getElementById('score-correct');
  const scoreTotal = document.getElementById('score-total');
  const scoreFeedback = document.getElementById('score-feedback');
  
  const statPct = document.getElementById('stat-pct');
  const statCorrect = document.getElementById('stat-correct');
  const statWrong = document.getElementById('stat-wrong');
  const summaryList = document.getElementById('summary-list');

  // --- Quiz State Variables ---
  let quizQuestions = []; // Shuffled questions list
  let activeIndex = 0;
  let score = 0;
  let timerInterval = null;
  let timeLeft = 15;
  let userResponses = []; // Logs user answers for final review

  // --- Shuffling Function (Fisher-Yates) ---
  function shuffleArray(array) {
    const arrCopy = [...array];
    for (let i = arrCopy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arrCopy[i], arrCopy[j]] = [arrCopy[j], arrCopy[i]];
    }
    return arrCopy;
  }

  // --- Game Flows ---

  function startQuiz() {
    // Shuffle all questions
    quizQuestions = shuffleArray(questionsDatabase);
    activeIndex = 0;
    score = 0;
    userResponses = [];

    // Switch Screens
    screenStart.classList.add('hidden');
    screenResult.classList.add('hidden');
    screenQuiz.classList.remove('hidden');

    loadQuestion();
  }

  function loadQuestion() {
    // Clear existing timer if any
    clearInterval(timerInterval);
    timeLeft = 15;
    timerSec.textContent = timeLeft;

    // Retrieve active question details
    const currentQ = quizQuestions[activeIndex];
    
    // Shuffle the options of this specific question
    const shuffledOptions = shuffleArray(currentQ.options);

    // Update Counter & Progress Bar
    questionCounter.textContent = `Question ${activeIndex + 1} of ${quizQuestions.length}`;
    const progressPercent = (activeIndex / quizQuestions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Render Question Text
    questionText.textContent = currentQ.question;

    // Render Option Buttons
    optionsContainer.innerHTML = '';
    shuffledOptions.forEach(optionText => {
      const button = document.createElement('button');
      button.className = 'option-btn';
      button.textContent = optionText;
      button.addEventListener('click', () => selectOption(button, optionText, currentQ));
      optionsContainer.appendChild(button);
    });

    // Disable Next Button
    btnNext.disabled = true;

    // Start Timer Interval
    timerInterval = setInterval(() => {
      timeLeft--;
      timerSec.textContent = timeLeft;
      
      if (timeLeft <= 0) {
        handleTimeOut(currentQ);
      }
    }, 1000);
  }

  function selectOption(selectedButton, chosenText, currentQuestion) {
    // Stop Timer
    clearInterval(timerInterval);

    // Disable all option buttons immediately
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => btn.disabled = true);

    const isCorrect = (chosenText === currentQuestion.correctAnswer);
    
    if (isCorrect) {
      selectedButton.classList.add('correct');
      score++;
    } else {
      selectedButton.classList.add('wrong');
      
      // Highlight the correct answer in green for guidance
      optionButtons.forEach(btn => {
        if (btn.textContent === currentQuestion.correctAnswer) {
          btn.classList.add('correct');
        }
      });
    }

    // Save response details
    userResponses.push({
      question: currentQuestion.question,
      userAnswer: chosenText,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect: isCorrect
    });

    // Enable Next Button
    btnNext.disabled = false;
  }

  function handleTimeOut(currentQuestion) {
    clearInterval(timerInterval);

    // Disable options
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => {
      btn.disabled = true;
      // Highlight correct answer in green
      if (btn.textContent === currentQuestion.correctAnswer) {
        btn.classList.add('correct');
      }
    });

    // Log timed-out response
    userResponses.push({
      question: currentQuestion.question,
      userAnswer: "[Time Out]",
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect: false
    });

    // Enable Next Button
    btnNext.disabled = false;
  }

  function nextQuestion() {
    activeIndex++;
    
    if (activeIndex < quizQuestions.length) {
      loadQuestion();
    } else {
      // Completed last question, show scores
      showResults();
    }
  }

  function showResults() {
    // Stop any active timer
    clearInterval(timerInterval);

    // Switch Screens
    screenQuiz.classList.add('hidden');
    screenResult.classList.remove('hidden');

    // Update Scores Display
    scoreCorrect.textContent = score;
    scoreTotal.textContent = quizQuestions.length;
    
    const percentage = Math.round((score / quizQuestions.length) * 100);
    statPct.textContent = `${percentage}%`;
    statCorrect.textContent = score;
    statWrong.textContent = quizQuestions.length - score;

    // Feedback summary text based on score
    if (percentage === 100) {
      scoreFeedback.textContent = "Perfect score! Outstanding work!";
    } else if (percentage >= 80) {
      scoreFeedback.textContent = "Excellent work! You have strong core concepts.";
    } else if (percentage >= 50) {
      scoreFeedback.textContent = "Good job! Review the incorrect answers to keep growing.";
    } else {
      scoreFeedback.textContent = "Keep practicing! Review details below and try again.";
    }

    // Render detailed results review cards
    summaryList.innerHTML = '';
    userResponses.forEach((resp, i) => {
      const summaryItem = document.createElement('div');
      summaryItem.className = `summary-item ${resp.isCorrect ? 'correct' : 'wrong'}`;

      summaryItem.innerHTML = `
        <div class="summary-q">${i + 1}. ${resp.question}</div>
        <div class="summary-a">Your Answer: <span style="color: ${resp.isCorrect ? 'var(--correct-color)' : 'var(--wrong-color)'}">${resp.userAnswer}</span></div>
        ${!resp.isCorrect ? `<div class="summary-a">Correct Answer: <span style="color: var(--correct-color)">${resp.correctAnswer}</span></div>` : ''}
      `;
      
      summaryList.appendChild(summaryItem);
    });
  }

  // --- Click Event Listeners ---
  btnStart.addEventListener('click', startQuiz);
  btnNext.addEventListener('click', nextQuestion);
  btnRestart.addEventListener('click', startQuiz);

});
