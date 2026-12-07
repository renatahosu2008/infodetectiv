"use strict";

const questions = {
  usor: [
    {text:"Cum verificăm dacă o știre este adevărată?", options:["Credem titlul fără să citim articolul.","Verificăm informația din mai multe surse de încredere.","Distribuim știrea imediat."], answer:1, hint:"Nu te baza pe o singură sursă de informare.", explanation:"Compararea mai multor surse independente ajută la verificarea informației."},
    {text:"Ce faci dacă o știre nu indică sursa?", options:["O distribui imediat.","Verific informația din surse de încredere.","Presupun că este adevărată."], answer:1, hint:"O informație trebuie să aibă o sursă verificabilă.", explanation:"Fără o sursă identificabilă, afirmația nu poate fi verificată corespunzător."},
    {text:"Ce poate indica o știre înșelătoare?", options:["Prezintă surse verificabile.","Este confirmată de publicații serioase.","Are un titlu exagerat."], answer:2, hint:"Fii atent la titlurile care încearcă să șocheze.", explanation:"Titlurile exagerate pot urmări să provoace reacții și distribuiri rapide."},
    {text:"Cum verifici o fotografie dintr-o știre?", options:["Verific originea și contextul.","Cred automat legenda.","Presupun că fotografia este recentă."], answer:0, hint:"Verifică unde și când a fost realizată fotografia.", explanation:"O imagine autentică poate fi folosită într-un context greșit."},
    {text:"Ce faci înainte să distribui o informație?", options:["O distribui dacă este populară.","Verific autorul, data și sursele.","Mă bazez pe comentarii."], answer:1, hint:"Verifică cine a publicat informația și când.", explanation:"Autorul, data și sursele sunt indicii importante pentru evaluarea unei informații."}
  ],
  mediu: [
    {text:"Găsești aceeași știre pe două site-uri. Ce verifici în continuare?", options:["Dacă ambele preiau aceeași sursă inițială.","Dacă au același număr de reclame.","Care site are titlul mai scurt."], answer:0, hint:"Două articole nu înseamnă neapărat două confirmări independente.", explanation:"Mai multe site-uri pot reproduce aceeași informație neverificată."},
    {text:"O fotografie virală este prezentată ca fiind făcută ieri, dar apare într-un articol de acum cinci ani. Ce concluzie este corectă?", options:["Fotografia este automat falsă.","Fotografia poate fi reală, dar prezentată în context greșit.","Data nu contează."], answer:1, hint:"Separă autenticitatea imaginii de contextul în care este folosită.", explanation:"Imaginea poate fi autentică, însă descrierea actuală poate fi înșelătoare."},
    {text:"Ce este o sursă primară?", options:["O postare care citează anonim pe cineva.","Documentul sau declarația originală relevantă pentru afirmație.","Un rezumat fără linkuri."], answer:1, hint:"Caută documentul sau declarația de la origine.", explanation:"O sursă primară oferă acces direct la informația originală."},
    {text:"Un titlu spune „Toți experții confirmă”, dar nu numește niciun expert. Ce faci?", options:["Accept afirmația deoarece sună sigură.","Caut studiile, experții și dovezile concrete.","Distribui doar titlul."], answer:1, hint:"Cere dovezi identificabile, nu formulări generale.", explanation:"Afirmațiile despre consens trebuie susținute prin surse și dovezi verificabile."},
    {text:"Care este o metodă utilă pentru verificarea unei imagini găsite online?", options:["Căutarea inversă a imaginii.","Modificarea luminozității.","Citirea numărului de aprecieri."], answer:0, hint:"Folosește imaginea pentru a căuta apariții mai vechi ale ei.", explanation:"Căutarea inversă poate identifica apariții anterioare și contextul original."}
  ],
  dificil: [
    {text:"Un grafic distribuit online nu indică perioada, unitățile sau sursa datelor. Cum îl evaluezi?", options:["Îl consider corect dacă arată profesionist.","Nu trag concluzii până nu găsesc datele, perioada și sursa.","Compar doar culorile barelor."], answer:1, hint:"Un grafic trebuie să permită verificarea datelor și a modului de prezentare.", explanation:"Fără sursă, unități și perioadă, graficul poate induce în eroare."},
    {text:"Un articol citează un studiu, dar concluzia din articol este mai categorică decât cea din studiu. Ce verifici?", options:["Citesc studiul original și compar formulările și limitele lui.","Mă bazez pe titlul articolului.","Presupun că autorul a interpretat corect."], answer:0, hint:"Compară afirmația cu formularea și limitele cercetării originale.", explanation:"Interpretarea jurnalistică poate exagera sau simplifica rezultatele unui studiu."},
    {text:"O afirmație este distribuită masiv, dar toate postările trimit la aceeași sursă anonimă. Ce indică situația?", options:["Confirmare independentă multiplă.","Popularitate, nu verificare independentă.","Dovadă că afirmația este adevărată."], answer:1, hint:"Numărul distribuirilor nu este același lucru cu numărul surselor independente.", explanation:"Repetarea aceleiași surse nu reprezintă confirmare independentă."},
    {text:"Un videoclip este prezentat drept dovadă a unui eveniment, dar nu are dată sau locație. Care este abordarea potrivită?", options:["Îl consider dovadă completă.","Verific indicii geografice, data, sursa inițială și alte relatări.","Mă bazez pe comentariile cele mai apreciate."], answer:1, hint:"Verifică unde și când a fost filmat și cine l-a publicat inițial.", explanation:"Fără verificarea provenienței și a contextului, videoclipul nu confirmă singur afirmația."},
    {text:"O postare prezintă o statistică reală, dar omite grupul de comparație și perioada. Ce problemă poate apărea?", options:["Interpretarea poate fi înșelătoare din cauza lipsei contextului.","Statistica devine automat falsă.","Lipsa contextului nu influențează interpretarea."], answer:0, hint:"Datele corecte pot fi prezentate selectiv.", explanation:"Selectarea perioadei sau a grupului de comparație poate schimba interpretarea datelor."}
  ]
};

const levelNames = {usor:"Începător", mediu:"Mediu", dificil:"Avansat"};
let currentLevel = "usor";
let currentIndex = 0;
let score = 0;
let answered = false;

const $ = id => document.getElementById(id);
const sections = document.querySelectorAll(".section-panel");

function showSection(name) {
  sections.forEach(section => { section.hidden = section.id !== name; });
  document.querySelectorAll(".nav-button").forEach(button => {
    const active = button.dataset.section === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  if (name === "clasament") renderHistory();
  window.scrollTo({top:0, behavior:"smooth"});
}

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => showSection(button.dataset.section));
});

document.querySelectorAll(".start-level").forEach(button => {
  button.addEventListener("click", () => {
    currentLevel = button.dataset.level;
    showSection("quiz");
    startQuiz();
  });
});

function startQuiz() {
  currentIndex = 0;
  score = 0;
  $("quiz-intro").hidden = true;
  $("result-area").hidden = true;
  $("quiz-area").hidden = false;
  $("quiz-title").textContent = "Test – " + levelNames[currentLevel];
  $("level-label").textContent = "Nivel: " + levelNames[currentLevel];
  showQuestion();
}

function showQuestion() {
  answered = false;
  const question = questions[currentLevel][currentIndex];
  $("question").textContent = question.text;
  $("progress").textContent = `Întrebarea ${currentIndex + 1} din ${questions[currentLevel].length}`;
  $("progress-bar").style.width = `${(currentIndex / questions[currentLevel].length) * 100}%`;
  $("score").textContent = `⭐ Scor: ${score} puncte`;
  $("message").textContent = "";
  $("hint-zone").textContent = "";
  $("hint").hidden = false;
  $("hint").disabled = false;
  $("next").hidden = true;
  $("next").textContent = currentIndex === questions[currentLevel].length - 1 ? "Vezi rezultatul final" : "Următoarea întrebare";
  $("answers").replaceChildren();

  question.options.forEach((option,index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(index));
    $("answers").appendChild(button);
  });
}

function checkAnswer(choice) {
  if (answered) return;
  answered = true;
  const question = questions[currentLevel][currentIndex];
  $("answers").querySelectorAll("button").forEach(button => { button.disabled = true; });
  if (choice === question.answer) {
    score += 10;
    $("message").textContent = "Corect! +10 puncte 🎉 " + question.explanation;
  } else {
    $("message").textContent = "Răspuns greșit. Varianta corectă: " + question.options[question.answer] + ". " + question.explanation;
  }
  $("score").textContent = `⭐ Scor: ${score} puncte`;
  $("hint").hidden = true;
  $("next").hidden = false;
}

$("hint").addEventListener("click", () => {
  const question = questions[currentLevel][currentIndex];
  $("hint-zone").textContent = "Indiciu: " + question.hint;
  $("hint").disabled = true;
});

$("next").addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions[currentLevel].length) showQuestion();
  else finishQuiz();
});

function finishQuiz() {
  const total = questions[currentLevel].length * 10;
  $("quiz-area").hidden = true;
  $("result-area").hidden = false;
  $("progress-bar").style.width = "100%";
  $("result-title").textContent = `Ai obținut ${score} din ${total} puncte!`;
  $("result-message").textContent = score === total
    ? "Excelent! Ești un detectiv al informațiilor! 🏆"
    : score >= 30
      ? "Bravo! Continuă să verifici informațiile."
      : "Mai exersează și recitește secțiunea de teorie.";
  saveResult({date:new Date().toLocaleString("ro-RO"), level:levelNames[currentLevel], score, total});
}

$("retry").addEventListener("click", startQuiz);
$("choose-level").addEventListener("click", () => {
  $("result-area").hidden = true;
  $("quiz-intro").hidden = false;
  $("quiz-title").textContent = "Alege un nivel de dificultate";
});

function getHistory() {
  try {
    const data = JSON.parse(localStorage.getItem("infodetectivHistory") || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}
function saveResult(result) {
  const history = getHistory();
  history.unshift(result);
  localStorage.setItem("infodetectivHistory", JSON.stringify(history.slice(0,50)));
}
function renderHistory() {
  const history = getHistory();
  const body = $("history-body");
  body.replaceChildren();
  $("empty-history").hidden = history.length > 0;
  history.forEach(item => {
    const row = document.createElement("tr");
    [item.date,item.level,`${item.score}/${item.total}`,`${Math.round(item.score/item.total*100)}%`].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    body.appendChild(row);
  });
}
$("clear-history").addEventListener("click", () => {
  if (confirm("Sigur dorești să ștergi istoricul scorurilor de pe acest dispozitiv?")) {
    localStorage.removeItem("infodetectivHistory");
    renderHistory();
  }
});
