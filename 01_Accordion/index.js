const answers = document.querySelectorAll('.answer');
const questions = document.querySelectorAll('.question');
const contentBox = document.querySelector('.content-box');

function closeAll() {
  answers.forEach(answer => answer.classList.remove('open'));
  questions.forEach(question => {
    question.querySelector('.up-arrow').classList.remove('open');
    question.querySelector('.down-arrow').classList.remove('close');
  });
}

questions.forEach(question => {
  question.addEventListener('click', event => {
    event.stopPropagation(); // Prevent document listener from firing

    const answer = question.nextElementSibling;
    const isOpen = answer.classList.contains('open');

    closeAll();

    if (!isOpen) {
      // Open clicked
      answer.classList.add('open');
      question.querySelector('.up-arrow').classList.add('open');
      question.querySelector('.down-arrow').classList.add('close');
    }
  });
});

// Close all when clicking outside accordion
document.addEventListener('click', event => {
  if (!contentBox.contains(event.target)) {
    closeAll();
  }
});



