// ===== 移动端菜单 =====
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

// ===== 返回顶部 =====
const backTop = document.getElementById('backTop');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 300);
  });
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== 数字滚动 =====
const nums = document.querySelectorAll('.num');
const animateNum = (el) => {
  const target = +el.dataset.target;
  let cur = 0;
  const step = Math.max(1, Math.floor(target / 50));
  const timer = setInterval(() => {
    cur += step;
    if (cur >= target) { cur = target; clearInterval(timer); }
    el.textContent = cur;
  }, 30);
};
if (nums.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateNum(e.target);
        observer.unobserve(e.target);
      }
    });
  });
  nums.forEach(n => observer.observe(n));
}

// ===== 手风琴 =====
document.querySelectorAll('.acc-header').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.parentElement.classList.toggle('open');
  });
});

// ===== 谣言粉碎机：用户输入追加到列表 =====
const mythForm = document.getElementById('mythForm');
if (mythForm) {
  mythForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const claim = document.getElementById('claim').value.trim();
    const truth = document.getElementById('truth').value.trim();
    const msg = document.getElementById('formMsg');

    if (!claim || !truth) {
      msg.textContent = '请填写说法和科学真相。';
      return;
    }
// ===== 春节安全自查表单 =====
const safetyForm = document.getElementById('safetyForm');
if (safetyForm) {
  safetyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const item = document.getElementById('safetyItem').value;
    const note = document.getElementById('safetyNote').value.trim();
    const map = {
      fire: '用火用电安全',
      food: '食品安全',
      traffic: '出行安全',
      firework: '烟花爆竹安全'
    };
    document.getElementById('safetyMsg').textContent =
      `已记录自查项：${map[item]}${note ? '（' + note + '）' : ''}，请继续保持安全过节。`;
    safetyForm.reset();
  });
}
    // 创建与原有格式一致的新卡片
    const card = document.createElement('div');
    card.className = 'myth-card';
    card.innerHTML = `
      <div class="myth-false"><span>✘</span> ${claim}</div>
      <div class="myth-true"><span>✔</span> ${truth}</div>
    `;

    // 追加到上方列表
    document.getElementById('mythList').appendChild(card);

    msg.textContent = '已添加到上方列表。';
    mythForm.reset();
  });
}

// ===== 滚动淡入 =====
const revealEls = document.querySelectorAll('.card, .stat-card, .section-title');
revealEls.forEach(el => el.classList.add('reveal'));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== 全站背景音乐（切页面不中断） =====
(function () {
  const BGM_SRC = 'audio/bgm.mp3';
  const KEY_TIME = 'bgmTime';
  const KEY_PLAYING = 'bgmPlaying';

  // 创建或复用隐藏 audio
  let bgm = document.getElementById('globalBgm');
  if (!bgm) {
    bgm = document.createElement('audio');
    bgm.id = 'globalBgm';
    bgm.src = BGM_SRC;
    bgm.loop = true;
    bgm.preload = 'auto';
    bgm.style.display = 'none';
    document.body.appendChild(bgm);
  }

  // 恢复播放进度与状态
  const savedTime = parseFloat(sessionStorage.getItem(KEY_TIME) || '0');
  const wasPlaying = sessionStorage.getItem(KEY_PLAYING) === '1';
  if (savedTime > 0) {
    bgm.currentTime = savedTime;
  }

  // 定义统一播放函数，方便按钮调用
  window.playBgm = function () {
    return bgm.play();
  };
  window.pauseBgm = function () {
    bgm.pause();
  };
  window.toggleBgm = function () {
    if (bgm.paused) {
      bgm.play().catch(err => console.log('播放失败：', err));
    } else {
      bgm.pause();
    }
  };

  // 如果上次是播放状态，尝试自动续播；被拦截则等首次点击
  if (wasPlaying) {
    bgm.play().catch(() => {
      document.addEventListener('click', () => {
        if (sessionStorage.getItem(KEY_PLAYING) === '1') {
          bgm.play().catch(() => {});
        }
      }, { once: true });
    });
  }

  // 定时保存进度
  setInterval(() => {
    sessionStorage.setItem(KEY_TIME, bgm.currentTime);
  }, 1000);

  // 离开页面保存状态
  window.addEventListener('beforeunload', () => {
    sessionStorage.setItem(KEY_TIME, bgm.currentTime);
    sessionStorage.setItem(KEY_PLAYING, bgm.paused ? '0' : '1');
  });

  // 绑定首页播放/暂停按钮
  const bgmToggle = document.getElementById('bgmToggle');
  if (bgmToggle) {
    bgmToggle.addEventListener('click', () => {
      window.toggleBgm();
    });
  }
})();