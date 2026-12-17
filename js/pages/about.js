import {
  renderHeader,
  renderClosingCTA,
  renderFooter,
  initRevealObserver
} from '../components/shell.js';

renderHeader('about');
renderClosingCTA({
  heading: 'Looking for a strategic digital partner?',
  body: 'Tell me about your business goals and let us architect a digital solution built to perform.',
  ctaLabel: 'Start a Conversation'
});
renderFooter();

const printCvBtn = document.getElementById('print-cv-btn');
if (printCvBtn) {
  printCvBtn.addEventListener('click', () => {
    window.print();
  });
}

initRevealObserver();
