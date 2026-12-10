
const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
const searchButton = document.querySelector(".search-toggle");
const searchPanel = document.querySelector(".search-panel");
const toast = document.querySelector(".toast");

menuButton?.addEventListener("click", () => {
  const opened = mobileNav?.classList.toggle("open") || false;
  menuButton.setAttribute("aria-expanded", String(opened));
});

mobileNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

searchButton?.addEventListener("click", () => {
  searchPanel?.classList.toggle("open");
  if (searchPanel?.classList.contains("open")) {
    searchPanel.querySelector("input")?.focus();
  }
});

document.addEventListener("click", event => {
  if (
    searchPanel &&
    searchButton &&
    !searchPanel.contains(event.target) &&
    !searchButton.contains(event.target)
  ) {
    searchPanel.classList.remove("open");
  }
});

const signContent = {
  "Koç": ["♈", "Bugün cesaretiniz ve enerjiniz ön planda. Yeni bir adım atmadan önce planınızı netleştirin."],
  "Boğa": ["♉", "Maddi konular ve kişisel konforunuz gündemde. Sabırlı kararlar size iyi gelecek."],
  "İkizler": ["♊", "İletişim trafiğiniz artıyor. Yeni fikirler ve beklenmedik haberler gününüze yön verebilir."],
  "Yengeç": ["♋", "Bugün duygularınız ve sezgileriniz ön planda. Kendinize vakit ayırın, yeni başlangıçlar için cesur olun."],
  "Aslan": ["♌", "Yaratıcılığınız yükseliyor. Kendinizi göstermekten çekinmeyin, ancak çevrenizi de dinleyin."],
  "Başak": ["♍", "Düzenlemek istediğiniz konular için verimli bir gün. Küçük ayrıntılar büyük fark yaratabilir."],
  "Terazi": ["♎", "İlişkilerde denge kurmak önem kazanıyor. Açık ve sakin iletişim size yol gösterecek."],
  "Akrep": ["♏", "Sezgileriniz güçlü. Ertelediğiniz bir konuyu kararlılıkla ele alabilirsiniz."],
  "Yay": ["♐", "Yeni planlar ve keşif isteği öne çıkıyor. Ufkunuzu genişletecek fırsatlara açık olun."],
  "Oğlak": ["♑", "Hedeflerinize odaklanmak için uygun bir gün. Sorumluluklarınızı öncelik sırasına koyun."],
  "Kova": ["♒", "Farklı fikirleriniz dikkat çekebilir. Yenilikçi yaklaşımınızı somut bir plana dönüştürün."],
  "Balık": ["♓", "İç sesinize kulak verin. Dinlenmek ve yaratıcı uğraşlara zaman ayırmak iyi gelebilir."]
};

const dailySign = document.querySelector(".daily-sign");

document.querySelectorAll(".zodiac-card").forEach(card => {
  card.addEventListener("click", event => {
    event.preventDefault();

    const sign = card.dataset.sign;
    const content = signContent[sign];

    if (!content || !dailySign) return;

    document.querySelectorAll(".zodiac-card").forEach(item => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");

    const image = dailySign.querySelector("img");
    const heading = dailySign.querySelector("h2");
    const paragraph = dailySign.querySelector("p");
    const label = dailySign.querySelector("span");

    if (image) {
      image.src = card.querySelector("img")?.src || "";
      image.alt = `${sign} burcu`;
    }

    if (heading) heading.innerHTML = `${sign} <b>${content[0]}</b>`;
    if (paragraph) paragraph.textContent = content[1];
    if (label) label.textContent = "Seçilen Burç";
  });
});

const tickerNews = [
  {time:"12:26",text:"İstanbul’da ulaşımda yeni düzenleme yürürlüğe girdi."},
  {time:"12:10",text:"Türkiye, Euro 2028’e ev sahipliği için başvuru yaptı."},
  {time:"11:45",text:"Ekonomi yönetiminden piyasaları ilgilendiren yeni açıklama."},
  {time:"11:20",text:"Büyükşehirlerde yeni ulaşım projeleri hayata geçiriliyor."},
  {time:"10:55",text:"Teknoloji sektöründe yeni yatırım kararları açıklandı."}
];

let tickerIndex = 0;

const tickerItems = document.querySelectorAll(".ticker-item");
const tickerTimes = document.querySelectorAll(".ticker-item time");
const tickerTexts = document.querySelectorAll(".ticker-item span");

function updateTicker() {
  tickerItems.forEach((item, index) => {
    const news = tickerNews[(tickerIndex + index) % tickerNews.length];

    if (tickerTimes[index]) tickerTimes[index].textContent = news.time;
    if (tickerTexts[index]) tickerTexts[index].textContent = news.text;
  });
}

document.querySelector(".ticker-next")?.addEventListener("click", () => {
  tickerIndex = (tickerIndex + 1) % tickerNews.length;
  updateTicker();
});

document.querySelector(".ticker-prev")?.addEventListener("click", () => {
  tickerIndex = (tickerIndex - 1 + tickerNews.length) % tickerNews.length;
  updateTicker();
});

updateTicker();

document.querySelector(".search-panel button")?.addEventListener("click", () => {
  const value = searchPanel?.querySelector("input")?.value.trim();

  if (value) {
    if (toast) {
      toast.textContent = `"${value}" için arama demo olarak hazırlandı.`;
      toast.classList.add("show");

      window.setTimeout(() => {
        toast.classList.remove("show");
      }, 2400);
    }
  }
});

document.querySelectorAll('a[href="#"]').forEach(link => {
  if (link.closest(".zodiac-card")) return;

  link.addEventListener("click", event => {
    if (link.classList.contains("brand")) return;
    event.preventDefault();
  });
});

const assetCandidates = {
  ".weather-bg": [
    "image/assets/weather.webp",
    "image/assets/weather.jpg",
    "image/assets/weather.png",
    "image/assets/weather"
  ],
  ".astro-backdrop": [
    "image/assets/astrology.webp",
    "image/assets/astrology.jpg",
    "image/assets/astrology.png",
    "image/assets/astrology"
  ]
};

Object.entries(assetCandidates).forEach(([selector, candidates]) => {
  const element = document.querySelector(selector);

  if (!element) return;

  let index = 0;

  const test = () => {
    if (index >= candidates.length) return;

    const url = candidates[index++];
    const image = new Image();

    image.onload = () => {
      const overlay = selector === ".weather-bg"
        ? "linear-gradient(90deg,rgba(3,13,22,.78),rgba(3,13,22,.45))"
        : "linear-gradient(90deg,rgba(22,7,39,.78),rgba(23,7,40,.65))";

      element.style.backgroundImage = `${overlay},url("${url}")`;
    };

    image.onerror = test;
    image.src = url;
  };

  test();
});

const logo = document.querySelector(".brand-image");
const brand = document.querySelector(".brand");

if (logo && brand) {
  const logoCandidates = [
    "image/assets/logo.webp",
    "image/assets/logo.png",
    "image/assets/logo.jpg",
    "image/assets/logo.svg"
  ];

  let current = 0;

  const loadLogo = () => {
    if (current >= logoCandidates.length) {
      brand.classList.remove("has-logo");
      return;
    }

    logo.onload = () => {
      brand.classList.add("has-logo");
    };

    logo.onerror = () => {
      current++;
      loadLogo();
    };

    logo.src = logoCandidates[current];
  };

  loadLogo();
}

document.addEventListener("DOMContentLoaded", () => {
  const editorialCards = [...document.querySelectorAll(".editorial-card")];
  const newsCards = [...document.querySelectorAll(".news-card")];
  const authors = [...document.querySelectorAll(".authors > a")];
  const authorsBox = document.querySelector(".authors");

  if (editorialCards.length === 2 && newsCards.length) {
    const stories = [...editorialCards, ...newsCards].map(card => {
      const image = card.querySelector("img");
      const title = card.querySelector("h2, h3");
      const description = card.querySelector("p");
      const category = card.querySelector(".eyebrow");

      return {
        image: image?.src || "",
        alt: image?.alt || "",
        title: title?.textContent.trim() || "",
        description: description?.textContent.trim() || "",
        category: category?.textContent.trim() || "GÜNDEM"
      };
    }).filter(story => story.image && story.title);

    if (stories.length >= 2) {
      let currentSlide = 0;
      let sliderTimer;

      const controls = document.createElement("div");
      controls.className = "editorial-slider-controls";
      controls.innerHTML = `
        <button type="button" class="editorial-prev" aria-label="Önceki haber">‹</button>
        <div class="editorial-slider-dots"></div>
        <button type="button" class="editorial-next" aria-label="Sonraki haber">›</button>
      `;

      const cardsParent = editorialCards[0].parentElement;
      cardsParent.appendChild(controls);

      controls.style.gridColumn = "1 / 3";

      const dotsContainer = controls.querySelector(".editorial-slider-dots");
      const slideCount = Math.ceil(stories.length / 2);

      for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `${i + 1}. slayt`);
        dot.addEventListener("click", () => {
          showSlide(i);
          restartSlider();
        });

        dotsContainer.appendChild(dot);
      }

      function updateCard(card, story) {
        card.classList.add("is-changing");

        window.setTimeout(() => {
          const image = card.querySelector("img");
          const heading = card.querySelector("h2, h3");
          const eyebrow = card.querySelector(".eyebrow");
          const paragraph = card.querySelector("p");

          if (image) {
            image.src = story.image;
            image.alt = story.alt;
          }

          if (heading) heading.textContent = story.title;
          if (eyebrow) eyebrow.textContent = story.category;
          if (paragraph) paragraph.textContent = story.description;

          card.classList.remove("is-changing");
        }, 300);
      }

      function showSlide(index) {
        currentSlide = (index + slideCount) % slideCount;

        editorialCards.forEach((card, position) => {
          const storyIndex = (currentSlide * 2 + position) % stories.length;
          updateCard(card, stories[storyIndex]);
        });

        [...dotsContainer.children].forEach((dot, position) => {
          dot.classList.toggle("active", position === currentSlide);
          dot.setAttribute("aria-current", position === currentSlide ? "true" : "false");
        });
      }

      function startSlider() {
        window.clearInterval(sliderTimer);

        if (slideCount > 1) {
          sliderTimer = window.setInterval(() => {
            showSlide(currentSlide + 1);
          }, 6000);
        }
      }

      function restartSlider() {
        startSlider();
      }

      controls.querySelector(".editorial-prev").addEventListener("click", () => {
        showSlide(currentSlide - 1);
        restartSlider();
      });

      controls.querySelector(".editorial-next").addEventListener("click", () => {
        showSlide(currentSlide + 1);
        restartSlider();
      });

      cardsParent.addEventListener("mouseenter", () => {
        window.clearInterval(sliderTimer);
      });

      cardsParent.addEventListener("mouseleave", startSlider);

      showSlide(0);
      startSlider();
    }
  }

  if (authors.length && authorsBox) {
    const detail = document.createElement("div");
    detail.className = "author-detail";
    detail.hidden = true;
    authorsBox.appendChild(detail);

    authors.forEach(author => {
      author.addEventListener("click", event => {
        event.preventDefault();

        const name = author.querySelector("b")?.textContent.trim() || "";
        const category = author.querySelector("small")?.textContent.trim() || "";

        authors.forEach(item => item.classList.remove("is-active"));
        author.classList.add("is-active");

        detail.replaceChildren();

        const heading = document.createElement("b");
        heading.textContent = name;

        const description = document.createElement("p");
        description.textContent = category + " alanında yazar.";

        detail.append(heading, description);
        detail.hidden = false;
      });
    });
  }
});

