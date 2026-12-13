const smallletter = document.querySelector(".small_letter");
const mailBox = document.querySelector(".mail-box-container");

const main_cloud_v1 = document.querySelector(".main_cloud_v1");
const main_cloud_v2 = document.querySelector(".main_cloud_v2");
const main_cloud_v3 = document.querySelector(".main_cloud_v3");

const small_cloud_left = document.querySelector(".small_cloud_left");
const medium_cloud_left = document.querySelector(".medium_cloud_left");
const small_cloud_right = document.querySelector(".small_cloud_right");
const medium_cloud_right = document.querySelector(".medium_cloud_right");

const stars = document.querySelector(".stars");
let starFrame = 1;
let starInterval;

const envelope = document.querySelector(".envelope_close");

const openEnvelope = document.querySelector(".envelope_open");

const letterHitbox = document.querySelector(".letter_hitbox");

const letterContainer = document.querySelector(".main_letter-container");

const letterContent = document.querySelector(".letter_content");

const letterMessage = document.querySelector(".letter_message");
const letterSong = document.querySelector(".letter_song");
const songLabel = document.querySelector(".song_label");
let copyTimeout;

const messages = [
  {
    text: "Желаю, чтобы сегодня никто не высасывал из тебя энергию, как из меня эта песня...",
    song: "vampire",
  },
  {
    text: "Пусть сегодня хотя бы одна сомнительная идея окажется гениальной. А если нет, то хотя бы эта песня должна помочь тебе представить себя в роли школьной сучки.",
    song: "bad idea right?",
  },
  {
    text: "Пусть сегодня у тебя будет достаточно сил, чтобы сделать то, что ты давно откладывал, не смотря на крайне унылую песню сегодняшнего дня.",
    song: "hope ur ok",
  },
  {
    text: "Если сегодняшний день окажется дерьмовым, пусть хотя бы песня об очередном мудозвоне великовозрастной певички поможет тебе почувствовать себя лучше.",
    song: "brutal",
  },
  {
    text: "Желаю найти что-нибудь настолько интересное, чтобы ты стал этим также одержим, как и она бывшей какого-то очередного тюбика.",
    song: "obsessed",
  },
  {
    text: "Желаю найти что-нибудь настолько интересное, чтобы ты стал этим также одержим, как и она бывшей какого-то очередного тюбика.",
    song: "jealousy, jealousy",
  },
  {
    text: "Необязательно иметь грандиозные планы на будущее. Иногда достаточно просто хорошо провести сегодняшний день, но лучше под ту же песню, только от Katty Perry.",
    song: "teenage dream",
  },
  {
    text: "Желаю тебе не устроить сегодня миру третью мировую, просто потому что твой тюбик сосался с какой-то старшеклассницей.",
    song: "love is embarrassing",
  },
  {
    text: "Желаю тебе быть просто самим собой, не думая о том, как ты выглядишь со стороны, а вообще блэкпилл - база, не понимаю, о чем она тут поет.",
    song: "pretty isn’t pretty",
  },
  {
    text: "Пусть сегодня не придётся изображать хорошее настроение, когда хочется послать всё к чёрту, надеюсь, песня про то, какая ты проамериканская сучка тебе в этом поможет.",
    song: "all-american bitch",
  },
  {
    text: "Пусть сегодня найдётся время не только на обязательства, но и на что-нибудь исключительно для себя, а у нас на линии очередная унылая песня...",
    song: "making the bed",
  },
  {
    text: "Пусть сегодня ты будешь хотеть чего-то так сильно, как эта женщина очередного тюбика, ну, хотя бы в новом альбоме она наконец-то выпустилась из школы.",
    song: "stupid song",
  },
  {
    text: "Пусть сегодня вдохновение появится в самый неожиданный момент и превратится во что-нибудь крутое, явно не в эту непонятную и странную песню.",
    song: "girl i’ve always been",
  },
  {
    text: "Желаю сегодня сделать хотя бы одну вещь, результатом которой ты будешь по-настоящему доволен, кстати, странно, что мы не смотрели Голодные игры, она целый клип сняла для них.",
    song: "Can’t Catch Me Now",
  },
  {
    text: "Пусть сегодняшний день будет чуточку лучше вчерашнего, даже если вчерашний и так был неплохим, а на линии очередные пиздострадания по мужику...",
    song: "happier",
  },
];

const letterButton = document.querySelector(".letter_button");
const readButton = document.querySelector(".read_button");

const heading = document.querySelector("h1");

const today = new Date().toLocaleDateString("ru-RU");
const letterRead = localStorage.getItem("letterRead");

let mailboxEmpty = false;

smallletter.addEventListener("click", () => {
  smallletter.style.display = "none";
  mailBox.classList.add("is-faded");
  // small_cloud_left.classList.add("is-visible");
  // medium_cloud_left.classList.add("is-visible");
  // small_cloud_right.classList.add("is-visible");
  // medium_cloud_right.classList.add("is-visible");

  // setTimeout(() => {
  //   main_cloud.src = "images/Main Cloud v2.png";
  // }, 200);
  // setTimeout(() => {
  //   main_cloud.src = "images/Main Cloud v3.png";
  // }, 350);
  // setTimeout(() => {
  //   main_cloud.classList.remove("is-visible");
  // }, 1500);

  main_cloud_v1.classList.add("is-visible");

  setTimeout(() => {
    main_cloud_v1.classList.remove("is-visible");
    main_cloud_v2.classList.add("is-visible");
  }, 400);
  setTimeout(() => {
    main_cloud_v2.classList.remove("is-visible");
    main_cloud_v3.classList.add("is-visible");
  }, 800);
  setTimeout(() => {
    main_cloud_v3.classList.add("is-ending");
    main_cloud_v3.classList.remove("is-visible");
  }, 1800);

  setTimeout(() => {
    small_cloud_left.classList.add("is-visible");
  }, 100);
  setTimeout(() => {
    small_cloud_left.classList.add("is-dissolving");
  }, 900);
  setTimeout(() => {
    small_cloud_left.classList.remove("is-visible");
  }, 4000);

  setTimeout(() => {
    medium_cloud_left.classList.add("is-visible");
  }, 150);
  setTimeout(() => {
    medium_cloud_left.classList.add("is-dissolving");
  }, 950);
  setTimeout(() => {
    medium_cloud_left.classList.remove("is-visible");
  }, 4000);

  setTimeout(() => {
    small_cloud_right.classList.add("is-visible");
  }, 150);
  setTimeout(() => {
    small_cloud_right.classList.add("is-dissolving");
  }, 950);
  setTimeout(() => {
    small_cloud_right.classList.remove("is-visible");
  }, 4000);

  setTimeout(() => {
    medium_cloud_right.classList.add("is-visible");
  }, 150);
  setTimeout(() => {
    medium_cloud_right.classList.add("is-dissolving");
  }, 1000);
  setTimeout(() => {
    medium_cloud_right.classList.remove("is-visible");
  }, 4100);

  stars.classList.add("is-visible");

  starInterval = setInterval(() => {
    starFrame = starFrame + 1;
    if (starFrame > 3) {
      starFrame = 1;
    }

    if (starFrame === 3) {
      stars.src = "images/Stars v3.png";
    } else {
      stars.src = `images/Stars v${starFrame}.png`;
    }
  }, 200);

  envelope.classList.add("is-visible");
});

envelope.addEventListener("click", () => {
  envelope.style.display = "none";
  openEnvelope.classList.add("is-visible");
});

letterHitbox.addEventListener("click", () => {
  letterContainer.classList.add("is-lifted");
  letterHitbox.disabled = true;
  letterHitbox.style.display = "none";

  localStorage.setItem("letterIndex", randomIndex);
  localStorage.setItem("letterRead", new Date().toLocaleDateString("ru-RU"));

  setTimeout(() => {
    openEnvelope.classList.add("is-leaving");
  }, 500);

  setTimeout(() => {
    letterContainer.classList.add("is-centered");
  }, 1100);

  setTimeout(() => {
    letterContent.classList.add("is-visible");
  }, 1600);
});

const savedIndex = localStorage.getItem("letterIndex");

let randomIndex;

if (letterRead === today && savedIndex !== null) {
  randomIndex = Number(savedIndex);
} else {
  randomIndex = Math.floor(Math.random() * messages.length);
}

letterMessage.textContent = messages[randomIndex].text;
letterSong.textContent = `Olivia Rodrigo — ${messages[randomIndex].song}`;

letterSong.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(letterSong.textContent);

    songLabel.textContent = "Скопировано!";

    clearTimeout(copyTimeout);

    copyTimeout = setTimeout(() => {
      songLabel.textContent = "Песня сегодняшнего дня";
    }, 2000);
  } catch (error) {
    console.error("Не удалось скопировать песню:", error);
  }
});
readButton.addEventListener("click", () => {
  readButton.classList.remove("is-visible");
  mailBox.classList.add("is-faded");
  mailboxEmpty = false;

  openEnvelope.classList.add("is-visible", "is-rereading");

  letterHitbox.style.display = "none";

  letterContainer.classList.add("is-lifted", "is-centered", "is-closing");

  letterContent.classList.add("is-visible");

  letterButton.textContent = "Закрыть";
  letterButton.style.display = "none";

  void letterContainer.offsetWidth;

  letterContainer.classList.remove("is-closing");

  setTimeout(() => {
    letterButton.style.display = "";
  }, 500);
});

letterButton.addEventListener("click", () => {
  letterButton.style.display = "none";
  letterContainer.classList.add("is-closing");

  setTimeout(() => {
    openEnvelope.classList.remove("is-visible", "is-rereading");
    letterContent.classList.remove("is-visible");
    clearInterval(starInterval);
    stars.classList.remove("is-visible");
    mailBox.classList.remove("is-faded");
    heading.textContent = "Увидимся завтра!";
    readButton.classList.add("is-visible");
    mailboxEmpty = true;
  }, 500);
});

if (letterRead === today) {
  smallletter.style.display = "none";
  heading.textContent = "Увидимся завтра!";

  if (savedIndex !== null) {
    readButton.classList.add("is-visible");
  }

  mailboxEmpty = true;
}

setInterval(() => {
  const currentDate = new Date().toLocaleDateString("ru-RU");
  const savedDate = localStorage.getItem("letterRead");

  if (mailboxEmpty === true && savedDate !== currentDate) {
    location.reload();
  }
}, 1000);
