const STORAGE_KEY = 'comfortDogGame';

const defaultState = {
  breed: null,
  breedEmoji: null,
  trainingDone: 0,
  trainingTotal: 5,
  serviceCount: 0,
  maxPart: 1,
  completedParts: []
};

function loadState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
  } catch {
    return { ...defaultState };
  }
}

function saveState(state) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetGame() {
  sessionStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(STORAGE_KEY);
}

function handleGameReset() {
  resetGame();
  initSidebars();
  window.dispatchEvent(new Event('comfortDogReset'));
}

function completePart(partNum, extra = {}) {
  const state = { ...loadState(), ...extra };
  if (!state.completedParts.includes(partNum)) {
    state.completedParts.push(partNum);
  }
  state.maxPart = Math.max(state.maxPart, partNum + 1);
  saveState(state);
  return state;
}

function isPartUnlocked(partNum) {
  const state = loadState();
  return partNum <= state.maxPart;
}

function isPartCompleted(partNum) {
  return loadState().completedParts.includes(partNum);
}

const stageNames = ['', '出生', '训练', '售卖', '服务', '完成'];

function renderProfile(container) {
  const state = loadState();
  const current = state.completedParts.length >= 4 ? 5 : state.maxPart;

  container.innerHTML = `
    <h3>📋 游客档案</h3>
    <div class="profile-item"><strong>品种：</strong>${state.breed ? state.breedEmoji + ' ' + state.breed : '未选择'}</div>
    <div class="profile-item"><strong>训练进度：</strong>${state.trainingDone > 0 ? state.trainingDone + ' / ' + state.trainingTotal : '—'}</div>
    <div class="profile-item"><strong>当前阶段：</strong>${stageNames[current]}</div>
    <div class="profile-item"><strong>服务人数：</strong>${state.serviceCount}</div>
    <div class="profile-item" style="margin-top:12px;font-size:0.78rem;color:#888;">
      完成全部阶段可获得「合格抚慰犬」称号。
    </div>
    <button type="button" class="btn btn-outline btn-reset-profile" style="margin-top:14px;width:100%;font-size:0.82rem;padding:8px 12px;">
      重新开始
    </button>
  `;

  const resetBtn = container.querySelector('.btn-reset-profile');
  if (resetBtn) {
    resetBtn.addEventListener('click', handleGameReset);
  }
}

function renderFacts(container) {
  container.innerHTML = `
    <h3>🐾 抚慰犬现状</h3>
    <div class="fact-item">🇨🇳 中国抚慰犬数量极少，远不能满足青少年心理健康服务需求。</div>
    <div class="fact-item">📊 研究表明，与抚慰犬互动可使青少年焦虑量表评分平均降低 <strong>24%</strong>。</div>
    <div class="fact-item">🏫 北京、上海、深圳等地已有 <strong>30+</strong> 所学校开展抚慰犬进校园项目。</div>
    <div class="fact-item">⏱ 一只合格抚慰犬的训练周期通常需要 <strong>18～24 个月</strong>。</div>
    <div class="fact-item">💚 主要服务对象：抑郁症青少年、焦虑症患者、自闭症儿童等。</div>
    <div class="fact-item">📌 中国尚未有全国统一的抚慰犬认证标准，行业仍处早期阶段。</div>
    <div class="fact-item" style="margin-top:12px;font-size:0.78rem;color:#888;">以上数据来源于公开报道，仅供参考。</div>
  `;
}

function initSidebars() {
  const left = document.getElementById('sidebar-left');
  const right = document.getElementById('sidebar-right');
  if (left) renderProfile(left);
  if (right) renderFacts(right);
}

document.addEventListener('DOMContentLoaded', initSidebars);
