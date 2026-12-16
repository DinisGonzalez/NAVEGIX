/**
 * NAVEGIX — Verificador Local de Palavras-passe e Analisador Educativo de Links/Mensagens
 */

const COMMON_WEAK = ['123456', 'password', 'qwerty', 'admin', '12345678', 'abc123', 'navegix', 'portugal'];

function evaluatePassword(pwd) {
  const checks = {
    len: pwd.length >= 12,
    upper: /[A-Z]/.test(pwd),
    lower: /[a-z]/.test(pwd),
    num: /[0-9]/.test(pwd),
    sym: /[^A-Za-z0-9]/.test(pwd),
    common: pwd.length > 0 && !COMMON_WEAK.some(w => pwd.toLowerCase().includes(w))
  };

  let score = 0;
  if (pwd.length >= 8) score += 15;
  if (checks.len) score += 25;
  if (checks.upper) score += 15;
  if (checks.lower) score += 10;
  if (checks.num) score += 15;
  if (checks.sym) score += 20;
  if (!checks.common && pwd.length > 0) score = Math.min(score, 25);

  const setCheckUI = (id, ok) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = ok ? 'ok' : 'no';
    el.textContent = `${ok ? '✓' : '○'} ${el.textContent.slice(2)}`;
  };

  setCheckUI('chk-len', checks.len);
  setCheckUI('chk-upper', checks.upper);
  setCheckUI('chk-lower', checks.lower);
  setCheckUI('chk-num', checks.num);
  setCheckUI('chk-sym', checks.sym);
  setCheckUI('chk-common', checks.common);

  const bar = document.getElementById('pwd-strength-bar');
  const label = document.getElementById('pwd-strength-label');
  const tip = document.getElementById('pwd-tip');

  bar.style.width = `${score}%`;

  if (pwd.length === 0) {
    label.textContent = 'A aguardar...';
    label.style.color = 'var(--text-primary)';
    bar.style.background = 'var(--accent-primary)';
    tip.textContent = 'Dica: Usa uma frase-passe fácil de memorizar combinando palavras, números e símbolos.';
    return;
  }

  if (score < 45) {
    label.textContent = 'Fraca';
    label.style.color = '#dc2626';
    bar.style.background = 'var(--accent-danger)';
    tip.textContent = 'Recomendação: Aumenta o comprimento para 12+ caracteres e evita sequências comuns.';
  } else if (score < 80) {
    label.textContent = 'Média';
    label.style.color = '#d97706';
    bar.style.background = 'var(--accent-warning)';
    tip.textContent = 'Bom caminho! Adiciona símbolos ou mais caracteres para maior resistência.';
  } else {
    label.textContent = 'Forte';
    label.style.color = '#059669';
    bar.style.background = 'var(--accent-success)';
    tip.textContent = 'Excelente! Esta palavra-passe tem ótima complexidade. Lembra-te de ativar também 2FA.';
    NavegixApp.unlockBadge('pass_pro');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const pwdInput = document.getElementById('pwd-input');
  const toggleBtn = document.getElementById('pwd-toggle-vis');
  pwdInput?.addEventListener('input', () => evaluatePassword(pwdInput.value));
  toggleBtn?.addEventListener('click', () => {
    const isHidden = pwdInput.type === 'password';
    pwdInput.type = isHidden ? 'text' : 'password';
    toggleBtn.textContent = isHidden ? 'Ocultar' : 'Mostrar';
  });

  const analyzerInput = document.getElementById('analyzer-input');
  const analyzerBtn = document.getElementById('analyzer-btn');
  const analyzerRes = document.getElementById('analyzer-result');

  function runAnalyzer(text) {
    const raw = text.trim();
    if (!raw) return;
    const lower = raw.toLowerCase();
    const flags = [];

    if (lower.includes('http://')) {
      flags.push('Usa HTTP sem cifragem (falta o "S" de HTTPS).');
    }
    if (/\.(xyz|top|ru|tk|info|click)\b/.test(lower)) {
      flags.push('Contém uma terminação de domínio frequentemente associada a campanhas suspeitas (.xyz, .top, .ru, etc.).');
    }
    if (/https?:\/\/\d{1,3}(?:\.\d{1,3}){3}/.test(lower)) {
      flags.push('Usa um endereço IP numérico em vez de um nome de domínio oficial.');
    }
    if (/(urgente|bloquead|imediat|24 horas|3 horas|prémio|premio|grátis|gratis)/.test(lower)) {
      flags.push('Usa palavras de urgência ou promessas de prémios para pressionar a vítima.');
    }
    if (/(pin|palavra-passe|password|cartão|cartao|nib|iban|código|codigo)/.test(lower)) {
      flags.push('Solicita dados sensíveis (PIN, palavra-passe, cartão ou códigos).');
    }

    NavegixApp.unlockBadge('link_detective');
    analyzerRes.style.display = 'block';
    if (flags.length > 0) {
      analyzerRes.className = 'alert alert-danger';
      analyzerRes.innerHTML = `<strong>🚨 Sinais de alerta detetados (${flags.length}):</strong><ul style="margin-top:0.4rem;padding-left:1.2rem;">${flags.map(f => `<li>${NavegixApp.escapeHTML(f)}</li>`).join('')}</ul>`;
    } else {
      analyzerRes.className = 'alert alert-success';
      analyzerRes.innerHTML = '<strong>✅ Sem sinais óbvios detetados</strong> nesta análise básica. Mesmo assim, confirma sempre se o domínio pertence à entidade oficial.';
    }
  }

  if (analyzerBtn) {
    analyzerBtn.addEventListener('click', () => runAnalyzer(analyzerInput.value));
    document.querySelectorAll('.analyzer-sample').forEach(btn => {
      btn.addEventListener('click', () => {
        analyzerInput.value = btn.dataset.sample;
        runAnalyzer(btn.dataset.sample);
      });
    });
  }
});
