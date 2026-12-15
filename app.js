(() => {
  const button = document.getElementById("language-toggle");
  const portuguese = "pt";
  let language = portuguese;

  try {
    language = localStorage.getItem("portfolio-language") || portuguese;
  } catch {
    // The page still works when the browser blocks local storage.
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language === portuguese ? "pt-BR" : "en";

    document.querySelectorAll("[data-pt][data-en]").forEach((element) => {
      element.innerHTML = element.dataset[language];
    });

    if (button) {
      const nextLabel = language === portuguese ? "English" : "Português";
      button.textContent = language === portuguese ? "EN" : "PT";
      button.setAttribute("aria-label", `Switch language to ${nextLabel}`);
      button.setAttribute("aria-pressed", String(language !== portuguese));
    }

    const isResume = document.body.classList.contains("resume-document");
    document.title = isResume
      ? language === portuguese ? "Currículo — Yuri Ribeiro Moraes" : "Resume — Yuri Ribeiro Moraes"
      : language === portuguese ? "Yuri Ribeiro Moraes — Desenvolvedor Fullstack" : "Yuri Ribeiro Moraes — Full-stack Developer";

    try {
      localStorage.setItem("portfolio-language", language);
    } catch {
      // Language switching remains available for the current page.
    }
  }

  setLanguage(language);
  button?.addEventListener("click", () => {
    setLanguage(language === portuguese ? "en" : portuguese);
  });
})();
