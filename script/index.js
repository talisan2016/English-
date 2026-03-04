// ----------------------------
// Load all lessons from API
// ----------------------------
const loadLesson = () => {
  const url = 'https://openapi.programming-hero.com/api/levels/all';

  fetch(url)
    .then(res => res.json())
    .then(data => {
      displayLesson(data.data);
    })
    .catch(err => console.error("Error loading lessons:", err));
};


// ----------------------------
// Load words for selected level
// ----------------------------
const loadLevelWord = (id) => {

  // Hide "no lesson selected" message
  const noSelectedLevel = document.getElementById('no-selected-level');
  noSelectedLevel.classList.add('hidden');

  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      displayLevelWord(data.data);
    })
    .catch(err => console.error("Error loading words:", err));
};


// ----------------------------
// Display words in cards
// ----------------------------
const displayLevelWord = (words) => {

  const wordCardContainer = document.getElementById('word-card-container');
  const noWordsCard = document.getElementById('no-words-card');

  // Clear previous words  🔥 (important)
  wordCardContainer.innerHTML = '';

  // Handle empty lesson
  if (!words || words.length === 0) {
    noWordsCard.classList.remove('hidden');
    return;
  } else {
    noWordsCard.classList.add('hidden');
  }

  // Render words
  words.forEach(word => {

    wordCardContainer.innerHTML += `
      <div class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
        
        <div class="text-center">
          <h4 class="text-2xl font-bold">${word.word}</h4>
          <p class="text-gray-500 mt-1">Meaning / Pronunciation</p>
          <p class="font-semibold text-2xl mt-3 text-[#18181B]">
            ${word.meaning || "No meaning"} / ${word.pronunciation || "No pronunciation"}
          </p>
        </div>

        <div class="flex justify-between items-center mt-8 px-8 text-gray-600 text-lg">
          
          <!-- 🔥 CHANGED HERE -->
          <!-- Instead of wrong function name, fixed spelling -->
          <i onclick="loadWordDetails(${word.id})"
             class="fa-solid fa-circle-exclamation cursor-pointer hover:text-black"></i>

          <i onclick="pronounceWord('${word.word}')" class="fa-solid fa-volume-high cursor-pointer hover:text-black"></i>
        </div>
      </div>
    `;
  });
};


// ----------------------------
// Load single word details
// ----------------------------

// 🔥 CHANGED FUNCTION NAME (Fixed spelling from loadWordDeatials → loadWordDetails)
function loadWordDetails(id){

  const url = `https://openapi.programming-hero.com/api/word/${id}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      displayWordDetails(data.data);
    })
    .catch(err => console.error("Error loading word details:", err));
}


// ----------------------------
// Display word details in modal
// ----------------------------

// 🔥 CHANGED FUNCTION NAME (Fixed spelling)
function displayWordDetails(word){

  const wordDetailsContainer = document.getElementById('word-deatials-container');

  wordDetailsContainer.innerHTML = `
    <h1 class="font-semibold text-[36px] mb-3">
      ${word.word} 
      (<i class="fa-solid fa-microphone-lines"></i> ${word.pronunciation || "N/A"})
    </h1>

    <h4 class="font-semibold text-[20px]">Meaning</h4>
    <p class="mb-3">${word.meaning || "No meaning available"}</p>

    <h4 class="font-semibold text-[20px]">Example</h4>
    <p class="mb-3">${word.sentence || "No example available"}</p>

    <h4 class="font-semibold text-[20px]">Synonyms</h4>
    <div id="synonyms" class="flex flex-wrap gap-2 mt-2"></div>
  `;

  const synonymsContainer = document.getElementById('synonyms');

  // 🔥 CHANGED HERE (Defensive Programming)
  if(word.synonyms && word.synonyms.length > 0){

    // 🔥 ADDED let (important)
    for (let syn of word.synonyms){
      synonymsContainer.innerHTML += `
        <span class="bg-amber-200 px-3 py-1 rounded">
          ${syn}
        </span>
      `;
    }

  } else {

    synonymsContainer.innerHTML = `
      <span class="text-gray-500">No synonyms available</span>
    `;
  }

  // Open dialog modal
  const wordModal = document.getElementById('word_modal');
  wordModal.showModal();
}


// ----------------------------
// Close modal function
// ----------------------------
function closeModal(){
  document.getElementById('word_modal').close();
}


// ----------------------------
// Display lesson buttons
// ----------------------------
const displayLesson = (lessons) => {

  const lessonsContainer = document.getElementById('lessons-container');
  lessonsContainer.innerHTML = '';

  lessons.forEach(lesson => {

    const btn = document.createElement('button');

    btn.className = `
      lesson border-2 border-violet-950 text-violet-950 
      rounded-lg px-5 py-2 font-semibold 
      transition-all duration-200
      hover:bg-violet-950 hover:text-white hover:scale-105
    `;

    btn.innerHTML = `
      <i class="fa-solid fa-book-open"></i> 
      Lesson - ${lesson.level_no}
    `;

    btn.addEventListener("click", () => {

      // Remove active style from others
      document.querySelectorAll(".lesson").forEach(b => {
        b.classList.remove("bg-violet-950", "text-white");
      });

      // Add active style to selected
      btn.classList.add("bg-violet-950", "text-white");

      loadLevelWord(lesson.level_no);
    });

    lessonsContainer.appendChild(btn);
  });
};

// spece
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}


// ----------------------------
// Initialize App
// ----------------------------
loadLesson();