let chaptersData = [];
fetch('https://vedicscriptures.github.io/chapters')
    .then(response => response.json())
    .then(data => {
        let output = "";

        data.forEach(ch => {
            output += `
            <div class="col-4">
                <div class="card mb-4">
                    <div class="card-body">
                            <h5 class="fw-bold mb-3 card-title color">  ${ch.chapter_number}   ${ch.name}</h5>

                            <h6 class="card-subtitle mb-2 text-black"> ${ch.translation}</h6>

                            <p class="card-text">${ch.summary.en.substring(0,120)}....</p>
                            <a href="./chapter.html" class="card-link text-white btn bg-color text-decoration-none"> Read Chapters</a>
                    </div>     
                </div>
            </div>
        `
        });

        document.getElementById("chapters").innerHTML = output;
    });


    const params = new URLSearchParams(window.location.search);
let chapter = parseInt(params.get("chapter")) || 1;

function loadChapter() {
  fetch(`https://vedicscriptures.github.io/chapter/${chapter}`)
    .then(res => res.json())
    .then(data => {

      document.getElementById("chapterTitle").innerText =
        `Chapter ${data.chapter_number}: ${data.name}`;

      document.getElementById("chapterInfo").innerText =
        `${data.translation}  •  ${data.verses_count} Verses`;

      document.getElementById("chapterSummary").innerText =
        `${data.summary.en}`;

      loadVerses(data.verses_count);
    });
}

function loadVerses(count) {
  let html = "";
  for (let i = 1; i <= count; i++) {
    html += `<button onclick="alert('Verse ${i}')">${i}</button>`;  
  }
  document.getElementById("verseButtons").innerHTML = html;
}
const TOTAL_CHAPTERS = 18;
function nextChapter() {
  if (chapter < TOTAL_CHAPTERS) {
    chapter++;
    window.location.href = `chapter.html?chapter=${chapter}`;
  } else {
    alert("This is the last chapter (18)");
  }
}

function prevChapter() {
  if (chapter > 1) {
    chapter --;
    window.location.href = `chapter.html?chapter=${chapter}`;
  } else {
    alert("This is the last chapter (1)");
  }
}

loadChapter();

