/* ========================================
   LIGHT / DARK MODE TOGGLE
======================================== */

const toggleBtn = document.getElementById("toggleBtn");

const savedTheme = localStorage.getItem("gbodhie-theme") || "dark";

function setTheme(theme) {

  const isLight = theme === "light";

  document.body.classList.toggle("light", isLight);

  localStorage.setItem("gbodhie-theme", theme);

  if (toggleBtn) {
    toggleBtn.innerHTML = isLight
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';

    toggleBtn.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
  }

}

setTheme(savedTheme);

if (toggleBtn) {

  toggleBtn.addEventListener("click", () => {

    const newTheme = document.body.classList.contains("light")
      ? "dark"
      : "light";

    setTheme(newTheme);

  });

}


/* ========================================
   ORIGINAL DOT INTRO ANIMATION
======================================== */

const canvas = document.getElementById("dot-canvas");

if (canvas) {

  const ctx = canvas.getContext("2d");

  const dotPositions = [

    // g
    [30, 30], [50, 30], [70, 30], [90, 30],
    [10, 50], [70, 50], [90, 50],
    [10, 70], [30, 70], [70, 70], [90, 70],
    [30, 90], [50, 90], [70, 90], [90, 90],
    [70, 110], [90, 110],
    [10, 130], [30, 130], [50, 130], [70, 130],

    // b
    [130, 10], [150, 10],
    [130, 30], [150, 30], [170, 30], [190, 30],
    [130, 50], [150, 50], [190, 50], [210, 50],
    [130, 70], [150, 70], [210, 70],
    [130, 90], [150, 90], [210, 90],
    [150, 110], [170, 110], [190, 110],

    // o
    [270, 30], [290, 30], [310, 30],
    [250, 50], [270, 50], [310, 50], [330, 50],
    [250, 70], [270, 70], [330, 70],
    [250, 90], [270, 90], [330, 90],
    [270, 110], [290, 110], [310, 110],

    // d
    [430, 10], [450, 10],
    [390, 30], [410, 30], [430, 30], [450, 30],
    [370, 50], [430, 50], [450, 50],
    [370, 70], [430, 70], [450, 70],
    [370, 90], [390, 90], [430, 90], [450, 90],
    [390, 110], [410, 110], [450, 110],

    // h
    [490, 10], [510, 10],
    [490, 30], [510, 30], [530, 30], [550, 30],
    [490, 50], [510, 50], [550, 50], [570, 50],
    [490, 70], [510, 70], [570, 70],
    [490, 90], [510, 90], [570, 90],
    [490, 110], [510, 110], [570, 110],

    // i
    [650, 10],
    [610, 30], [630, 30], [650, 30], [670, 30],
    [650, 50], [670, 50],
    [650, 70], [670, 70],
    [650, 90], [670, 90],
    [610, 110], [630, 110], [650, 110], [670, 110], [690, 110],

    // e
    [750, 30], [770, 30], [790, 30],
    [730, 50], [750, 50], [810, 50],
    [730, 70], [750, 70], [770, 70], [790, 70], [810, 70],
    [730, 90], [750, 90],
    [750, 110], [770, 110], [790, 110], [810, 110]

  ];

  const assemblyDuration = 3000;
  const holdDuration = 1000;
  const fadeDuration = 1200;

  let startTime = null;
  let scale = 1;
  let radius = 9;

  function resizeCanvas() {

    const dpr = window.devicePixelRatio || 1;

    const availableWidth = window.innerWidth - 40;

    scale = Math.min(1, availableWidth / 840);

    const width = 840 * scale;
    const height = 160 * scale;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    canvas.style.position = "fixed";
    canvas.style.left = "50%";
    canvas.style.top = "50%";
    canvas.style.transform = "translate(-50%, -50%)";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    radius = 9 * scale;

  }

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function draw(timestamp) {

    if (!startTime) startTime = timestamp;

    const elapsed = timestamp - startTime;

    const animationProgress = Math.min(
      elapsed / assemblyDuration,
      1
    );

    const fadeStart = assemblyDuration + holdDuration;

    let fadeProgress = 0;

    if (elapsed > fadeStart) {

      fadeProgress = Math.min(
        (elapsed - fadeStart) / fadeDuration,
        1
      );

    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dotPositions.forEach(dot => {

      const x = (dot[0] + 15) * scale;
      const y = (dot[1] + 15) * scale;

      const rowIndex = (130 - dot[1]) / 20;
      const rowStart = rowIndex * 0.12;

      const rowProgress = Math.max(
        0,
        Math.min(1, (animationProgress - rowStart) / 0.25)
      );

      const rowOpacity = ease(rowProgress);
      const opacity = rowOpacity * (1 - fadeProgress);

      if (opacity <= 0) return;

      ctx.beginPath();

      ctx.arc(
        x,
        y,
        radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`;

      ctx.fill();

    });

    if (elapsed >= fadeStart) {
      document.body.classList.add("show-site");
    }

    if (fadeProgress < 1) {

      requestAnimationFrame(draw);

    } else {

      canvas.style.display = "none";

    }

  }

  if (sessionStorage.getItem("introPlayed")) {

    canvas.style.display = "none";

    document.body.classList.add("show-site");

  } else {

    resizeCanvas();

    requestAnimationFrame(draw);

    sessionStorage.setItem("introPlayed", "true");

  }

  window.addEventListener("resize", () => {

    if (canvas.style.display !== "none") {
      resizeCanvas();
    }

  });

}


/* ========================================
   EVERYDAYS ACCORDION
======================================== */

const yearItems = document.querySelectorAll(".year-item");
const monthItems = document.querySelectorAll(".month-item");
const dayItems = document.querySelectorAll(".day-item");

const everydayPreview = document.getElementById("everyday-preview");


yearItems.forEach(year => {

  const button = year.querySelector(":scope > .year-button");

  if (!button) return;

  button.addEventListener("click", () => {

    const isActive = year.classList.contains("active");

    yearItems.forEach(item => {

      item.classList.remove("active");

      const yearButton = item.querySelector(":scope > .year-button");

      if (yearButton) {
        yearButton.setAttribute("aria-expanded", "false");
      }

    });

    if (!isActive) {

      year.classList.add("active");

      button.setAttribute("aria-expanded", "true");

    }

  });

});


monthItems.forEach(month => {

  const button = month.querySelector(":scope > .month-button");

  if (!button) return;

  button.addEventListener("click", () => {

    const isActive = month.classList.contains("active");

    const parentYear = month.closest(".year-item");

    if (!parentYear) return;

    parentYear.querySelectorAll(".month-item").forEach(item => {

      item.classList.remove("active");

      const monthButton = item.querySelector(":scope > .month-button");

      if (monthButton) {
        monthButton.setAttribute("aria-expanded", "false");
      }

    });

    if (!isActive) {

      month.classList.add("active");

      button.setAttribute("aria-expanded", "true");

    }

  });

});


dayItems.forEach(day => {

  const button = day.querySelector(".day-button");

  if (!button) return;

  button.addEventListener("click", () => {

    dayItems.forEach(item => {
      item.classList.remove("active");
    });

    day.classList.add("active");

    const pageUrl = button.dataset.url;

    if (pageUrl && everydayPreview) {
      everydayPreview.src = pageUrl;
    }

  });

});


/* ========================================
   EVERYDAYS PREVIEW / CODE TOGGLE
======================================== */

const previewToggle = document.getElementById("everydays-view-toggle");

const previewPanel = document.querySelector(".everydays-preview");
const codePanel = document.getElementById("everydays-code");

const codeFileSelect = document.getElementById("code-file-select");
const codeContent = document.getElementById("everydays-code-content");

const githubOwner = "gbodhie";
const githubRepository = "VR";

let githubFilesLoaded = false;
let githubFileContents = new Map();


function showEverydaysView(view) {

  if (!previewPanel || !codePanel || !previewToggle) {
    return;
  }

  const showPreview = view === "preview";

  previewPanel.hidden = !showPreview;
  codePanel.hidden = showPreview;

  // The button always shows the view you can switch TO.
  previewToggle.querySelector("span").textContent =
    showPreview ? "CODE" : "VIEW";

  previewToggle.setAttribute(
    "aria-label",
    showPreview ? "Switch to code view" : "Switch to preview"
  );

  previewToggle.setAttribute(
    "aria-pressed",
    String(!showPreview)
  );

  if (!showPreview && !githubFilesLoaded) {
    loadGithubFiles();
  }

}


if (previewToggle && previewPanel && codePanel) {

  // Start with preview visible and CODE on the button.
  showEverydaysView("preview");

  previewToggle.addEventListener("click", () => {

    const showingPreview = !previewPanel.hidden;

    showEverydaysView(
      showingPreview ? "code" : "preview"
    );

  });

}


/* ========================================
   LOAD GITHUB REPOSITORY FILES
======================================== */

async function loadGithubFiles() {

  if (!codeFileSelect || !codeContent) {
    return;
  }

  codeFileSelect.innerHTML = "";
  codeContent.textContent = "Loading repository files...";

  try {

    const repositoryResponse = await fetch(
      `https://api.github.com/repos/${githubOwner}/${githubRepository}`
    );

    if (!repositoryResponse.ok) {
      throw new Error("Could not access the GitHub repository.");
    }

    const repositoryData = await repositoryResponse.json();

    const defaultBranch = repositoryData.default_branch;

    const treeResponse = await fetch(
      `https://api.github.com/repos/${githubOwner}/${githubRepository}/git/trees/${defaultBranch}?recursive=1`
    );

    if (!treeResponse.ok) {
      throw new Error("Could not retrieve the repository file list.");
    }

    const treeData = await treeResponse.json();

    if (treeData.truncated) {
      throw new Error("The repository contains too many files to list.");
    }

    const allowedExtensions = [
      ".html",
      ".htm",
      ".css",
      ".js",
      ".jsx",
      ".ts",
      ".tsx",
      ".json",
      ".md",
      ".txt",
      ".xml",
      ".svg"
    ];

    const files = treeData.tree.filter(file => {

      if (file.type !== "blob") return false;

      return allowedExtensions.some(extension =>
        file.path.toLowerCase().endsWith(extension)
      );

    });

    if (files.length === 0) {
      throw new Error("No supported source files were found.");
    }

    files.sort((a, b) => a.path.localeCompare(b.path));

    codeFileSelect.innerHTML = "";

    files.forEach(file => {

      const option = document.createElement("option");

      option.value = file.path;
      option.textContent = file.path;

      codeFileSelect.appendChild(option);

    });

    githubFilesLoaded = true;

    await loadGithubFile(
      files[0].path,
      defaultBranch
    );

    codeFileSelect.addEventListener("change", () => {

      loadGithubFile(
        codeFileSelect.value,
        defaultBranch
      );

    });

  } catch (error) {

    codeContent.textContent =
      `${error.message}\n\nYou can view the repository directly here:\nhttps://github.com/gbodhie/VR`;

    codeFileSelect.innerHTML =
      '<option value="">Unable to load files</option>';

  }

}


/* ========================================
   DISPLAY SELECTED GITHUB FILE
======================================== */

async function loadGithubFile(filePath, branch) {

  if (!filePath || !codeContent) {
    return;
  }

  codeContent.textContent = "Loading file...";

  try {

    const encodedPath = filePath
      .split("/")
      .map(part => encodeURIComponent(part))
      .join("/");

    const rawUrl =
      `https://raw.githubusercontent.com/${githubOwner}/${githubRepository}/${branch}/${encodedPath}`;

    const response = await fetch(rawUrl);

    if (!response.ok) {
      throw new Error("Could not load this source file.");
    }

    const sourceCode = await response.text();

    githubFileContents.set(filePath, sourceCode);

    codeContent.textContent = sourceCode;

  } catch (error) {

    codeContent.textContent =
      `${error.message}\n\nOpen the file on GitHub:\nhttps://github.com/${githubOwner}/${githubRepository}/blob/${branch}/${filePath}`;

  }

}


/* ========================================
   SOFTWARE PAGE PROJECT ACCORDION
======================================== */

const projectItems = document.querySelectorAll(".project-item");

const figmaPreview = document.getElementById("figma-preview");

projectItems.forEach(item => {

  const button = item.querySelector(".project-button");

  if (!button) return;

  button.addEventListener("click", () => {

    const isActive = item.classList.contains("active");

    projectItems.forEach(otherItem => {

      otherItem.classList.remove("active");

      const otherButton = otherItem.querySelector(".project-button");

      if (otherButton) {
        otherButton.setAttribute("aria-expanded", "false");
      }

    });

    if (!isActive) {

      item.classList.add("active");

      button.setAttribute("aria-expanded", "true");

      const figmaUrl = button.dataset.figma;

      if (
        figmaUrl &&
        figmaPreview &&
        !figmaUrl.includes("YOUR-FIGMA")
      ) {

        figmaPreview.src = figmaUrl;

      }

    }

  });

});