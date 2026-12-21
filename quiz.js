// 互动问答判分（5 题，提交后显示答案）
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
const answerArea = document.getElementById('answerArea');

const answers = { q1: 'B', q2: 'B', q3: 'A', q4: 'B', q5: 'C' };

if (quizForm) {
  quizForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let score = 0;
    const total = Object.keys(answers).length;

    // 检查是否每题都选了
    for (const key in answers) {
      const selected = document.querySelector(`input[name="${key}"]:checked`);
      if (!selected) {
        quizResult.textContent = `还有题目未作答，请先完成第 ${key.slice(1)} 题。`;
        answerArea.style.display = 'none';
        return;
      }
      if (selected.value === answers[key]) {
        score++;
      }
    }

    // 显示得分
    quizResult.textContent =
      `您答对了 ${score} / ${total} 题，` +
      (score === total
        ? '太棒了，春节科学知识掌握得很扎实！'
        : score >= total - 2
          ? '不错，再复习一下会更棒。'
          : '继续加油，可以回到页面再复习一下哦。');

    // 提交后才显示答案表格
    answerArea.style.display = 'block';
  });
}