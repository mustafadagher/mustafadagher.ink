(() => {
  const translated = document.querySelectorAll("[data-en]");
  translated.forEach((element) => { element.dataset.ar = element.textContent; });
  const labels = document.querySelectorAll("[data-en-label]");
  labels.forEach((element) => { element.dataset.arLabel = element.getAttribute("aria-label"); });
  const images = document.querySelectorAll("[data-en-alt]");
  images.forEach((element) => { element.dataset.arAlt = element.alt; });

  function setLanguage(language) {
    const english = language === "en";
    document.documentElement.lang = language;
    document.documentElement.dir = english ? "ltr" : "rtl";
    document.title = english ? document.body.dataset.titleEn : document.body.dataset.titleAr;
    translated.forEach((element) => {
      element.textContent = english ? element.dataset.en : element.dataset.ar;
    });
    labels.forEach((element) => {
      element.setAttribute("aria-label", english ? element.dataset.enLabel : element.dataset.arLabel);
    });
    images.forEach((element) => {
      element.alt = english ? element.dataset.enAlt : element.dataset.arAlt;
    });
    document.querySelector(".lang-button").textContent = english ? "العربية" : "English";
    try { localStorage.setItem("language", language); } catch (_) { /* Browsing without storage is supported. */ }
  }

  let language = "ar";
  try { language = localStorage.getItem("language") === "en" ? "en" : "ar"; } catch (_) { /* Use Arabic. */ }
  setLanguage(language);
  document.querySelector(".lang-button").addEventListener("click", () => {
    setLanguage(document.documentElement.lang === "ar" ? "en" : "ar");
  });

  const filterButtons = document.querySelectorAll(".filter-button");
  const performances = document.querySelectorAll(".performance[data-category]");
  const filterTags = document.querySelectorAll(".performance-tag");
  const languageFilter = document.querySelector("#recording-language");
  const yearFilter = document.querySelector("#recording-year");
  const emptyMessage = document.querySelector(".filter-empty");
  let categoryFilter = "all";

  function applyFilters() {
    const filters = {
      category: categoryFilter,
      language: languageFilter.value,
      year: yearFilter.value
    };
    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filters.category));
    });
    filterTags.forEach((tag) => {
      tag.setAttribute("aria-pressed", String(tag.dataset.filterValue === filters[tag.dataset.tagFilter]));
    });
    let visibleCount = 0;
    performances.forEach((item) => {
      item.hidden = (filters.category !== "all" && item.dataset.category !== filters.category)
        || (filters.language !== "all" && item.dataset.language !== filters.language)
        || (filters.year !== "all" && item.dataset.date.slice(0, 4) !== filters.year);
      if (!item.hidden) visibleCount++;
    });
    emptyMessage.hidden = visibleCount !== 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      categoryFilter = button.dataset.filter;
      applyFilters();
    });
  });
  filterTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      const value = tag.getAttribute("aria-pressed") === "true" ? "all" : tag.dataset.filterValue;
      if (tag.dataset.tagFilter === "category") categoryFilter = value;
      if (tag.dataset.tagFilter === "language") languageFilter.value = value;
      if (tag.dataset.tagFilter === "year") yearFilter.value = value;
      applyFilters();
    });
  });
  if (languageFilter && yearFilter) {
    languageFilter.addEventListener("change", applyFilters);
    yearFilter.addEventListener("change", applyFilters);
    applyFilters();
  }

  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const english = document.documentElement.lang === "en";
      const subject = english ? "Message from your website" : "رسالة من موقعك";
      const body = `${english ? "Name" : "الاسم"}: ${data.get("name")}\n${english ? "Email" : "البريد الإلكتروني"}: ${data.get("email")}\n\n${data.get("message")}`;
      window.location.href = `mailto:dagher.mustafa@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
