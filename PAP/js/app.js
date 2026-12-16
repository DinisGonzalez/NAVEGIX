/**
 * NAVEGIX — Lógica Global e Gestão de Progresso
 * Guarda progresso localmente (localStorage) sem expor dados sensíveis.
 */

const NAVEGIX_STORAGE_KEY = 'navegix_user_state_v1';

const NAVEGIX_BADGES = [
  { id: 'first_step', name: 'Primeiro Passo', desc: 'Concluíste o teu primeiro desafio na Academy.', icon: '🛡️' },
  { id: 'phishing_hunter', name: 'Caçador de Phishing', desc: 'Identificaste corretamente ataques de phishing no simulador.', icon: '🎣' },
  { id: 'quiz_master', name: 'Guardião Digital', desc: 'Alcançaste 80% ou mais no Quiz de Cibersegurança.', icon: '🏆' },
  { id: 'pass_pro', name: 'Mestre das Chaves', desc: 'Testaste uma palavra-passe forte no verificador.', icon: '🔐' },
  { id: 'link_detective', name: 'Detetive de Links', desc: 'Analisaste um link ou mensagem suspeita no Analisador.', icon: '🔍' }
];

const DEFAULT_STATE = {
  userName: 'Visitante',
  contact: '',
  role: 'Estudante',
  isLoggedIn: false,
  xp: 0,
  completedChallenges: [],
  quizBestScore: 0,
  badges: [],
  history: []
};

const NAVEGIX_ACCOUNTS_KEY = 'navegix_accounts_v1';
const NAVEGIX_NEWS_KEY = 'navegix_news_v1';
const NAVEGIX_CUSTOM_QUIZ_KEY = 'navegix_custom_quiz_v1';

const DEFAULT_NEWS = [
  {
    id: 'n1',
    severity: 'Crítico',
    badgeClass: 'badge-danger',
    date: '14/12/2026',
    source: 'Alerta NAVEGIX / Smishing',
    title: 'Nova vaga de SMS falsos em nome dos CTT a pedir taxas aduaneiras',
    summary: 'Estão a circular mensagens SMS com links ".xyz" a exigir pagamentos de 2,49€ para desbloquear encomendas. Nunca cliques nem introduzas dados de cartão.'
  },
  {
    id: 'n2',
    severity: 'Alerta',
    badgeClass: 'badge-warn',
    date: '11/12/2026',
    source: 'Segurança Bancária',
    title: 'Burla do comprador no MB WAY continua a fazer vítimas em plataformas de usados',
    summary: 'Recordamos: para receber dinheiro por MB WAY nunca precisas de aceitar um pedido de pagamento nem colocar o teu PIN.'
  },
  {
    id: 'n3',
    severity: 'Informativo',
    badgeClass: 'badge-info',
    date: '08/12/2026',
    source: 'Boas Práticas',
    title: 'Importância da Autenticação de Dois Fatores (2FA) em contas escolares e redes sociais',
    summary: 'Ativar 2FA através de uma app autenticadora reduz drasticamente o risco de roubo de conta mesmo quando uma palavra-passe é comprometida.'
  },
  {
    id: 'n4',
    severity: 'Alerta',
    badgeClass: 'badge-warn',
    date: '03/12/2026',
    source: 'Atualizações de Software',
    title: 'Atualiza o teu navegador e telemóvel para corrigir falhas recentes de segurança',
    summary: 'Manter o sistema operativo e o browser atualizados fecha vulnerabilidades exploradas por malware e sites maliciosos.'
  }
];

const NavegixApp = {
  getState() {
    try {
      const raw = localStorage.getItem(NAVEGIX_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_STATE };
    }
  },

  saveState(state) {
    localStorage.setItem(NAVEGIX_STORAGE_KEY, JSON.stringify(state));
    this.updateHeaderXP();
  },

  getLevel(xp) {
    if (xp >= 500) return { level: 5, title: 'Especialista NAVEGIX', next: 500 };
    if (xp >= 350) return { level: 4, title: 'Defensor Avançado', next: 500 };
    if (xp >= 200) return { level: 3, title: 'Guardião da Rede', next: 350 };
    if (xp >= 100) return { level: 2, title: 'Explorador Seguro', next: 200 };
    return { level: 1, title: 'Iniciante Digital', next: 100 };
  },

  addXP(amount, reason, challengeId = null) {
    const state = this.getState();
    if (challengeId && state.completedChallenges.includes(challengeId)) {
      return { state, awarded: false };
    }
    state.xp += amount;
    if (challengeId) {
      state.completedChallenges.push(challengeId);
    }
    state.history.unshift({
      date: new Date().toLocaleDateString('pt-PT'),
      action: reason,
      xp: amount
    });
    state.history = state.history.slice(0, 20);
    this.saveState(state);
    return { state, awarded: true };
  },

  unlockBadge(badgeId) {
    const state = this.getState();
    if (!state.badges.includes(badgeId)) {
      state.badges.push(badgeId);
      const badge = NAVEGIX_BADGES.find(b => b.id === badgeId);
      if (badge) {
        state.history.unshift({
          date: new Date().toLocaleDateString('pt-PT'),
          action: `Medalha desbloqueada: ${badge.name}`,
          xp: 0
        });
      }
      this.saveState(state);
      return true;
    }
    return false;
  },

  escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  isValidEmailOrPhone(value) {
    const v = value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    const cleanedPhone = v.replace(/[\s\-()]/g, '');
    const phoneOk = /^(\+?\d{9,15})$/.test(cleanedPhone);
    return { valid: emailOk || phoneOk, normalized: emailOk ? v.toLowerCase() : cleanedPhone, type: emailOk ? 'email' : (phoneOk ? 'phone' : null) };
  },

  checkStrongPassword(pwd) {
    const weak = ['123456', 'password', 'qwerty', 'admin', '12345678', 'abc123', 'navegix', 'portugal'];
    const checks = {
      len: pwd.length >= 12,
      upper: /[A-Z]/.test(pwd),
      lower: /[a-z]/.test(pwd),
      num: /[0-9]/.test(pwd),
      sym: /[^A-Za-z0-9]/.test(pwd),
      noWeak: pwd.length > 0 && !weak.some(w => pwd.toLowerCase().includes(w))
    };
    return {
      ok: Object.values(checks).every(Boolean),
      checks
    };
  },

  async hashPassword(pwd, salt) {
    const input = `${salt}::${pwd}`;
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(input);
      const hashBuf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fnv1a_${(h >>> 0).toString(16)}`;
  },

  getAccounts() {
    try {
      return JSON.parse(localStorage.getItem(NAVEGIX_ACCOUNTS_KEY) || '{}');
    } catch {
      return {};
    }
  },

  saveAccounts(accounts) {
    localStorage.setItem(NAVEGIX_ACCOUNTS_KEY, JSON.stringify(accounts));
  },

  getNews() {
    try {
      const raw = localStorage.getItem(NAVEGIX_NEWS_KEY);
      if (!raw) return [...DEFAULT_NEWS];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_NEWS];
    } catch {
      return [...DEFAULT_NEWS];
    }
  },

  saveNews(list) {
    localStorage.setItem(NAVEGIX_NEWS_KEY, JSON.stringify(list));
  },

  getCustomQuiz() {
    try {
      const raw = localStorage.getItem(NAVEGIX_CUSTOM_QUIZ_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveCustomQuiz(list) {
    localStorage.setItem(NAVEGIX_CUSTOM_QUIZ_KEY, JSON.stringify(list));
  },

  updateHeaderXP() {
    const pill = document.getElementById('header-xp-pill');
    if (!pill) return;
    const state = this.getState();
    const lvl = this.getLevel(state.xp);
    pill.textContent = `Nível ${lvl.level} • ${state.xp} XP`;
  },

  initNavigation() {
    const toggle = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('main-nav-links');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        nav.classList.toggle('open');
      });
    }
    this.updateHeaderXP();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  NavegixApp.initNavigation();
});
