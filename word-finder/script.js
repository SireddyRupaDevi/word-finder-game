/* ================= GAME DATA ================= */

let solvedRows = [];

const levels = [
  {
    category: "Animals",
    words: ["dog", "cat", "cow", "lion", "tiger"]
  },
  {
    category: "Fruits",
    words: ["apple", "pear", "grape", "mango", "banana"]
  },
  {
    category: "Colors",
    words: ["red", "blue", "green", "yellow", "purple"]
  },
  {
    category: "Body Parts",
    words: ["hand", "leg", "eye", "nose", "heart"]
  },
  {
    category: "Countries",
    words: ["india", "china", "japan", "france", "italy"]
  },
  {
    category: "Sports",
    words: ["cricket", "tennis", "football", "hockey", "boxing"]
  },
  {
    category: "Professions",
    words: ["doctor", "engineer", "teacher", "lawyer", "farmer"]
  },
  {
    category: "Nature",
    words: ["river", "mountain", "forest", "ocean", "desert"]
  },
  {
    category: "Space",
    words: ["planet", "galaxy", "comet", "asteroid", "satellite"]
  }
];


let levelIndex = 0;
let currentWord = "";
let score = 0;

/* ================= ELEMENTS ================= */

const circle = document.getElementById("circle");
const wordBoxes = document.getElementById("wordBoxes");
const levelText = document.getElementById("level");
const hintText = document.getElementById("hint");
const scoreText = document.getElementById("score");

document.getElementById("checkBtn").onclick = checkWord;
document.getElementById("clearBtn").onclick = clearTypingRow;
document.getElementById("shuffleBtn").onclick = shuffleLetters;

/* ================= LOAD LEVEL ================= */

function loadLevel(){
  solvedRows = [];
  currentWord = "";
  circle.innerHTML = "";
  wordBoxes.innerHTML = "";

  const level = levels[levelIndex];
  levelText.textContent = `Level ${levelIndex + 1}`;
  hintText.textContent = `Category: ${level.category}`;
  scoreText.textContent = `Score: ${score}`;

  // create rows
  level.words.forEach(word => {
    const row = document.createElement("div");
    row.className = "word-row";
    row.dataset.locked = "false";

    for(let i = 0; i < word.length; i++){
      const box = document.createElement("div");
      box.className = "box";
      row.appendChild(box);
    }
    wordBoxes.appendChild(row);
  });

  placeLetters(level.words);
}

/* ================= LETTERS IN CIRCLE ================= */

function placeLetters(words){
  circle.innerHTML = "";

  let letters = [];
  words.forEach(w => w.split("").forEach(l => letters.push(l.toUpperCase())));

  while(letters.length < 12){
    letters.push(randomChar());
  }

  const r = 120, c = 150;
  const step = (2 * Math.PI) / letters.length;

  letters.forEach((l,i)=>{
    const btn = document.createElement("button");
    btn.className = "letter";
    btn.textContent = l;

    btn.style.left = c + r * Math.cos(i * step) - 16 + "px";
    btn.style.top  = c + r * Math.sin(i * step) - 16 + "px";

    btn.onclick = () => selectLetter(l);
    circle.appendChild(btn);
  });
}

/* ================= TYPING ================= */

function getTypingRow(){
  const rows = document.querySelectorAll(".word-row");
  for(let i = 0; i < rows.length; i++){
    if(!solvedRows.includes(i)){
      return rows[i];
    }
  }
  return null;
}

function selectLetter(letter){
  const row = getTypingRow();
  if(!row) return;

  const boxes = row.querySelectorAll(".box");
  if(currentWord.length >= boxes.length) return;

  boxes[currentWord.length].textContent = letter;
  currentWord += letter.toLowerCase();
}

/* ================= CHECK WORD ================= */
function checkWord(){
  const words = levels[levelIndex].words;

  // find word index (order does NOT matter)
  const matchedIndex = words.findIndex(
    (w, i) => w === currentWord && !solvedRows.includes(i)
  );

  // ❌ WRONG WORD (not in list)
  if(matchedIndex === -1){
    const row = getTypingRow();
    if(row){
      row.querySelectorAll(".box").forEach(b => b.classList.add("wrong"));
      setTimeout(clearTypingRow, 600);
    }
    return;
  }

  // ✅ CORRECT WORD → AUTO FIT TO ITS ROW
  const correctRow = document.querySelectorAll(".word-row")[matchedIndex];
  const boxes = correctRow.querySelectorAll(".box");

  boxes.forEach((b, i) => {
    b.textContent = currentWord[i].toUpperCase();
    b.classList.add("correct");
  });

  solvedRows.push(matchedIndex);
  score += 10;
  scoreText.textContent = `Score: ${score}`;

  clearTypingRow();
  currentWord = "";

  // LEVEL COMPLETE
  if(solvedRows.length === words.length){
    setTimeout(() => {
      levelIndex++;
      if(levelIndex < levels.length){
        loadLevel();
      } else {
        alert("🏆 Game Completed! Final Score: " + score);
      }
    }, 800);
  }
}


/* ================= CLEAR ================= */

function clearTypingRow(){
  const row = getTypingRow();
  if(!row) return;

  row.querySelectorAll(".box").forEach(b => {
    b.textContent = "";
    b.classList.remove("wrong");
  });
  currentWord = "";
}

/* ================= SHUFFLE ================= */

function shuffleLetters(){
  placeLetters(levels[levelIndex].words);
}

/* ================= UTILS ================= */

function randomChar(){
  return String.fromCharCode(65 + Math.floor(Math.random() * 26));
}

/* ================= START ================= */

loadLevel();
