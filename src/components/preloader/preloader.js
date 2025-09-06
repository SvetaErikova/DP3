function preloaderStart() {
  let preloader = document.querySelector('.preloader'),
    progressElement = document.querySelector('.preloader_progress'),
    title = document.querySelector('.preloader_title ')


  const words = [
    "doing process", "dining pigeons", "dream project", "ducks passing",
    "dramatic pause", "dynamic position", "doggy paddle", "daily praise",
    "definite position", "danger pony", "delightful prospects", "daring people",
    "different perspective", "diving point", "dancing privately", "deliberate posing"
  ];

  let currentState = 'default'; // 'default' или 'random'
  let animationInProgress = false;
  let startTime = Date.now();
  const MIN_DISPLAY_TIME = 4000;
  const WORD_DISPLAY_TIME = 500; // время показа каждого слова

  async function typeText(element, text, speed = 50) {
    for (let i = 0; i <= text.length; i++) {
      element.textContent = text.slice(0, i);
      await new Promise(resolve => setTimeout(resolve, speed));
    }
  }

  async function eraseText(element, speed = 30) {
    const text = element.textContent;
    for (let i = text.length; i >= 0; i--) {
      element.textContent = text.slice(0, i);
      await new Promise(resolve => setTimeout(resolve, speed));
    }
  }

  async function animateWordTransition() {
    if (animationInProgress) return;
    animationInProgress = true;

    if (currentState === 'default') {
      // Переход от default к random слову
      await eraseText(title);
      const randomWord = words[Math.floor(Math.random() * words.length)];
      await typeText(title, randomWord);
      currentState = 'random';
    } else {
      // Переход от random к default слову
      await eraseText(title);
      await typeText(title, "_dp3.0");
      currentState = 'default';
    }

    animationInProgress = false;
  }

  function updateProgress() {
    let progress = 0;
    let wordAnimationInterval;
    let progressInterval;

    // Запускаем анимацию слов
    function startWordAnimation() {
      // Сначала показываем default слово
      title.textContent = "_dp3.0";

      wordAnimationInterval = setInterval(async () => {
        if (!animationInProgress) {
          await animateWordTransition();
        }
      }, WORD_DISPLAY_TIME);
    }

    startWordAnimation();

    progressInterval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress >= 100) progress = 100;

      const elapsedTime = Date.now() - startTime;
      const isComplete = progress === 100 && elapsedTime >= MIN_DISPLAY_TIME;

      if (isComplete || (document.readyState === 'complete' && elapsedTime >= MIN_DISPLAY_TIME)) {
        clearInterval(progressInterval);
        clearInterval(wordAnimationInterval);

        // Завершаем анимацию - возвращаем к default слову
        const completeAnimation = async () => {
          if (currentState !== 'default') {
            await eraseText(title);
            await typeText(title, "_dp3.0", 40);
          }
          preloaderAfterLoad();
        };

        completeAnimation();
      }
    }, 200);
  }

  updateProgress()
  function preloaderAfterLoad() {
    const allTitles = document.querySelectorAll('.preloader_title');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    allTitles.forEach(title => {
      title.classList.add('load');
    });
    const animation = preloader.animate([
      { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' },
      { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' }
    ], {
      duration: 600,
      easing: 'ease-in-out'
    });
    animation.onfinish = () => {
      preloader.style.display = 'none';
      document.body.style.overflow = 'auto';
    };
  }
}

preloaderStart();


