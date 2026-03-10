const quizQuestions = [
  {
    question: "Which company developed JavaScript?",
    options: {
      a: { text: "Microsoft", correct: false },
      b: { text: "Netscape", correct: true },
      c: { text: "Google", correct: false },
      d: { text: "Apple", correct: false }
    }
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: {
      a: { text: "var", correct: false },
      b: { text: "let", correct: false },
      c: { text: "const", correct: false },
      d: { text: "All of the above", correct: true }
    }
  },
  {
    question: "Which method converts JSON data into a JavaScript object?",
    options: {
      a: { text: "JSON.parse()", correct: true },
      b: { text: "JSON.stringify()", correct: false },
      c: { text: "JSON.convert()", correct: false },
      d: { text: "JSON.toObject()", correct: false }
    }
  },
  {
    question: "Which symbol is used for strict equality comparison in JavaScript?",
    options: {
      a: { text: "=", correct: false },
      b: { text: "==", correct: false },
      c: { text: "===", correct: true },
      d: { text: "!=", correct: false }
    }
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    options: {
      a: { text: "push()", correct: true },
      b: { text: "pop()", correct: false },
      c: { text: "shift()", correct: false },
      d: { text: "unshift()", correct: false }
    }
  },
  {
    question: "Which function is used to select an element by id in the DOM?",
    options: {
      a: { text: "getElementByClass()", correct: false },
      b: { text: "querySelectorAll()", correct: false },
      c: { text: "getElementById()", correct: true },
      d: { text: "selectElement()", correct: false }
    }
  },
  {
    question: "Which keyword is used to create a class in JavaScript?",
    options: {
      a: { text: "function", correct: false },
      b: { text: "object", correct: false },
      c: { text: "class", correct: true },
      d: { text: "prototype", correct: false }
    }
  },
  {
    question: "Which array method creates a new array by applying a function to each element?",
    options: {
      a: { text: "forEach()", correct: false },
      b: { text: "map()", correct: true },
      c: { text: "filter()", correct: false },
      d: { text: "reduce()", correct: false }
    }
  },
  {
    question: "What will typeof null return in JavaScript?",
    options: {
      a: { text: "null", correct: false },
      b: { text: "object", correct: true },
      c: { text: "undefined", correct: false },
      d: { text: "number", correct: false }
    }
  },
  {
    question: "Which method removes the last element from an array?",
    options: {
      a: { text: "pop()", correct: true },
      b: { text: "shift()", correct: false },
      c: { text: "splice()", correct: false },
      d: { text: "slice()", correct: false }
    }
  }
];
const startbutton = document.getElementById(`startbutton`);
const questionname = document.getElementById(`questionname`);
const allanswersdiv= document.getElementById(`allanswers`);
const result = document.getElementById(`result`);
const resetbutton = document.getElementById(`resetbutton`);
const startscreen = document.getElementById(`startscreen`);
const quizscreen = document.getElementById(`quizscreen`);
const endscreen = document.getElementById(`endscreen`);
let currentquestionindex=0;
let score=0;
startbutton.addEventListener(`click`,showques);

function showques(){
    allanswersdiv.innerHTML=``;
    startbutton.disabled=true;
    startscreen.classList.remove(`active`);
    quizscreen.classList.add(`active`);
    questionname.textContent=(currentquestionindex+1)+`. `+quizQuestions[currentquestionindex].question;

    const options=quizQuestions[currentquestionindex].options;
    
    for(let key in options){
        const answerbutton=document.createElement(`button`);
        answerbutton.classList.add(`answerbutton`);
        answerbutton.textContent=options[key].text;
        answerbutton.dataset.correct=options[key].correct;
        allanswersdiv.append(answerbutton)
    }
    startbutton.disabled=false;
}
allanswersdiv.addEventListener(`click`,selectanswer)

function selectanswer(e){
    if(e.target.tagName===`DIV`) return;
    const answers=document.querySelectorAll(`.answerbutton`)
    answers.forEach((ans)=>{
        ans.disabled=true;
    })
    if((e.target.dataset.correct)===`true`){
        e.target.classList.add(`correct`);
        score++;
    }
    else{
        e.target.classList.add(`incorrect`);


        answers.forEach((ans)=>{
            if((ans.dataset.correct)===`true`){
                ans.classList.add(`correct`);
                return;
            }
        })
    }
    setTimeout(() => {
        if(currentquestionindex<quizQuestions.length-1){
            currentquestionindex++;
            showques();
        }
        else{
            showresult();
        }
        
    }, 1000);
    
}
function showresult(){
        endscreen.classList.add(`active`);
        quizscreen.classList.remove(`active`);
        result.textContent=`You scored ${score} out of ${quizQuestions.length}!`;
}

resetbutton.addEventListener(`click`,()=>{
    score=0;
    currentquestionindex=0;
    endscreen.classList.remove(`active`);
    showques()
})