const body = document.querySelector("body");
const textarea = document.getElementById("area");
const characters = document.getElementById("characters");
const word = document.getElementById("word");
const sentence = document.getElementById("sentence");
const excludeSpaces = document.getElementById("exclude-spaces");
const limitCheckbox = document.getElementById("set-character-limit");
const limitInput = document.getElementById("limit-num");
const noSpaceText = document.getElementById("no-space");
const errorText = document.getElementById("error-text");
const approxTime = document.getElementById("approx-time");
const letterDensityList = document.getElementById("list-container");
const noCharacters = document.getElementById("no-characters");
const seeMore = document.getElementById("see-more");
const themeToggle = document.getElementById("button-toggle");
const themeIcon = document.getElementById("button-icon")
const logo = document.getElementById("logo");
let expanded = false;
const currentTheme =
  localStorage.getItem("theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");
let theme = currentTheme;

if (currentTheme === "light") {
  textarea.classList.add("notransition");
  excludeSpaces.classList.add("notransition");
  limitCheckbox.classList.add("notransition");
  themeToggle.classList.add("notransition");
  lightMode();
  textarea.offsetHeight;
  excludeSpaces.offsetHeight;
  limitCheckbox.offsetHeight;
  themeToggle.offsetHeight;
  textarea.classList.remove("notransition");
  excludeSpaces.classList.remove("notransition");
  limitCheckbox.classList.remove("notransition");
  themeToggle.classList.remove("notransition");
}

excludeSpaces.addEventListener("click", () => {
  if (!excludeSpaces.checked) {
    noSpaceText.setAttribute("hidden", "");
  } else {
    noSpaceText.removeAttribute("hidden");
  }
});

seeMore.addEventListener("click", () => {
  if (!expanded) {
    seeMore.innerHTML = 'See less <i class="fa-solid fa-chevron-up"></i>';
    seeMore.setAttribute("aria-expanded", "true");
    expanded = true;
  } else {
    seeMore.innerHTML = 'See more <i class="fa-solid fa-chevron-down"></i>';
    seeMore.setAttribute("aria-expanded", "false");
    expanded = false;
  }
});

seeMore.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    if (!expanded) {
      seeMore.innerHTML = 'See less <i class="fa-solid fa-chevron-up"></i>';
      seeMore.setAttribute("aria-expanded", "true");
      expanded = true;
    } else {
      seeMore.innerHTML = 'See more <i class="fa-solid fa-chevron-down"></i>';
      seeMore.setAttribute("aria-expanded", "false");
      expanded = false;
    }
  }
});

textarea.addEventListener("input", (e) => {
  var text = e.target.value;
  var totalCharacters = 0;
  // Total Characters
  const segmenterCharacters = new Intl.Segmenter(navigator.language, {
    granularity: "grapheme",
  });
  const charactersSegments = segmenterCharacters.segment(text);
  if (!excludeSpaces.checked) {
    characters.innerText = String(
      Array.from(charactersSegments).length,
    ).padStart(2, "0");
    totalCharacters = Array.from(charactersSegments).length;
  } else {
    const charactersNoSpace = Array.from(charactersSegments).filter(
      (char) => char.segment !== " ",
    );
    characters.innerText = String(charactersNoSpace.length).padStart(2, "0");
    totalCharacters = charactersNoSpace.length;
  }
  excludeSpaces.addEventListener("click", () => {
    if (!excludeSpaces.checked) {
      characters.innerText = String(
        Array.from(charactersSegments).length,
      ).padStart(2, "0");
      totalCharacters = Array.from(charactersSegments).length;
      if (limitCheckbox.checked) {
        if (totalCharacters > limitInput.valueAsNumber) {
          textarea.classList.add("error");
          errorText.style.display = "flex";
          errorText.innerHTML = `<img src="assets/images/icon-info.svg" aria-hidden="true" class="error-icon"/>Limit reached! Your text exceeds ${limitInput.valueAsNumber} characters.`;
        } else {
          textarea.classList.remove("error");
          errorText.style.display = "none";
        }
      } else {
        textarea.classList.remove("error");
        errorText.style.display = "none";
      }
    } else {
      const charactersNoSpace = Array.from(charactersSegments).filter(
        (char) => char.segment !== " ",
      );
      characters.innerText = String(charactersNoSpace.length).padStart(2, "0");
      totalCharacters = charactersNoSpace.length;
      if (limitCheckbox.checked) {
        if (totalCharacters > limitInput.valueAsNumber) {
          textarea.classList.add("error");
          errorText.style.display = "flex";
          errorText.innerHTML = `<img src="assets/images/icon-info.svg" aria-hidden="true"/>Limit reached! Your text exceeds ${limitInput.valueAsNumber} characters.`;
        } else {
          textarea.classList.remove("error");
          errorText.style.display = "none";
        }
      } else {
        textarea.classList.remove("error");
        errorText.style.display = "none";
      }
    }
  });
  // Word Count
  const segmenterWord = new Intl.Segmenter(navigator.language, {
    granularity: "word",
  });
  const wordSegments = segmenterWord.segment(text);
  const wordFiltered = Array.from(wordSegments).filter(
    (word) => word.isWordLike == true,
  );
  word.innerText = String(wordFiltered.length).padStart(2, "0");
  // Sentence Count
  const segmenterSentence = new Intl.Segmenter(navigator.language, {
    granularity: "sentence",
  });
  const sentenceSegments = segmenterSentence.segment(text);
  sentence.innerText = String(Array.from(sentenceSegments).length).padStart(
    2,
    "0",
  );
  // Receive a warning message if their text exceeds their character limit
  if (limitCheckbox.checked) {
    if (totalCharacters > limitInput.valueAsNumber) {
      textarea.classList.add("error");
      errorText.style.display = "flex";
      errorText.innerHTML = `<img src="assets/images/icon-info.svg" aria-hidden="true"/>Limit reached! Your text exceeds ${limitInput.valueAsNumber} characters.`;
    } else {
      textarea.classList.remove("error");
      errorText.style.display = "none";
    }
  } else {
    textarea.classList.remove("error");
    errorText.style.display = "none";
  }

  limitCheckbox.addEventListener("click", () => {
    if (limitCheckbox.checked) {
      if (totalCharacters > limitInput.valueAsNumber) {
        textarea.classList.add("error");
        errorText.style.display = "flex";
        errorText.innerHTML = `<img src="assets/images/icon-info.svg" aria-hidden="true"/>Limit reached! Your text exceeds ${limitInput.valueAsNumber} characters.`;
      } else {
        textarea.classList.remove("error");
        errorText.style.display = "none";
      }
    } else {
      textarea.classList.remove("error");
      errorText.style.display = "none";
    }
  });
  limitInput.addEventListener("input", () => {
    if (limitCheckbox.checked) {
      if (totalCharacters > limitInput.valueAsNumber) {
        textarea.classList.add("error");
        errorText.style.display = "flex";
        errorText.innerHTML = `<img src="assets/images/icon-info.svg" aria-hidden="true"/>Limit reached! Your text exceeds ${limitInput.valueAsNumber} characters.`;
      } else {
        textarea.classList.remove("error");
        errorText.style.display = "none";
      }
    } else {
      textarea.classList.remove("error");
      errorText.style.display = "none";
    }
  });
  // Approximate reading time
  const roundedTime = Math.round(wordFiltered.length / 200);
  const readingTime = roundedTime > 1 ? String(roundedTime) : "<1";
  const minuteText = roundedTime > 1 ? "minutes" : "minute";
  approxTime.innerText = `Approx. reading time: ${readingTime} ${minuteText}`;
  // Letter density
  const regex = /[a-z]/i;
  const letterDensityArray = Array.from(charactersSegments).filter((char) =>
    regex.test(char.segment),
  );
  const letterDensityLowercase = letterDensityArray.map((obj) =>
    Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [
        key.toLowerCase(),
        typeof value === "string" ? value.toLowerCase() : value,
      ]),
    ),
  );
  const letterDensitySegment = letterDensityLowercase.map(
    (char) => char.segment,
  );
  const letterDensityCount = letterDensitySegment.reduce((acc, char) => {
    const key = JSON.stringify(char);
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const letterDensityResult = Object.entries(letterDensityCount).map(
    ([key, count]) => ({
      item: JSON.parse(key),
      count: count,
      percentage: (count / letterDensityLowercase.length) * 100,
    }),
  );
  const letterDensitySorted = letterDensityResult.sort(
    (a, b) => b.count - a.count,
  );
  function renderList() {
    letterDensityList.innerHTML = "";
    if (expanded) {
      letterDensitySorted.forEach((item) => {
        letterDensityList.innerHTML += `<li>
                <p class="letter">${item.item.toUpperCase()}</p>
                <progress max="100" value="${item.percentage}"></progress>
                <p class="right-align">${item.count} (${item.percentage.toFixed(2)}%)</p>
              </li>`;
      });
    } else {
      letterDensitySorted.slice(0, 5).forEach((item) => {
        letterDensityList.innerHTML += `<li>
                <p class="letter">${item.item.toUpperCase()}</p>
                <progress id="file" max="100" value="${item.percentage}"></progress>
                <p class="right-align">${item.count} (${item.percentage.toFixed(2)}%)</p>
              </li>`;
      });
    }
  }
  renderList();
  seeMore.addEventListener("click", () => {
    renderList();
  });
  seeMore.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      renderList();
    }
  });
  if (letterDensitySorted.length === 0) {
    noCharacters.style.display = "block";
    seeMore.style.display = "none";
  } else {
    noCharacters.style.display = "none";
    seeMore.style.display = "block";
  }
});

limitCheckbox.addEventListener("click", () => {
  if (limitCheckbox.checked) {
    limitInput.style.display = "block";
  } else {
    limitInput.style.display = "none";
  }
});

themeToggle.addEventListener("click", () => {
  textarea.classList.add("notransition");
  excludeSpaces.classList.add("notransition");
  limitCheckbox.classList.add("notransition");
  themeToggle.classList.add("notransition");
  if (theme === "dark") {
    lightMode()
    theme = "light";
  } else if (theme === "light") {
    darkMode()
    theme = "dark";
  }
  textarea.offsetHeight;
  excludeSpaces.offsetHeight;
  limitCheckbox.offsetHeight;
  themeToggle.offsetHeight;
  textarea.classList.remove("notransition");
  excludeSpaces.classList.remove("notransition");
  limitCheckbox.classList.remove("notransition");
  themeToggle.classList.remove("notransition");
  localStorage.setItem("theme", theme);
});

function lightMode() {
    body.classList.add("light-mode");
    themeIcon.setAttribute("src", "assets/images/icon-moon.svg")
    themeIcon.setAttribute("alt", "toggle dark theme")
    logo.setAttribute("src", "assets/images/logo-light-theme.svg")
}

function darkMode() {
    body.classList.remove("light-mode");
    themeIcon.setAttribute("src", "assets/images/icon-sun.svg")
    themeIcon.setAttribute("alt", "toggle light theme")
    logo.setAttribute("src", "assets/images/logo-dark-theme.svg")
}