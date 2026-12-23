const chapters = [
  {
    title: 'The beginning',
    text: 'Molly, friendship with you makes even an ordinary school day worth remembering. I’m glad our paths crossed.',
    sign: 'A friendship worth keeping'
  },
  {
    title: 'The rivalry',
    text: 'We push each other to think harder and aim higher. Every challenge is a chance to learn, and every win deserves respect.',
    sign: 'A little competition, a lot of respect'
  },
  {
    title: 'The alliance',
    text: 'When we work together, our different ideas make the result stronger. I’m grateful to have you as both a teammate and a rival.',
    sign: 'Better together'
  },
  {
    title: 'What comes next',
    text: 'There are more lessons, laughs, and challenges ahead. Whatever comes next, I’m rooting for you, Molly.',
    sign: 'To the next chapter'
  }
];

const tabs = Array.from(document.querySelectorAll('[data-tab]'));
function selectChapter(index, focus = false) {
  const chapter = chapters[index];
  const panel = document.getElementById('chapter-panel');
  panel.classList.remove('is-changing');
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  document.getElementById('chapter-panel').setAttribute('aria-labelledby', tabs[index].id);
  document.getElementById('chapter-number').textContent = 'CHAPTER 0' + (index + 1);
  document.getElementById('chapter-title').textContent = chapter.title;
  document.getElementById('chapter-text').textContent = chapter.text;
  document.getElementById('chapter-sign').textContent = chapter.sign;
  // Restart the transition when a different chapter is selected.
  void panel.offsetWidth;
  panel.classList.add('is-changing');
  if (focus) tabs[index].focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectChapter(i));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (i + 1) % tabs.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectChapter(next, true);
    }
  });
});

const letter = document.getElementById('letter');
document.querySelectorAll('[data-letter]').forEach(button => {
  button.addEventListener('click', () => {
    if (!letter.open) letter.showModal();
  });
});
document.querySelectorAll('.close, .close-bottom').forEach(button => {
  button.addEventListener('click', () => letter.close());
});
letter.addEventListener('click', event => {
  if (event.target === letter) letter.close();
});

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.documentElement.classList.add('reveal-ready');
  sections.forEach(section => observer.observe(section));
}
