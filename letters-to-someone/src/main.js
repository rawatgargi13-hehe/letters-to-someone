import "./style.css";

const sampleLetters = [
  {
    title: "To the person I never got to say goodbye to...",
    mood: "Goodbye",
    text: `I wish I had more time.

I wish I had said the things I kept inside.

Some goodbyes are too sudden, and some words remain trapped forever.

But I hope wherever you are, you know you mattered.

You always will.`,
  },
  {
    title: "To the one who changed my world...",
    mood: "Love",
    text: `You probably never realized how much your presence changed ordinary days into memories.

Maybe we were only meant to cross paths for a little while.

Still, I am grateful that our paths crossed at all.`,
  },
  {
    title: "To my younger self...",
    mood: "Nostalgia",
    text: `You are going to worry about things that don't deserve your tears.

You will lose people, find people, make mistakes and begin again.

Please be gentle with yourself.

You are doing better than you think.`,
  },
  {
    title: "To the person I still think about...",
    mood: "Nostalgia",
    text: `Some people leave quietly but somehow remain everywhere.

In songs.

In places.

In little memories we thought we had forgotten.

I wonder if you ever think about me too.`,
  },
];

let savedLetters =
  JSON.parse(localStorage.getItem("letters")) || [];

let selectedMood = "";

const app = document.querySelector("#app");

render();

function render() {
  app.innerHTML = `
    <header class="navbar">

      <button class="brand" onclick="showHome()">
        <span class="brand-mark">✒</span>
        <span>Letters to Someone</span>
      </button>

      <nav>
        <button onclick="showHome()">Home</button>
        <button onclick="showWriter()">Write</button>
        <button onclick="showLetters()">Discover</button>
        <button onclick="showSaved()">My Letters</button>
        <button onclick="showAbout()">About</button>
      </nav>

      <button
        class="theme-button"
        onclick="toggleTheme()"
        aria-label="Toggle theme"
      >
        ☾
      </button>

    </header>

    <main id="page"></main>

    <footer>
      <span>Made with words & memories</span>
      <span>© 2026 Letters to Someone</span>
    </footer>
  `;

  showHome();
}


/* =========================
   HOME
========================= */

function showHome() {

  page.innerHTML = `
    <section class="hero">

      <div class="hero-content">

        <p class="eyebrow">
          A quiet place for unspoken words
        </p>

        <h1>
          Letters
          <br>
          <em>to Someone</em>
        </h1>

        <p class="hero-subtitle">
          For the words that stayed in your heart.
        </p>

        <p class="hero-description">
          Write something you never said.
          Keep it private, share it anonymously,
          or simply let it exist.
        </p>

        <div class="hero-actions">

          <button
            class="primary-button"
            onclick="showWriter()"
          >
            <span>✉</span>
            Write a Letter
          </button>

          <button
            class="secondary-button"
            onclick="randomLetter()"
          >
            Discover a Letter
            <span>→</span>
          </button>

        </div>

      </div>

      <div class="hero-art">

        <div class="glow"></div>

        <div class="floating-note note-one">
          Some words
          <br>
          stay forever.
        </div>

        <div class="desk-lamp">
          <div class="lamp-shade"></div>
          <div class="lamp-light"></div>
          <div class="lamp-stand"></div>
        </div>

        <div class="desk">

          <div class="paper-stack">
            <div class="paper-line"></div>
            <div class="paper-line"></div>
            <div class="paper-line"></div>
          </div>

          <div class="envelope-small">
            <span>♡</span>
          </div>

          <div class="pen"></div>

        </div>

      </div>

      <div class="hero-quote">
        “Some letters are meant to be written,
        even if they're never sent.”
      </div>

    </section>

    <section class="features">

      <div>
        <span>01</span>
        <h3>Write Freely</h3>
        <p>
          Say what you never got the chance to say.
        </p>
      </div>

      <div>
        <span>02</span>
        <h3>Keep It Private</h3>
        <p>
          Your personal letters stay inside your browser.
        </p>
      </div>

      <div>
        <span>03</span>
        <h3>Leave A Trace</h3>
        <p>
          Share anonymous words with someone who needs them.
        </p>
      </div>

    </section>
  `;
}


/* =========================
   WRITER
========================= */

function showWriter() {

  page.innerHTML = `
    <section class="writer-page">

      <div class="section-heading">
        <p class="eyebrow">Take your time</p>
        <h2>Write what you couldn't say.</h2>
        <p>
          There is no right way to write a letter.
        </p>
      </div>

      <div class="letter-paper">

        <div class="paper-top">
          <span>LETTER / 001</span>
          <span>PRIVATE</span>
        </div>

        <h3>Dear Someone,</h3>

        <label>Who is this letter for?</label>

        <input
          id="recipient"
          placeholder="Someone I miss..."
        >

        <label>How does this letter feel?</label>

        <div class="moods">

          <button onclick="chooseMood(this)">
            ❤️ Love
          </button>

          <button onclick="chooseMood(this)">
            🌧 Sadness
          </button>

          <button onclick="chooseMood(this)">
            🌙 Nostalgia
          </button>

          <button onclick="chooseMood(this)">
            🕊 Goodbye
          </button>

          <button onclick="chooseMood(this)">
            🌸 Gratitude
          </button>

          <button onclick="chooseMood(this)">
            ✨ Hope
          </button>

        </div>

        <label>Your letter</label>

        <textarea
          id="letterText"
          placeholder="Write what you never got to say..."
        ></textarea>

        <div class="paper-bottom">

          <span>
            With words left unsaid...
          </span>

          <button
            class="primary-button"
            onclick="sealLetter()"
          >
            Seal Letter
          </button>

        </div>

      </div>

    </section>
  `;
}


/* =========================
   MOOD
========================= */

window.chooseMood = function (button) {

  document
    .querySelectorAll(".moods button")
    .forEach((item) => {
      item.classList.remove("active");
    });

  button.classList.add("active");

  selectedMood = button.innerText;
};


/* =========================
   SAVE LETTER
========================= */

window.sealLetter = function () {

  const recipient =
    document.querySelector("#recipient").value.trim();

  const text =
    document.querySelector("#letterText").value.trim();

  if (!recipient) {
    alert("Who is this letter for?");
    return;
  }

  if (!text) {
    alert("Write something first.");
    return;
  }

  const letter = {
    recipient,
    text,
    mood: selectedMood || "🌙 Nostalgia",
    date: new Date().toLocaleDateString(),
  };

  savedLetters.unshift(letter);

  localStorage.setItem(
    "letters",
    JSON.stringify(savedLetters)
  );

  showSeal(letter);
};


/* =========================
   ENVELOPE
========================= */

function showSeal(letter) {

  page.innerHTML = `
    <section class="seal-page">

      <p class="eyebrow">
        Your words are safe here.
      </p>

      <h2>
        Some words don't need an address.
      </h2>

      <div class="large-envelope">

        <div class="envelope-flap"></div>

        <div class="wax-seal">
          L
        </div>

      </div>

      <p class="seal-description">
        Your letter to
        <strong>${escapeHTML(letter.recipient)}</strong>
        has been sealed.
      </p>

      <div class="hero-actions">

        <button
          class="primary-button"
          onclick="showSaved()"
        >
          Keep My Letter
        </button>

        <button
          class="secondary-button"
          onclick="showHome()"
        >
          Back Home
        </button>

      </div>

    </section>
  `;
}


/* =========================
   DISCOVER
========================= */

function showLetters() {

  page.innerHTML = `
    <section class="collection-page">

      <div class="section-heading center">

        <p class="eyebrow">
          Words from strangers
        </p>

        <h2>
          Letters Left Behind
        </h2>

        <p>
          Maybe one of these words was meant for you.
        </p>

      </div>

      <div class="search-box">

        <span>⌕</span>

        <input
          id="search"
          placeholder="Search letters..."
          oninput="filterLetters()"
        >

      </div>

      <div class="filter-buttons">

        <button
          class="filter active"
          onclick="filterMood('All', this)"
        >
          All
        </button>

        <button
          class="filter"
          onclick="filterMood('Love', this)"
        >
          Love
        </button>

        <button
          class="filter"
          onclick="filterMood('Nostalgia', this)"
        >
          Nostalgia
        </button>

        <button
          class="filter"
          onclick="filterMood('Goodbye', this)"
        >
          Goodbye
        </button>

      </div>

      <div id="letterGrid" class="letter-grid">

        ${createLetterCards(sampleLetters)}

      </div>

    </section>
  `;
}


/* =========================
   LETTER CARDS
========================= */

function createLetterCards(list) {

  return list
    .map(
      (letter, index) => `
        <article
          class="discover-card"
          onclick="openSample(${index})"
        >

          <span class="card-number">
            0${index + 1}
          </span>

          <div class="card-envelope">
            ✉
          </div>

          <span class="card-mood">
            ${letter.mood}
          </span>

          <h3>
            ${letter.title}
          </h3>

          <span class="card-link">
            Open letter →
          </span>

        </article>
      `
    )
    .join("");
}


/* =========================
   SEARCH
========================= */

window.filterLetters = function () {

  const query =
    document
      .querySelector("#search")
      .value
      .toLowerCase();

  const filtered =
    sampleLetters.filter((letter) =>
      letter.title
        .toLowerCase()
        .includes(query)
    );

  document.querySelector("#letterGrid").innerHTML =
    createLetterCards(filtered);
};


window.filterMood = function (mood, button) {

  document
    .querySelectorAll(".filter")
    .forEach((item) =>
      item.classList.remove("active")
    );

  button.classList.add("active");

  const filtered =
    mood === "All"
      ? sampleLetters
      : sampleLetters.filter(
          (letter) => letter.mood === mood
        );

  document.querySelector("#letterGrid").innerHTML =
    createLetterCards(filtered);
};


/* =========================
   READ LETTER
========================= */

window.openSample = function (index) {

  const letter = sampleLetters[index];

  page.innerHTML = `
    <section class="reader-page">

      <p class="eyebrow">
        A letter you were meant to find
      </p>

      <div class="reading-paper">

        <span class="reading-mood">
          ${letter.mood}
        </span>

        <h2>
          ${letter.title}
        </h2>

        <div class="reading-text">
          ${letter.text}
        </div>

        <div class="signature">
          — Someone
        </div>

      </div>

      <button
        class="secondary-button"
        onclick="showLetters()"
      >
        ← Back to letters
      </button>

    </section>
  `;
};


/* =========================
   SAVED LETTERS
========================= */

function showSaved() {

  page.innerHTML = `
    <section class="collection-page">

      <div class="section-heading center">

        <p class="eyebrow">
          Your private collection
        </p>

        <h2>
          My Letters
        </h2>

        <p>
          Words you chose to keep.
        </p>

      </div>

      ${
        savedLetters.length === 0
          ? `
            <div class="empty-state">
              <div>♡</div>
              <h3>
                Nothing here yet.
              </h3>
              <p>
                Write your first letter and it will appear here.
              </p>

              <button
                class="primary-button"
                onclick="showWriter()"
              >
                Write a Letter
              </button>
            </div>
          `
          : `
            <div class="letter-grid">

              ${savedLetters
                .map(
                  (letter, index) => `
                    <article
                      class="discover-card"
                      onclick="openSaved(${index})"
                    >

                      <span class="card-number">
                        0${index + 1}
                      </span>

                      <div class="card-envelope">
                        ✉
                      </div>

                      <span class="card-mood">
                        ${escapeHTML(letter.mood)}
                      </span>

                      <h3>
                        To ${escapeHTML(letter.recipient)}
                      </h3>

                      <span class="card-link">
                        Open letter →
                      </span>

                    </article>
                  `
                )
                .join("")}

            </div>
          `
      }

    </section>
  `;
}


window.openSaved = function (index) {

  const letter = savedLetters[index];

  page.innerHTML = `
    <section class="reader-page">

      <p class="eyebrow">
        Your private letter
      </p>

      <div class="reading-paper">

        <span class="reading-mood">
          ${escapeHTML(letter.mood)}
        </span>

        <h2>
          To ${escapeHTML(letter.recipient)}
        </h2>

        <div class="reading-text">
          ${escapeHTML(letter.text)}
        </div>

        <div class="signature">
          Written on ${escapeHTML(letter.date)}
        </div>

      </div>

      <button
        class="secondary-button"
        onclick="showSaved()"
      >
        ← Back
      </button>

    </section>
  `;
};


/* =========================
   ABOUT
========================= */

function showAbout() {

  page.innerHTML = `
    <section class="about-page">

      <p class="eyebrow">
        About the project
      </p>

      <h2>
        A small digital space
        <br>
        for meaningful words.
      </h2>

      <p class="about-text">
        Letters to Someone is an interactive web experience
        inspired by handwritten letters, nostalgia and
        the things we never get to say out loud.
      </p>

      <div class="tech-grid">

        <div>
          <span>01</span>
          <strong>HTML</strong>
          <p>Semantic structure</p>
        </div>

        <div>
          <span>02</span>
          <strong>CSS</strong>
          <p>Responsive visual design</p>
        </div>

        <div>
          <span>03</span>
          <strong>JavaScript</strong>
          <p>Interactive experiences</p>
        </div>

        <div>
          <span>04</span>
          <strong>LocalStorage</strong>
          <p>Persistent browser data</p>
        </div>

      </div>

    </section>
  `;
}


/* =========================
   THEME
========================= */

window.toggleTheme = function () {

  document.body.classList.toggle("light");

  const button =
    document.querySelector(".theme-button");

  button.innerText =
    document.body.classList.contains("light")
      ? "☀"
      : "☾";
};


/* =========================
   RANDOM
========================= */

window.randomLetter = function () {

  const index =
    Math.floor(
      Math.random() * sampleLetters.length
    );

  openSample(index);
};


/* =========================
   HELPERS
========================= */

function escapeHTML(value) {

  const div =
    document.createElement("div");

  div.textContent = value;

  return div.innerHTML;
}

window.showHome = showHome;
window.showWriter = showWriter;
window.showLetters = showLetters;
window.showSaved = showSaved;
window.showAbout = showAbout;