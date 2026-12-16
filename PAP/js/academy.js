/**
 * NAVEGIX Academy — Plataforma Prática Estilo TryHackMe
 * Salas progressivas, AttackBox (Terminal Linux, Nmap, Web Target, CyberChef, SIEM),
 * Simulador de Ataques, Ligar Conceitos, Quiz Técnico e Classificação.
 */

const ACADEMY_ROOMS = [
  {
    id: 'room_phishing_forensics',
    icon: '🎣',
    title: 'Sala 1: Phishing & Análise de Cabeçalhos',
    difficulty: 'Fácil',
    badgeClass: 'badge-safe',
    category: 'Phishing & OSINT',
    estTime: '10 min',
    targetIP: null,
    defaultTool: 'siem',
    tags: ['SPF/DKIM', 'Reply-To', 'URL Analysis'],
    desc: 'Analisa cabeçalhos reais de email (SPF, Return-Path, Reply-To) e descodifica parâmetros suspeitos usados em campanhas de phishing.',
    tasks: [
      {
        id: 'r1_t1',
        title: 'Inspeção de Cabeçalhos SMTP',
        briefing: 'Os atacantes falsificam o campo <code>From:</code> para parecerem um banco ou serviço legítimo. No entanto, os servidores de email registam o <code>Return-Path</code>, o resultado <code>Received-SPF</code> e o endereço <code>Reply-To</code>. Abre a aba <strong>📊 SIEM / Headers</strong> no AttackBox à direita e seleciona <strong>Email Forensics</strong>.',
        questions: [
          {
            id: 'r1_q1',
            prompt: 'Qual é o domínio malicioso configurado no campo Reply-To?',
            hint: 'Procura na linha "Reply-To:" o domínio depois de @.',
            answers: ['suporte-falso-pt.xyz'],
            xp: 25
          },
          {
            id: 'r1_q2',
            prompt: 'Qual foi o resultado da verificação SPF (Received-SPF)? (1 palavra)',
            hint: 'Está logo após "Received-SPF:".',
            answers: ['fail'],
            xp: 25
          }
        ]
      },
      {
        id: 'r1_t2',
        title: 'Rastreio de Link & Flag',
        briefing: 'Muitos links de phishing escondem um identificador codificado em Base64 no URL para rastrear a vítima. Copia o valor do parâmetro <code>?token=</code> do email (<code>Tlh7cmVwbHlfdG9fc3Bvb2Z9</code>) e descodifica-o na aba <strong>🔐 Decoder</strong>.',
        questions: [
          {
            id: 'r1_q3',
            prompt: 'Submete a flag obtida após descodificar o token em Base64 (NX{...}).',
            hint: 'Usa a aba Decoder -> Descodificar Base64.',
            answers: ['nx{reply_to_spoof}'],
            xp: 35
          }
        ]
      }
    ]
  },
  {
    id: 'room_crypto_layers',
    icon: '🔐',
    title: 'Sala 2: Criptografia em Camadas (CyberChef)',
    difficulty: 'Fácil',
    badgeClass: 'badge-safe',
    category: 'Criptografia',
    estTime: '12 min',
    targetIP: null,
    defaultTool: 'crypto',
    tags: ['Hex', 'Base64', 'ROT13', 'SHA-256'],
    desc: 'Aprende a desfazer múltiplas camadas de codificação (Hexadecimal → Base64 → ROT13) usando o Decoder estilo CyberChef.',
    tasks: [
      {
        id: 'r2_t1',
        title: 'Descodificação em Cadeia (Multi-Layer)',
        briefing: 'Interceptámos uma mensagem secreta codificada em duas camadas: primeiro foi convertida para <strong>Base64</strong> e depois para <strong>Hexadecimal</strong>.<br>Payload: <code>546c683759334a356348527658327868655756796333303d</code><br>Na aba <strong>🔐 Decoder</strong>, cola o código, clica em <strong>Hex → ASCII</strong>, depois clica em <strong>↑ Usar saída como entrada</strong> e por fim em <strong>Descodificar Base64</strong>.',
        questions: [
          {
            id: 'r2_q1',
            prompt: 'Qual é a flag revelada no final da cadeia? (NX{...})',
            hint: 'Hex -> ASCII dá um texto Base64 que começa por Tlh...; descodificando Base64 obténs NX{...}.',
            answers: ['nx{crypto_layers}'],
            xp: 40
          }
        ]
      },
      {
        id: 'r2_t2',
        title: 'Cifra de César (ROT13) & Integridade',
        briefing: 'Os hashes como <code>SHA-256</code> são unidirecionais (não se descodificam), ao contrário do <code>ROT13</code>. Testa o texto <code>pvcure_ebg13</code> com <strong>Aplicar ROT13</strong>.',
        questions: [
          {
            id: 'r2_q2',
            prompt: 'Que texto legível aparece após aplicar ROT13 a "pvcure_ebg13"?',
            hint: 'Substitui cada letra avançando 13 posições no alfabeto.',
            answers: ['cipher_rot13'],
            xp: 35
          }
        ]
      }
    ]
  },
  {
    id: 'room_nmap_recon',
    icon: '📡',
    title: 'Sala 3: Reconhecimento de Rede com Nmap',
    difficulty: 'Médio',
    badgeClass: 'badge-info',
    category: 'Redes & Scanning',
    estTime: '15 min',
    targetIP: '10.10.14.88',
    defaultTool: 'terminal',
    tags: ['Nmap', 'Port Scanning', 'HTTP', 'robots.txt'],
    desc: 'Inicia a máquina alvo, descobre portas abertas e versões de serviços com Nmap e enumera ficheiros ocultos num servidor web.',
    tasks: [
      {
        id: 'r3_t1',
        title: 'Iniciar Máquina & Varredura de Portas',
        briefing: 'Clica em <strong>🚀 Iniciar Máquina</strong> no topo da sala para ligar o servidor <code>10.10.14.88</code>. No Terminal AttackBox, executa <code>nmap -sV 10.10.14.88</code> para identificar as portas abertas e os serviços.',
        questions: [
          {
            id: 'r3_q1',
            prompt: 'Qual é o número da porta alternativa onde corre o serviço HTTP secundário (Apache)?',
            hint: 'Procura uma porta acima de 1024 no resultado do nmap.',
            answers: ['8080'],
            xp: 40
          },
          {
            id: 'r3_q2',
            prompt: 'Qual é o serviço a correr na porta 22?',
            hint: 'É o protocolo padrão de administração remota segura.',
            answers: ['ssh', 'openssh'],
            xp: 30
          }
        ]
      },
      {
        id: 'r3_t2',
        title: 'Enumeração Web com Curl',
        briefing: 'Agora que encontraste um servidor web na porta <code>8080</code>, verifica se existe um ficheiro <code>robots.txt</code> usando o comando:<br><code>curl http://10.10.14.88:8080/robots.txt</code><br>Depois acede ao caminho secreto listado no <code>Disallow</code>.',
        questions: [
          {
            id: 'r3_q3',
            prompt: 'Qual é o nome do diretório/ficheiro oculto listado em Disallow no robots.txt?',
            hint: 'Copia o caminho que começa por / (ex.: /admin-backup.txt).',
            answers: ['/secret-backup.txt', 'secret-backup.txt'],
            xp: 40
          },
          {
            id: 'r3_q4',
            prompt: 'Faz curl a esse ficheiro oculto e submete a flag NX{...}.',
            hint: 'Executa: curl http://10.10.14.88:8080/secret-backup.txt',
            answers: ['nx{nmap_enum_pro}'],
            xp: 50
          }
        ]
      }
    ]
  },
  {
    id: 'room_linux_privesc',
    icon: '🐧',
    title: 'Sala 4: Linux & Escalada de Privilégios',
    difficulty: 'Médio',
    badgeClass: 'badge-warn',
    category: 'Linux & PrivEsc',
    estTime: '18 min',
    targetIP: '10.10.22.41',
    defaultTool: 'terminal',
    tags: ['Linux CLI', 'SUID', 'sudo -l', 'PrivEsc'],
    desc: 'Navega num sistema Linux real simulado, encontra credenciais em logs, identifica permissões SUID/sudo perigosas e lê a flag de root.',
    tasks: [
      {
        id: 'r4_t1',
        title: 'Enumeração do Sistema de Ficheiros',
        briefing: 'Inicia a máquina alvo e explora o sistema no Terminal. Usa <code>ls -la</code>, <code>cd /var/log</code> e <code>cat</code> para investigar ficheiros ocultos e logs.',
        questions: [
          {
            id: 'r4_q1',
            prompt: 'Qual é o nome do ficheiro oculto dentro de /home/aluno_sec?',
            hint: 'Executa ls -la na pasta inicial.',
            answers: ['.bash_notes'],
            xp: 35
          }
        ]
      },
      {
        id: 'r4_t2',
        title: 'Procurar Vetor de Escalada (sudo -l)',
        briefing: 'Em sistemas Linux, o comando <code>sudo -l</code> mostra que programas o utilizador atual pode executar como <strong>root</strong>. Executa <code>sudo -l</code> e lê o script ou binário autorizado, ou procura binários SUID com <code>find / -perm -4000</code>.',
        questions: [
          {
            id: 'r4_q2',
            prompt: 'Que comando/binário o utilizador pode executar com sudo sem palavra-passe (NOPASSWD)?',
            hint: 'Olha para o resultado de sudo -l (ex.: /usr/bin/cat).',
            answers: ['/usr/bin/cat', 'cat'],
            xp: 45
          },
          {
            id: 'r4_q3',
            prompt: 'Usa "sudo cat /root/root.txt" para ler a flag final de administrador.',
            hint: 'Escreve exatamente: sudo cat /root/root.txt',
            answers: ['nx{sudo_privesc_root}'],
            xp: 60
          }
        ]
      }
    ]
  },
  {
    id: 'room_web_sqli_idor',
    icon: '💉',
    title: 'Sala 5: Web Exploitation — SQLi & IDOR',
    difficulty: 'Médio',
    badgeClass: 'badge-warn',
    category: 'Web Security',
    estTime: '20 min',
    targetIP: '10.10.55.12',
    defaultTool: 'browser',
    tags: ['SQL Injection', 'Prepared Statements', 'IDOR'],
    desc: 'Explora duas falhas clássicas do OWASP Top 10 no Navegador Alvo: contorna um login com SQL Injection e acede a perfis privados via IDOR.',
    tasks: [
      {
        id: 'r5_t1',
        title: 'Bypass de Autenticação com SQL Injection',
        briefing: 'Inicia a máquina <code>10.10.55.12</code> e abre a aba <strong>🌐 Web Target</strong> em <code>http://10.10.55.12/login</code>. Injeta uma payload booleana no campo Utilizador para tornar a cláusula <code>WHERE</code> sempre verdadeira.',
        questions: [
          {
            id: 'r5_q1',
            prompt: "Usa ' OR '1'='1 no campo Utilizador (Modo Seguro desligado) e submete a flag obtida.",
            hint: "Escreve exatamente: ' OR '1'='1",
            answers: ['nx{sql_injection_bypass}'],
            xp: 55
          },
          {
            id: 'r5_q2',
            prompt: 'Ativa o "Modo Seguro" no laboratório e testa novamente. Que técnica impede a injeção? (2 palavras)',
            hint: 'Prepared ...',
            answers: ['prepared statements', 'consultas preparadas'],
            xp: 45
          }
        ]
      },
      {
        id: 'r5_t2',
        title: 'Quebra de Controlo de Acesso (IDOR)',
        briefing: 'No Navegador Alvo, clica no separador/atalho <code>/profile?id=104</code>. A aplicação confia cegamente no parâmetro <code>id</code> da URL sem verificar se tens permissão para ver esse utilizador!',
        questions: [
          {
            id: 'r5_q3',
            prompt: 'Altera o URL para aceder ao perfil do Administrador (id=1) e submete a flag secreta encontrada na nota.',
            hint: 'Muda o URL para http://10.10.55.12/profile?id=1 e carrega em Ir.',
            answers: ['nx{idor_admin_leak}'],
            xp: 60
          }
        ]
      }
    ]
  },
  {
    id: 'room_web_xss',
    icon: '⚡',
    title: 'Sala 6: Cross-Site Scripting (XSS) & Cookies',
    difficulty: 'Difícil',
    badgeClass: 'badge-danger',
    category: 'Web Security',
    estTime: '18 min',
    targetIP: '10.10.61.20',
    defaultTool: 'browser',
    tags: ['Reflected XSS', 'Cookies', 'HttpOnly', 'Sanitização'],
    desc: 'Testa uma vulnerabilidade de XSS refletido numa página de pesquisa, observa o impacto nos cookies de sessão e aplica sanitização HTML.',
    tasks: [
      {
        id: 'r6_t1',
        title: 'Injetar Payload XSS na Pesquisa',
        briefing: 'Inicia a máquina <code>10.10.61.20</code> e abre <code>http://10.10.61.20/search</code> no Navegador Alvo. Testa se a barra de pesquisa reflete código HTML/JS sem filtragem, enviando <code>&lt;script&gt;alert(document.cookie)&lt;/script&gt;</code>.',
        questions: [
          {
            id: 'r6_q1',
            prompt: 'Quando o XSS dispara, que flag aparece no cookie de sessão exposto?',
            hint: 'Submete a flag NX{...} mostrada na janela simulada de roubo de cookie.',
            answers: ['nx{xss_cookie_stolen}'],
            xp: 65
          }
        ]
      },
      {
        id: 'r6_t2',
        title: 'Mitigação: Sanitização & HttpOnly',
        briefing: 'Ativa a proteção <strong>Sanitização + Cookie HttpOnly</strong> no laboratório XSS e volta a testar a mesma payload.',
        questions: [
          {
            id: 'r6_q2',
            prompt: 'Que flag de cookie impede que o JavaScript leia o cookie de sessão através de document.cookie?',
            hint: 'É uma palavra junta: Http...',
            answers: ['httponly'],
            xp: 50
          }
        ]
      }
    ]
  },
  {
    id: 'room_soc_siem',
    icon: '🛡️',
    title: 'Sala 7: Analista SOC — Investigação SIEM',
    difficulty: 'Difícil',
    badgeClass: 'badge-danger',
    category: 'Blue Team / SOC',
    estTime: '20 min',
    targetIP: '10.10.77.10',
    defaultTool: 'siem',
    tags: ['SIEM', 'Brute Force', 'Exfiltração', 'Firewall'],
    desc: 'Assume o papel de Analista SOC: filtra logs de autenticação e acesso, deteta um ataque de força bruta seguido de exfiltração e bloqueia o atacante.',
    tasks: [
      {
        id: 'r7_t1',
        title: 'Triagem de Alertas no SIEM',
        briefing: 'Inicia a máquina <code>10.10.77.10</code> e abre a aba <strong>📊 SIEM / Headers</strong> -> <strong>SIEM Logs</strong>. Filtra por <code>WARN</code> e <code>CRITICAL</code> para reconstruir a linha temporal do ataque.',
        questions: [
          {
            id: 'r7_q1',
            prompt: 'Qual é o endereço IP externo que realizou múltiplas tentativas falhadas (401) e depois acedeu ao backup?',
            hint: 'Começa por 185.220...',
            answers: ['185.220.101.45'],
            xp: 55
          },
          {
            id: 'r7_q2',
            prompt: 'Qual é o nome completo do ficheiro sensível que o atacante descarregou (status 200)?',
            hint: 'Olha para a linha CRITICAL no SIEM.',
            answers: ['/admin/backup.sql', 'backup.sql'],
            xp: 55
          }
        ]
      },
      {
        id: 'r7_t2',
        title: 'Contenção: Bloquear IP na Firewall',
        briefing: 'No painel SIEM, introduz o IP do atacante no campo de resposta a incidentes e clica em <strong>🛡️ Bloquear IP na Firewall</strong> para conter a ameaça.',
        questions: [
          {
            id: 'r7_q3',
            prompt: 'Submete a flag de contenção emitida pelo SIEM após o bloqueio.',
            hint: 'Bloqueia o IP 185.220.101.45 no painel SIEM.',
            answers: ['nx{soc_incident_contained}'],
            xp: 70
          }
        ]
      }
    ]
  },
  {
    id: 'room_blackbox_ctf',
    icon: '🏴‍☠️',
    title: 'Sala 8: Operação BlackBox NX-01 (CTF Final)',
    difficulty: 'Avançado',
    badgeClass: 'badge-danger',
    category: 'CTF Completo',
    estTime: '25 min',
    targetIP: '10.10.99.5',
    defaultTool: 'terminal',
    tags: ['Full Chain', 'Nmap', 'API', 'Base64', 'Root Flag'],
    desc: 'Desafio final estilo TryHackMe: combina reconhecimento Nmap, descoberta de API oculta, descodificação de credenciais e acesso final.',
    tasks: [
      {
        id: 'r8_t1',
        title: 'Fase 1: Reconhecimento & Descoberta da API',
        briefing: 'Inicia a máquina <code>10.10.99.5</code>. Usa <code>nmap -sV 10.10.99.5</code> no Terminal para descobrir a porta da API interna e faz <code>curl</code> à raiz ou a <code>/api/status</code>.',
        questions: [
          {
            id: 'r8_q1',
            prompt: 'Em que porta está a correr a API secreta (Node.js/Express)?',
            hint: 'Verifica a porta acima de 3000 no nmap.',
            answers: ['3000'],
            xp: 60
          }
        ]
      },
      {
        id: 'r8_t2',
        title: 'Fase 2: Token & Flag Final',
        briefing: 'Faz <code>curl http://10.10.99.5:3000/api/debug-token</code> para obteres um segredo codificado em Base64. Descodifica-o (no terminal com <code>base64 -d &lt;texto&gt;</code> ou na aba Decoder) e usa a palavra-passe ou lê a flag final!',
        questions: [
          {
            id: 'r8_q2',
            prompt: 'Submete a flag final da Operação BlackBox NX-01 (NX{...}).',
            hint: 'Executa curl http://10.10.99.5:3000/api/debug-token e descodifica o Base64.',
            answers: ['nx{blackbox_master_2026}'],
            xp: 100
          }
        ]
      }
    ]
  }
];

/* Estado Global da Academy */
let activeRoomId = null;
let freeMode = false;
let activeCategory = 'all';
let searchQuery = '';
let attackBoxVisible = true;
let activeAboxTool = 'terminal';
const deployedMachines = {}; // { roomId: { online: bool, startedAt: number } }
const openTasksState = {};   // { taskId: bool }

/* Terminal State */
let termCwd = '/home/aluno_sec';
let termHistory = [];
let termHistoryIdx = -1;

/* Web Browser State */
let simBrowserUrl = 'http://10.10.55.12/login';
let socIpBlocked = false;
let siemSubMode = 'headers'; // 'headers' | 'logs'

/* ==========================================================================
   SISTEMA DE FICHEIROS VIRTUAL & ALVOS DE REDE (ATTACKBOX TERMINAL)
   ========================================================================== */
const VFS = {
  '/home/aluno_sec': {
    type: 'dir',
    entries: ['.bash_notes', 'readme.txt', 'tools.txt']
  },
  '/home/aluno_sec/.bash_notes': {
    type: 'file',
    content: '# Notas do Administrador\nVerificar permissões sudo do utilizador aluno_sec com: sudo -l\nLembrete: /root/root.txt só deve ser lido pelo root!'
  },
  '/home/aluno_sec/readme.txt': {
    type: 'file',
    content: 'Bem-vindo ao NAVEGIX AttackBox.\nUsa "nmap -sV <IP>" para explorar alvos iniciados ou "cd /var/log" para ver registos locais.'
  },
  '/home/aluno_sec/tools.txt': {
    type: 'file',
    content: 'Ferramentas disponíveis:\n- nmap (-sV)\n- curl\n- base64 (-d)\n- find / -perm -4000\n- sudo -l'
  },
  '/var/log': {
    type: 'dir',
    entries: ['auth.log', 'syslog']
  },
  '/var/log/auth.log': {
    type: 'file',
    content: '[INFO] sshd: Accepted key for aluno_sec from 10.10.0.2\n[WARN] sudo: aluno_sec : command=/usr/bin/cat allowed NOPASSWD'
  },
  '/var/log/syslog': {
    type: 'file',
    content: '[OK] NAVEGIX kernel 6.1.0-sec booted.\n[OK] Target network 10.10.0.0/16 ready.'
  },
  '/root': {
    type: 'dir',
    entries: ['root.txt']
  },
  '/root/root.txt': {
    type: 'file',
    restricted: true,
    content: 'PARABÉNS! Escalaste privilégios com sucesso.\nFlag: NX{sudo_privesc_root}'
  }
};

const NETWORK_TARGETS = {
  '10.10.14.88': {
    roomId: 'room_nmap_recon',
    ports: [
      { port: '22/tcp', state: 'open', service: 'ssh', version: 'OpenSSH 8.9p1 Ubuntu' },
      { port: '8080/tcp', state: 'open', service: 'http', version: 'Apache httpd 2.4.54' }
    ],
    http: {
      'http://10.10.14.88:8080': '<h1>NAVEGIX Intranet Dev</h1><p>Servidor em testes. Verifica /robots.txt</p>',
      'http://10.10.14.88:8080/': '<h1>NAVEGIX Intranet Dev</h1><p>Servidor em testes. Verifica /robots.txt</p>',
      'http://10.10.14.88:8080/robots.txt': 'User-agent: *\nDisallow: /secret-backup.txt',
      'http://10.10.14.88:8080/secret-backup.txt': '# Backup de Configuração\nADMIN_NOTE=Reconhecimento concluído!\nFLAG=NX{nmap_enum_pro}'
    }
  },
  '10.10.22.41': {
    roomId: 'room_linux_privesc',
    ports: [
      { port: '22/tcp', state: 'open', service: 'ssh', version: 'OpenSSH 9.2p1 Debian' }
    ],
    http: {}
  },
  '10.10.55.12': {
    roomId: 'room_web_sqli_idor',
    ports: [
      { port: '80/tcp', state: 'open', service: 'http', version: 'nginx 1.22.1 (Web App)' }
    ],
    http: {
      'http://10.10.55.12': 'HTTP 200 OK — Usa a aba Web Target para interagir com /login e /profile?id=104'
    }
  },
  '10.10.61.20': {
    roomId: 'room_web_xss',
    ports: [
      { port: '80/tcp', state: 'open', service: 'http', version: 'nginx 1.24.0 (Search Portal)' }
    ],
    http: {}
  },
  '10.10.77.10': {
    roomId: 'room_soc_siem',
    ports: [
      { port: '514/udp', state: 'open', service: 'syslog', version: 'NAVEGIX SIEM Collector' }
    ],
    http: {}
  },
  '10.10.99.5': {
    roomId: 'room_blackbox_ctf',
    ports: [
      { port: '22/tcp', state: 'open', service: 'ssh', version: 'OpenSSH 9.0p1' },
      { port: '3000/tcp', state: 'open', service: 'http', version: 'Node.js Express API' }
    ],
    http: {
      'http://10.10.99.5:3000': '{"service":"BlackBox NX-01 API","endpoints":["/api/status","/api/debug-token"]}',
      'http://10.10.99.5:3000/api/status': '{"status":"running","hint":"Verifica /api/debug-token"}',
      'http://10.10.99.5:3000/api/debug-token': '{"debug_secret_b64":"Tlh7YmxhY2tib3hfbWFzdGVyXzIwMjZ9"}'
    }
  }
};

/* ==========================================================================
   HELPERS DE PROGRESSO
   ========================================================================== */
function getRoomQuestions(room) {
  return room.tasks.flatMap(t => t.questions);
}

function isTaskComplete(task, state) {
  return task.questions.every(q => state.completedChallenges.includes(q.id));
}

function isRoomComplete(room, state) {
  return getRoomQuestions(room).every(q => state.completedChallenges.includes(q.id));
}

function isRoomUnlocked(index, state) {
  if (freeMode || index === 0) return true;
  return isRoomComplete(ACADEMY_ROOMS[index - 1], state);
}

function getRoomTotalXP(room) {
  return getRoomQuestions(room).reduce((sum, q) => sum + q.xp, 0);
}

function resolvePath(inputPath) {
  if (!inputPath || inputPath === '~') return '/home/aluno_sec';
  if (inputPath.startsWith('/')) return inputPath.replace(/\/+$/, '') || '/';
  if (inputPath === '..') {
    const parts = termCwd.split('/').filter(Boolean);
    parts.pop();
    return '/' + parts.join('/') || '/';
  }
  return (termCwd === '/' ? '' : termCwd) + '/' + inputPath;
}

/* ==========================================================================
   RENDERIZAÇÃO DO CATÁLOGO & STEPPER
   ========================================================================== */
function renderPathStepper() {
  const stepper = document.getElementById('path-stepper');
  const overallText = document.getElementById('path-overall-text');
  if (!stepper) return;
  const state = NavegixApp.getState();

  const completedRoomsCount = ACADEMY_ROOMS.filter(r => isRoomComplete(r, state)).length;
  if (overallText) {
    overallText.textContent = `${completedRoomsCount} de ${ACADEMY_ROOMS.length} salas concluídas (${Math.round((completedRoomsCount / ACADEMY_ROOMS.length) * 100)}%)`;
  }

  stepper.innerHTML = ACADEMY_ROOMS.map((room, idx) => {
    const done = isRoomComplete(room, state);
    const unlocked = isRoomUnlocked(idx, state);
    const isCurrent = room.id === activeRoomId;
    const statusClass = done ? 'done' : (isCurrent ? 'current' : (!unlocked ? 'locked' : ''));
    const icon = done ? '✅' : (unlocked ? room.icon : '🔒');
    return `
      <div class="path-step ${statusClass}" data-room="${room.id}" data-unlocked="${unlocked}" title="${NavegixApp.escapeHTML(room.title)}">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>Sala ${idx + 1}</strong>
          <span>${icon}</span>
        </div>
        <span style="color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${NavegixApp.escapeHTML(room.category)}</span>
      </div>
    `;
  }).join('');

  stepper.querySelectorAll('.path-step').forEach(step => {
    step.addEventListener('click', () => {
      if (step.dataset.unlocked !== 'true') return;
      openRoom(step.dataset.room);
    });
  });
}

function renderRoomsCatalog() {
  renderPathStepper();
  const grid = document.getElementById('rooms-grid');
  if (!grid) return;
  const state = NavegixApp.getState();

  const filtered = ACADEMY_ROOMS.map((room, idx) => ({ room, idx })).filter(({ room }) => {
    const catOk = activeCategory === 'all' || room.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const textOk = !q ||
      room.title.toLowerCase().includes(q) ||
      room.desc.toLowerCase().includes(q) ||
      room.tags.some(t => t.toLowerCase().includes(q));
    return catOk && textOk;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;"><p>Nenhuma sala encontrada com esses filtros.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(({ room, idx }) => {
    const qs = getRoomQuestions(room);
    const done = qs.filter(q => state.completedChallenges.includes(q.id)).length;
    const pct = Math.round((done / qs.length) * 100);
    const unlocked = isRoomUnlocked(idx, state);
    const completed = done === qs.length;
    const totalXP = getRoomTotalXP(room);

    return `
      <article class="thm-room-card ${completed ? 'completed' : ''} ${!unlocked ? 'locked' : ''}" data-room="${room.id}" data-unlocked="${unlocked}">
        <div class="room-card-header">
          <div style="display:flex;gap:0.75rem;align-items:center;">
            <div class="room-icon-box">${unlocked ? room.icon : '🔒'}</div>
            <div>
              <span class="threat-badge ${room.badgeClass}">${room.difficulty}</span>
              <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.2rem;">${room.category} • ~${room.estTime}</div>
            </div>
          </div>
          <span style="font-size:0.8rem;font-weight:700;color:var(--accent-primary-hover);">+${totalXP} XP</span>
        </div>

        <h3 style="font-size:1.08rem;margin:0.15rem 0;">${NavegixApp.escapeHTML(room.title)}</h3>
        <p style="font-size:0.88rem;color:var(--text-secondary);flex:1;">
          ${unlocked ? NavegixApp.escapeHTML(room.desc) : `Conclui a Sala ${idx} (ou ativa o Modo Livre) para desbloquear.`}
        </p>

        <div class="room-tags">
          ${room.tags.map(t => `<span class="room-tag">${NavegixApp.escapeHTML(t)}</span>`).join('')}
        </div>

        <div style="margin-top:0.35rem;">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.3rem;">
            <span>${completed ? '✅ Sala Concluída' : 'Progresso'}</span>
            <span>${done}/${qs.length} flags (${pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;"></div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.thm-room-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.dataset.unlocked !== 'true') return;
      openRoom(card.dataset.room);
    });
  });
}

/* ==========================================================================
   VISTA DE SALA ATIVA (SPLIT-SCREEN TRYHACKME)
   ========================================================================== */
function openRoom(roomId) {
  activeRoomId = roomId;
  const room = ACADEMY_ROOMS.find(r => r.id === roomId);
  if (!room) return;

  activeAboxTool = room.defaultTool || 'terminal';
  if (room.targetIP) {
    if (room.id === 'room_web_sqli_idor') simBrowserUrl = `http://${room.targetIP}/login`;
    else if (room.id === 'room_web_xss') simBrowserUrl = `http://${room.targetIP}/search`;
  }
  if (room.id === 'room_phishing_forensics') siemSubMode = 'headers';
  if (room.id === 'room_soc_siem') siemSubMode = 'logs';

  // Abrir automaticamente a primeira tarefa pendente
  const state = NavegixApp.getState();
  const firstPending = room.tasks.find(t => !isTaskComplete(t, state)) || room.tasks[0];
  if (firstPending) openTasksState[firstPending.id] = true;

  document.getElementById('rooms-catalog-view').style.display = 'none';
  document.getElementById('room-active-view').style.display = 'block';
  renderActiveRoom();
  window.scrollTo({ top: 120, behavior: 'smooth' });
}

function closeRoom() {
  activeRoomId = null;
  document.getElementById('room-active-view').style.display = 'none';
  document.getElementById('rooms-catalog-view').style.display = 'block';
  renderRoomsCatalog();
}

function deployTargetMachine(roomId) {
  const btn = document.getElementById('btn-deploy-machine');
  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ A iniciar máquina...';
  }
  setTimeout(() => {
    deployedMachines[roomId] = { online: true, startedAt: Date.now() };
    renderActiveRoom();
  }, 750);
}

function renderActiveRoom() {
  const container = document.getElementById('room-active-view');
  if (!container || !activeRoomId) return;
  const idx = ACADEMY_ROOMS.findIndex(r => r.id === activeRoomId);
  const room = ACADEMY_ROOMS[idx];
  const nextRoom = ACADEMY_ROOMS[idx + 1];
  const state = NavegixApp.getState();

  const qs = getRoomQuestions(room);
  const doneCount = qs.filter(q => state.completedChallenges.includes(q.id)).length;
  const pct = Math.round((doneCount / qs.length) * 100);
  const roomDone = doneCount === qs.length;

  const hasTarget = Boolean(room.targetIP);
  const machineOnline = !hasTarget || Boolean(deployedMachines[room.id]?.online);

  const machineWidget = hasTarget ? (
    machineOnline ? `
      <div class="target-machine-bar">
        <span class="status-dot online"></span>
        <span style="font-size:0.84rem;color:#047857;font-weight:700;">MÁQUINA ONLINE</span>
        <button type="button" class="ip-pill" id="btn-copy-ip" title="Copiar IP">${room.targetIP} 📋</button>
      </div>
    ` : `
      <div class="target-machine-bar">
        <span class="status-dot offline"></span>
        <span style="font-size:0.84rem;color:var(--text-secondary);">Alvo desligado</span>
        <button type="button" class="btn btn-primary btn-sm" id="btn-deploy-machine">🚀 Iniciar Máquina</button>
      </div>
    `
  ) : `
    <div class="target-machine-bar">
      <span class="status-dot online"></span>
      <span style="font-size:0.84rem;color:var(--accent-primary-hover);font-weight:600;">Laboratório Local Pronto</span>
    </div>
  `;

  const completionBanner = roomDone ? `
    <div class="alert alert-success" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.8rem;margin-bottom:1.1rem;">
      <strong>🎉 Sala concluída! ${nextRoom ? `Desbloqueaste: ${NavegixApp.escapeHTML(nextRoom.title)}` : 'Concluíste todas as salas da NAVEGIX Academy!'}</strong>
      ${nextRoom ? `<button type="button" class="btn btn-primary btn-sm" onclick="openRoom('${nextRoom.id}')">Avançar para a próxima sala →</button>` : ''}
    </div>
  ` : '';

  container.innerHTML = `
    <div class="room-banner">
      <div class="room-banner-left">
        <div class="room-banner-icon">${room.icon}</div>
        <div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;margin-bottom:0.35rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-back-catalog">← Catálogo</button>
            <span class="threat-badge ${room.badgeClass}">${room.difficulty}</span>
            <span class="room-tag">${room.category}</span>
            <span class="room-tag">⏱️ ${room.estTime}</span>
          </div>
          <h2 style="font-size:1.45rem;margin:0.15rem 0;">${NavegixApp.escapeHTML(room.title)}</h2>
          <p style="font-size:0.9rem;color:var(--text-secondary);margin-top:0.2rem;">${NavegixApp.escapeHTML(room.desc)}</p>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.65rem;">
        ${machineWidget}
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <span style="font-size:0.82rem;color:var(--text-secondary);">Progresso: <strong>${doneCount}/${qs.length} (${pct}%)</strong></span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-abox">
            ${attackBoxVisible ? '🖥️ Ocultar AttackBox' : '🖥️ Mostrar AttackBox'}
          </button>
        </div>
      </div>
    </div>

    ${completionBanner}

    <div class="thm-split-workspace ${attackBoxVisible ? '' : 'attackbox-hidden'}">
      <!-- COLUNA ESQUERDA: TAREFAS EM ACORDEÃO -->
      <div class="tasks-column">
        ${room.tasks.map((task, tIdx) => {
          const taskDone = isTaskComplete(task, state);
          const isOpen = openTasksState[task.id] !== undefined ? openTasksState[task.id] : !taskDone;
          return `
            <div class="task-accordion ${taskDone ? 'completed' : ''} ${isOpen ? 'open' : ''}" id="acc-${task.id}">
              <button type="button" class="task-accordion-header" onclick="toggleTaskAccordion('${task.id}')">
                <div style="display:flex;align-items:center;gap:0.75rem;">
                  <span class="task-num-badge">${taskDone ? '✓' : `T${tIdx + 1}`}</span>
                  <strong>${NavegixApp.escapeHTML(task.title)}</strong>
                </div>
                <span style="font-size:0.82rem;color:${taskDone ? '#047857' : 'var(--text-muted)'};">
                  ${taskDone ? 'Concluída' : `${task.questions.length} pergunta(s)`} ▾
                </span>
              </button>
              <div class="task-accordion-body">
                <div class="task-briefing">${task.briefing}</div>
                ${task.questions.map(q => {
                  const solved = state.completedChallenges.includes(q.id);
                  return `
                    <div class="question-box ${solved ? 'solved' : ''}">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;">
                        <strong style="font-size:0.92rem;">${NavegixApp.escapeHTML(q.prompt)}</strong>
                        <span class="threat-badge ${solved ? 'badge-safe' : 'badge-info'}">${solved ? '✓ +'+q.xp+' XP' : '+'+q.xp+' XP'}</span>
                      </div>
                      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                        <input type="text" class="input" style="flex:1;min-width:190px;padding:0.55rem 0.8rem;" id="ans-${q.id}" placeholder="Resposta ou Flag NX{...}" ${solved ? 'disabled value="✓ Concluída"' : ''}>
                        <button type="button" class="btn btn-primary btn-sm" onclick="submitRoomQuestion('${room.id}', '${q.id}')" ${solved ? 'disabled' : ''}>Submeter</button>
                        <button type="button" class="btn btn-secondary btn-sm" onclick="toggleQuestionHint('${q.id}')">💡 Pista</button>
                      </div>
                      <div id="hint-${q.id}" class="alert alert-info" style="display:none;margin-top:0.55rem;font-size:0.84rem;">💡 ${NavegixApp.escapeHTML(q.hint)}</div>
                      <div id="fb-${q.id}" style="margin-top:0.45rem;font-size:0.85rem;"></div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- COLUNA DIREITA: ATTACKBOX INTERATIVA -->
      <aside class="attackbox-pane" aria-label="NAVEGIX AttackBox">
        <div class="attackbox-header">
          <div style="display:flex;align-items:center;gap:0.55rem;">
            <span class="status-dot online"></span>
            <strong style="font-size:0.92rem;">NAVEGIX AttackBox v3.0</strong>
          </div>
          <span style="font-size:0.78rem;color:var(--text-muted);font-family:monospace;">
            ${room.targetIP ? `Alvo: ${room.targetIP}` : 'Modo Local'}
          </span>
        </div>

        <div class="attackbox-tabs">
          <button type="button" class="abox-tab ${activeAboxTool === 'terminal' ? 'active' : ''}" data-tool="terminal">&gt;_ Terminal</button>
          <button type="button" class="abox-tab ${activeAboxTool === 'browser' ? 'active' : ''}" data-tool="browser">🌐 Web Target</button>
          <button type="button" class="abox-tab ${activeAboxTool === 'crypto' ? 'active' : ''}" data-tool="crypto">🔐 Decoder</button>
          <button type="button" class="abox-tab ${activeAboxTool === 'siem' ? 'active' : ''}" data-tool="siem">📊 SIEM / Headers</button>
        </div>

        <div class="attackbox-body" id="attackbox-body">
          ${renderAttackBoxTool(room, machineOnline)}
        </div>
      </aside>
    </div>
  `;

  document.getElementById('btn-back-catalog')?.addEventListener('click', closeRoom);
  document.getElementById('btn-deploy-machine')?.addEventListener('click', () => deployTargetMachine(room.id));
  document.getElementById('btn-toggle-abox')?.addEventListener('click', () => {
    attackBoxVisible = !attackBoxVisible;
    renderActiveRoom();
  });
  document.getElementById('btn-copy-ip')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(room.targetIP);
    const b = document.getElementById('btn-copy-ip');
    if (b) { b.textContent = `${room.targetIP} ✓ Copiado`; setTimeout(() => { b.textContent = `${room.targetIP} 📋`; }, 1500); }
  });

  container.querySelectorAll('.abox-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      activeAboxTool = tab.dataset.tool;
      renderActiveRoom();
    });
  });

  attachAttackBoxHandlers(room, machineOnline);
}

/* ==========================================================================
   ATTACKBOX: RENDERIZAÇÃO DAS 4 FERRAMENTAS
   ========================================================================== */
function renderAttackBoxTool(room, machineOnline) {
  if (activeAboxTool === 'terminal') {
    const ipHint = room.targetIP || '10.10.14.88';
    return `
      <div class="terminal-box">
        <div class="terminal-output" id="linux-term-out">NAVEGIX AttackBox Kali-Lite — Sessão iniciada em ${termCwd}
Escreve 'help' para ver comandos (suporta histórico ↑/↓ e Tab).
${room.targetIP && !machineOnline ? '\n[AVISO] A máquina alvo (' + room.targetIP + ') ainda está desligada. Clica em "Iniciar Máquina" no topo.\n' : ''}</div>
        <div class="terminal-input-row">
          <span class="terminal-prompt" id="term-prompt-label">aluno_sec@navegix:${termCwd === '/home/aluno_sec' ? '~' : termCwd}$</span>
          <input type="text" id="linux-term-in" class="terminal-input" placeholder="Escreve um comando (ex.: nmap -sV ${ipHint})..." autocomplete="off">
        </div>
      </div>
      <div class="term-quick-cmds">
        <button type="button" class="quick-cmd-btn" data-cmd="help">help</button>
        <button type="button" class="quick-cmd-btn" data-cmd="ls -la">ls -la</button>
        <button type="button" class="quick-cmd-btn" data-cmd="nmap -sV ${ipHint}">nmap -sV ${ipHint}</button>
        <button type="button" class="quick-cmd-btn" data-cmd="sudo -l">sudo -l</button>
        <button type="button" class="quick-cmd-btn" data-cmd="clear">clear</button>
      </div>
    `;
  }

  if (activeAboxTool === 'browser') {
    if (room.targetIP && !machineOnline) {
      return `<div class="alert alert-warn">⚠️ Inicia primeiro a máquina alvo (<strong>🚀 Iniciar Máquina</strong>) no topo da sala para acederes ao servidor web <code>${room.targetIP}</code>.</div>`;
    }
    return `
      <div class="sim-browser">
        <div class="sim-browser-bar">
          <span style="font-size:0.85rem;">🔒</span>
          <input type="text" id="sim-browser-url" class="sim-url-input" value="${NavegixApp.escapeHTML(simBrowserUrl)}">
          <button type="button" class="btn btn-primary btn-sm" id="sim-browser-go">Ir</button>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;padding:0.45rem 0.75rem;background:#f8fafc;border-bottom:1px solid var(--border-color);">
          <button type="button" class="quick-cmd-btn" data-url="http://10.10.55.12/login">/login (SQLi)</button>
          <button type="button" class="quick-cmd-btn" data-url="http://10.10.55.12/profile?id=104">/profile?id=104 (IDOR)</button>
          <button type="button" class="quick-cmd-btn" data-url="http://10.10.61.20/search">/search (XSS)</button>
        </div>
        <div class="sim-browser-content" id="sim-browser-content"></div>
      </div>
    `;
  }

  if (activeAboxTool === 'crypto') {
    return `
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        <strong>🔐 CyberChef Lite — Descodificador em Camadas</strong>
        <textarea id="crypto-in" class="input" rows="3" placeholder="Cola aqui texto Base64, Hexadecimal ou ROT13..."></textarea>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
          <button type="button" id="btn-hex-dec" class="btn btn-primary btn-sm">Hex → ASCII</button>
          <button type="button" id="btn-b64-dec" class="btn btn-primary btn-sm">Descodificar Base64</button>
          <button type="button" id="btn-b64-enc" class="btn btn-secondary btn-sm">Codificar Base64</button>
          <button type="button" id="btn-rot13" class="btn btn-secondary btn-sm">Aplicar ROT13</button>
          <button type="button" id="btn-sha256" class="btn btn-secondary btn-sm">Hash SHA-256</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.82rem;color:var(--text-secondary);">Resultado:</span>
          <button type="button" id="btn-pipe-up" class="quick-cmd-btn">↑ Usar saída como entrada</button>
        </div>
        <pre class="code-block" id="crypto-out" style="min-height:80px;">O resultado aparecerá aqui...</pre>
      </div>
    `;
  }

  if (activeAboxTool === 'siem') {
    return `
      <div style="display:flex;flex-direction:column;gap:0.85rem;">
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button type="button" class="filter-pill ${siemSubMode === 'headers' ? 'active' : ''}" id="btn-siem-headers">📧 Email Forensics</button>
          <button type="button" class="filter-pill ${siemSubMode === 'logs' ? 'active' : ''}" id="btn-siem-logs">📊 SIEM Logs</button>
        </div>
        <div id="siem-subpanel"></div>
      </div>
    `;
  }

  return '';
}

function attachAttackBoxHandlers(room, machineOnline) {
  if (activeAboxTool === 'terminal') {
    const inp = document.getElementById('linux-term-in');
    const out = document.getElementById('linux-term-out');
    const promptLbl = document.getElementById('term-prompt-label');
    if (!inp || !out) return;

    const runCmd = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      termHistory.unshift(cmd);
      termHistoryIdx = -1;
      const shortCwd = termCwd === '/home/aluno_sec' ? '~' : termCwd;
      out.textContent += `\naluno_sec@navegix:${shortCwd}$ ${cmd}\n`;

      const parts = cmd.split(/\s+/);
      const base = parts[0];

      if (base === 'help') {
        out.textContent += [
          'Comandos disponíveis:',
          '  whoami, id, pwd         - Identidade e diretório atual',
          '  ls, ls -la, cd <dir>    - Listar e navegar pastas',
          '  cat <fich>, grep <t> <f>- Ler e pesquisar ficheiros',
          '  find / -perm -4000      - Procurar binários SUID',
          '  sudo -l                 - Verificar privilégios sudo',
          '  nmap -sV <ip>           - Analisar portas e serviços do alvo',
          '  curl <url>              - Fazer pedido HTTP a um endpoint',
          '  base64 -d <texto>       - Descodificar Base64',
          '  clear                   - Limpar ecrã'
        ].join('\n') + '\n';
      } else if (base === 'whoami') {
        out.textContent += 'aluno_sec\n';
      } else if (base === 'id') {
        out.textContent += 'uid=1000(aluno_sec) gid=1000(aluno_sec) groups=1000(aluno_sec)\n';
      } else if (base === 'pwd') {
        out.textContent += `${termCwd}\n`;
      } else if (base === 'clear') {
        out.textContent = '';
      } else if (base === 'cd') {
        const target = resolvePath(parts[1] || '~');
        if (VFS[target] && VFS[target].type === 'dir') {
          if (target === '/root') {
            out.textContent += 'bash: cd: /root: Permissão negada\n';
          } else {
            termCwd = target;
            if (promptLbl) promptLbl.textContent = `aluno_sec@navegix:${termCwd === '/home/aluno_sec' ? '~' : termCwd}$`;
          }
        } else {
          out.textContent += `bash: cd: ${parts[1]}: Diretório não encontrado\n`;
        }
      } else if (base === 'ls') {
        const showHidden = parts.includes('-la') || parts.includes('-a');
        const dir = VFS[termCwd];
        if (dir && dir.type === 'dir') {
          const list = showHidden ? ['.', '..', ...dir.entries] : dir.entries.filter(e => !e.startsWith('.'));
          out.textContent += list.join('  ') + '\n';
        }
      } else if (base === 'cat') {
        const target = resolvePath(parts[1] || '');
        const node = VFS[target];
        if (!node || node.type !== 'file') {
          out.textContent += `cat: ${parts[1] || ''}: Ficheiro não encontrado\n`;
        } else if (node.restricted) {
          out.textContent += `cat: ${target}: Permissão negada (tenta sudo cat ${target})\n`;
        } else {
          out.textContent += node.content + '\n';
        }
      } else if (base === 'sudo') {
        if (parts[1] === '-l') {
          out.textContent += 'User aluno_sec may run the following commands on navegix:\n    (ALL) NOPASSWD: /usr/bin/cat\n';
        } else if (parts[1] === 'cat' && parts[2]) {
          const target = resolvePath(parts[2]);
          const node = VFS[target];
          out.textContent += (node && node.type === 'file') ? node.content + '\n' : `cat: ${parts[2]}: Ficheiro não encontrado\n`;
        } else {
          out.textContent += 'Uso: sudo -l  ou  sudo cat <ficheiro>\n';
        }
      } else if (base === 'find') {
        out.textContent += '/usr/bin/sudo\n/usr/bin/passwd\n/usr/bin/cat (CAP_DAC_READ_SEARCH / NOPASSWD)\n';
      } else if (base === 'grep' && parts.length >= 3) {
        const target = resolvePath(parts[2]);
        const node = VFS[target];
        if (!node || node.type !== 'file') {
          out.textContent += `grep: ${parts[2]}: Ficheiro não encontrado\n`;
        } else {
          const matches = node.content.split('\n').filter(l => l.toLowerCase().includes(parts[1].toLowerCase()));
          out.textContent += (matches.length ? matches.join('\n') : '(sem correspondências)') + '\n';
        }
      } else if (base === 'nmap') {
        const ip = parts.find(p => /^\d+\.\d+\.\d+\.\d+$/.test(p));
        if (!ip) {
          out.textContent += 'Uso: nmap -sV <IP_DO_ALVO>\n';
        } else if (!NETWORK_TARGETS[ip]) {
          out.textContent += `Host ${ip} parece desligado ou inacessível.\n`;
        } else if (room.targetIP === ip && !machineOnline) {
          out.textContent += `Nmap: Host ${ip} não responde. Clica em "🚀 Iniciar Máquina" primeiro!\n`;
        } else {
          const target = NETWORK_TARGETS[ip];
          out.textContent += `Starting Nmap 7.94 at ${new Date().toTimeString().slice(0, 8)}\nNmap scan report for ${ip}\nHost is up (0.012s latency).\nPORT      STATE SERVICE VERSION\n`;
          target.ports.forEach(p => {
            out.textContent += `${p.port.padEnd(10)}${p.state.padEnd(6)}${p.service.padEnd(8)}${p.version}\n`;
          });
        }
      } else if (base === 'curl') {
        const url = (parts[1] || '').replace(/\/$/, '');
        let found = null;
        Object.entries(NETWORK_TARGETS).forEach(([ip, data]) => {
          if (url.includes(ip) && data.http[url]) {
            if (room.targetIP === ip && !machineOnline) found = '[ERRO] Máquina alvo desligada. Inicia a máquina primeiro!';
            else found = data.http[url];
          }
        });
        out.textContent += (found || `curl: (7) Failed to connect or 404 Not Found para ${url}`) + '\n';
      } else if (base === 'base64' && parts[1] === '-d' && parts[2]) {
        try { out.textContent += atob(parts[2]) + '\n'; } catch { out.textContent += 'base64: entrada inválida\n'; }
      } else {
        out.textContent += `${base}: comando não reconhecido. Escreve 'help'.\n`;
      }
      out.scrollTop = out.scrollHeight;
    };

    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        runCmd(inp.value);
        inp.value = '';
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (termHistoryIdx < termHistory.length - 1) {
          termHistoryIdx++;
          inp.value = termHistory[termHistoryIdx];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (termHistoryIdx > 0) {
          termHistoryIdx--;
          inp.value = termHistory[termHistoryIdx];
        } else {
          termHistoryIdx = -1;
          inp.value = '';
        }
      }
    });

    document.querySelectorAll('.quick-cmd-btn[data-cmd]').forEach(btn => {
      btn.addEventListener('click', () => {
        runCmd(btn.dataset.cmd);
        inp.focus();
      });
    });
  }

  if (activeAboxTool === 'browser') {
    const urlInput = document.getElementById('sim-browser-url');
    const goBtn = document.getElementById('sim-browser-go');
    const contentEl = document.getElementById('sim-browser-content');
    if (!urlInput || !contentEl) return;

    const navigate = (url) => {
      simBrowserUrl = url.trim();
      urlInput.value = simBrowserUrl;

      if (simBrowserUrl.includes('/login')) {
        contentEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.8rem;">
            <strong>🛡️ Portal de Login (10.10.55.12)</strong>
            <label style="font-size:0.82rem;display:flex;align-items:center;gap:0.35rem;cursor:pointer;">
              <input type="checkbox" id="sqli-safe-mode"> Modo Seguro (Prepared Statements)
            </label>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:0.5rem;margin-bottom:0.75rem;">
            <input type="text" id="sqli-user" class="input" placeholder="Utilizador (ex.: ' OR '1'='1)">
            <input type="password" id="sqli-pass" class="input" placeholder="Palavra-passe">
            <button type="button" id="sqli-run-btn" class="btn btn-primary btn-sm">Entrar</button>
          </div>
          <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.35rem;">Query SQL executada no servidor:</div>
          <pre class="code-block" id="sqli-query-preview">SELECT * FROM users WHERE username = '' AND password = '';</pre>
          <div id="sqli-output" style="margin-top:0.65rem;"></div>
        `;
        const uEl = document.getElementById('sqli-user');
        const pEl = document.getElementById('sqli-pass');
        const sEl = document.getElementById('sqli-safe-mode');
        const prev = document.getElementById('sqli-query-preview');
        const out = document.getElementById('sqli-output');
        const upd = () => {
          prev.textContent = sEl.checked
            ? `PREPARE stmt FROM 'SELECT * FROM users WHERE username = ? AND password = ?';\nEXECUTE stmt USING ['${uEl.value}', '${pEl.value}'];`
            : `SELECT * FROM users WHERE username = '${uEl.value}' AND password = '${pEl.value}';`;
        };
        uEl.addEventListener('input', upd);
        pEl.addEventListener('input', upd);
        sEl.addEventListener('change', upd);
        document.getElementById('sqli-run-btn').addEventListener('click', () => {
          upd();
          const u = uEl.value.toLowerCase();
          if (sEl.checked) {
            out.innerHTML = `<div class="alert alert-success">🛡️ <strong>Bloqueado por Prepared Statements!</strong> A entrada foi tratada como texto literal.</div>`;
            return;
          }
          if (u.includes("' or '1'='1") || u.includes("' or 1=1")) {
            out.innerHTML = `<div class="alert alert-warn">🚨 <strong>SQL Injection bem-sucedido!</strong> Autenticado como Admin.<br>Flag: <code>NX{sql_injection_bypass}</code></div>`;
          } else {
            out.innerHTML = `<div class="alert alert-info">Credenciais inválidas. Tenta uma payload SQLi clássica.</div>`;
          }
        });
      } else if (simBrowserUrl.includes('/profile')) {
        const match = simBrowserUrl.match(/id=(\d+)/);
        const id = match ? match[1] : '104';
        if (id === '1') {
          contentEl.innerHTML = `
            <span class="threat-badge badge-danger">IDOR Explorado — Perfil #1</span>
            <h4 style="margin:0.6rem 0 0.3rem;">Utilizador: Administrador (root_web)</h4>
            <p style="font-size:0.88rem;color:var(--text-secondary);">Email: admin@navegix-lab.pt</p>
            <div class="alert alert-warn" style="margin-top:0.6rem;">
              <strong>Nota Privada:</strong> Acesso indevido detetado! Flag: <code>NX{idor_admin_leak}</code>
            </div>
          `;
        } else {
          contentEl.innerHTML = `
            <span class="threat-badge badge-info">Perfil #${NavegixApp.escapeHTML(id)}</span>
            <h4 style="margin:0.6rem 0 0.3rem;">Utilizador: Aluno Convidado</h4>
            <p style="font-size:0.88rem;color:var(--text-secondary);">Email: convidado${NavegixApp.escapeHTML(id)}@escola.pt</p>
            <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0.5rem;">Nota privada: Sem dados confidenciais neste perfil. (Experimenta mudar ?id= para 1 na barra de endereço)</p>
          `;
        }
      } else if (simBrowserUrl.includes('/search')) {
        contentEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.8rem;">
            <strong>⚡ Pesquisa do Portal (10.10.61.20)</strong>
            <label style="font-size:0.82rem;display:flex;align-items:center;gap:0.35rem;cursor:pointer;">
              <input type="checkbox" id="xss-safe-mode"> Ativar Sanitização + HttpOnly
            </label>
          </div>
          <div style="display:flex;gap:0.5rem;margin-bottom:0.75rem;">
            <input type="text" id="xss-input" class="input" placeholder="Pesquisa (ex.: <script>alert(document.cookie)</script>)">
            <button type="button" id="xss-run-btn" class="btn btn-primary btn-sm">Pesquisar</button>
          </div>
          <div id="xss-output"></div>
        `;
        document.getElementById('xss-run-btn').addEventListener('click', () => {
          const val = document.getElementById('xss-input').value;
          const safe = document.getElementById('xss-safe-mode').checked;
          const out = document.getElementById('xss-output');
          const hasPayload = /<script|onerror=|onload=|alert\(/i.test(val);
          if (safe) {
            out.innerHTML = `<div class="alert alert-success">🛡️ <strong>XSS Bloqueado!</strong> A entrada foi sanitizada (<code>${NavegixApp.escapeHTML(val)}</code>) e o cookie está protegido com a flag <strong>HttpOnly</strong>.</div>`;
          } else if (hasPayload) {
            out.innerHTML = `<div class="alert alert-danger">🚨 <strong>Reflected XSS Executado (Simulação)!</strong><br>O script acedeu a <code>document.cookie</code>:<br><code>SESSION_ID=adm_9921; FLAG=NX{xss_cookie_stolen}</code></div>`;
          } else {
            out.innerHTML = `<div class="alert alert-info">Resultados para: <strong>${NavegixApp.escapeHTML(val || '...')}</strong> (nenhuma payload XSS detetada).</div>`;
          }
        });
      } else {
        contentEl.innerHTML = `<div class="alert alert-info">404 — Usa os atalhos acima (/login, /profile?id=104, /search).</div>`;
      }
    };

    goBtn?.addEventListener('click', () => navigate(urlInput.value));
    urlInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') navigate(urlInput.value); });
    document.querySelectorAll('.quick-cmd-btn[data-url]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.url));
    });
    navigate(simBrowserUrl);
  }

  if (activeAboxTool === 'crypto') {
    const inp = document.getElementById('crypto-in');
    const out = document.getElementById('crypto-out');
    document.getElementById('btn-hex-dec')?.addEventListener('click', () => {
      const hex = inp.value.replace(/\s+/g, '');
      if (!/^[0-9a-fA-F]+$/.test(hex) || hex.length % 2 !== 0) {
        out.textContent = 'Erro: Hexadecimal inválido.';
        return;
      }
      let str = '';
      for (let i = 0; i < hex.length; i += 2) str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
      out.textContent = str;
    });
    document.getElementById('btn-b64-dec')?.addEventListener('click', () => {
      try { out.textContent = atob(inp.value.trim()); } catch { out.textContent = 'Erro: Base64 inválido.'; }
    });
    document.getElementById('btn-b64-enc')?.addEventListener('click', () => {
      out.textContent = btoa(inp.value);
    });
    document.getElementById('btn-rot13')?.addEventListener('click', () => {
      out.textContent = inp.value.replace(/[a-zA-Z]/g, c =>
        String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26)
      );
    });
    document.getElementById('btn-sha256')?.addEventListener('click', async () => {
      if (window.crypto?.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(inp.value));
        out.textContent = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
    });
    document.getElementById('btn-pipe-up')?.addEventListener('click', () => {
      inp.value = out.textContent;
    });
  }

  if (activeAboxTool === 'siem') {
    const subpanel = document.getElementById('siem-subpanel');
    const renderSiemSub = () => {
      if (!subpanel) return;
      if (siemSubMode === 'headers') {
        subpanel.innerHTML = `
          <strong style="font-size:0.88rem;">📧 Cabeçalho SMTP Capturado:</strong>
          <pre class="code-block" style="margin-top:0.5rem;">From: "Banco Seguro" &lt;atendimento@bancoseguro.pt&gt;
Reply-To: &lt;urgente@suporte-falso-pt.xyz&gt;
Return-Path: &lt;bounce@servidor-desconhecido.ru&gt;
Received-SPF: fail (servidor-desconhecido.ru não autorizado)
Subject: URGENTE: A sua conta será suspensa hoje
Link: https://bancoseguro-alerta.xyz/verify?token=Tlh7cmVwbHlfdG9fc3Bvb2Z9</pre>
        `;
      } else {
        const LOGS = [
          { sev: 'INFO', text: '2026-12-14 09:10:02 [INFO] 192.168.1.14 GET /index.html 200' },
          { sev: 'WARN', text: '2026-12-14 09:11:15 [WARN] 185.220.101.45 POST /login 401 Failed password for admin' },
          { sev: 'WARN', text: '2026-12-14 09:11:17 [WARN] 185.220.101.45 POST /login 401 Failed password for root' },
          { sev: 'INFO', text: '2026-12-14 09:12:04 [INFO] 10.0.0.22 GET /aprender.html 200' },
          { sev: 'CRITICAL', text: '2026-12-14 09:12:41 [CRITICAL] 185.220.101.45 GET /admin/backup.sql 200 (1.4 MB)' }
        ];
        subpanel.innerHTML = `
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.5rem;">
            <input type="search" id="siem-filter" class="input" style="flex:1;padding:0.4rem 0.7rem;" placeholder="Filtrar logs (ex.: CRITICAL, 401, 185)...">
          </div>
          <div id="siem-logs-list" style="max-height:210px;overflow-y:auto;"></div>
          <div style="margin-top:0.8rem;padding-top:0.75rem;border-top:1px solid var(--border-color);display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
            <input type="text" id="siem-block-ip" class="input" style="flex:1;min-width:160px;padding:0.45rem 0.75rem;" placeholder="IP a bloquear na Firewall">
            <button type="button" id="btn-siem-block" class="btn btn-primary btn-sm">🛡️ Bloquear IP na Firewall</button>
          </div>
          <div id="siem-block-fb" style="margin-top:0.55rem;">
            ${socIpBlocked ? '<div class="alert alert-success">🛡️ IP 185.220.101.45 bloqueado! Flag: <code>NX{soc_incident_contained}</code></div>' : ''}
          </div>
        `;
        const filterEl = document.getElementById('siem-filter');
        const listEl = document.getElementById('siem-logs-list');
        const renderLines = () => {
          const q = filterEl.value.trim().toLowerCase();
          listEl.innerHTML = LOGS.filter(l => !q || l.text.toLowerCase().includes(q))
            .map(l => `<div class="siem-line ${l.sev}">${NavegixApp.escapeHTML(l.text)}</div>`).join('');
        };
        filterEl.addEventListener('input', renderLines);
        renderLines();

        document.getElementById('btn-siem-block')?.addEventListener('click', () => {
          const ip = document.getElementById('siem-block-ip').value.trim();
          const fb = document.getElementById('siem-block-fb');
          if (ip === '185.220.101.45') {
            socIpBlocked = true;
            fb.innerHTML = '<div class="alert alert-success">🛡️ <strong>Ameaça Contida!</strong> IP 185.220.101.45 bloqueado na Firewall. Flag: <code>NX{soc_incident_contained}</code></div>';
          } else {
            fb.innerHTML = '<div class="alert alert-warn">⚠️ Esse IP não corresponde ao atacante principal nos logs.</div>';
          }
        });
      }
    };

    document.getElementById('btn-siem-headers')?.addEventListener('click', () => { siemSubMode = 'headers'; renderActiveRoom(); });
    document.getElementById('btn-siem-logs')?.addEventListener('click', () => { siemSubMode = 'logs'; renderActiveRoom(); });
    renderSiemSub();
  }
}

/* ==========================================================================
   ACORDEÃO DE TAREFAS & SUBMISSÃO DE FLAGS
   ========================================================================== */
window.toggleTaskAccordion = function (taskId) {
  openTasksState[taskId] = !openTasksState[taskId];
  const el = document.getElementById(`acc-${taskId}`);
  if (el) el.classList.toggle('open', openTasksState[taskId]);
};

window.toggleQuestionHint = function (qId) {
  const el = document.getElementById(`hint-${qId}`);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
};

window.submitRoomQuestion = function (roomId, qId) {
  const room = ACADEMY_ROOMS.find(r => r.id === roomId);
  if (!room) return;
  const q = getRoomQuestions(room).find(item => item.id === qId);
  const inp = document.getElementById(`ans-${qId}`);
  const fb = document.getElementById(`fb-${qId}`);
  if (!q || !inp || !fb) return;

  const val = inp.value.trim().toLowerCase();
  if (q.answers.includes(val)) {
    NavegixApp.addXP(q.xp, `${room.title}`, q.id);
    NavegixApp.unlockBadge('first_step');
    refreshProgressUI();
    renderActiveRoom();
  } else {
    fb.style.color = '#fca5a5';
    fb.textContent = '✗ Resposta incorreta. Verifica o AttackBox ou usa a pista!';
  }
};

/* ==========================================================================
   SIMULADOR DE ATAQUES (8 CASOS)
   ========================================================================== */
const SIMULATOR_CASES = [
  {
    id: 'sim_ctt',
    title: 'SMS de Encomenda Retida',
    channel: 'SMS',
    sender: '+351 910 000 999',
    subject: 'Entrega pendente',
    body: 'CTT INFO: A sua encomenda PT99812 está retida na alfândega. Pague a taxa de 2,49€ em https://ctt-pagar-taxa-rapido.xyz/confirmar nas próximas 3 horas para evitar devolução.',
    hint: 'Observa o domínio do link (.xyz) e a pressão temporal ("nas próximas 3 horas").',
    isThreat: true,
    explanation: 'É phishing (smishing)! Nota o domínio falso ("ctt-pagar-taxa-rapido.xyz"), o pedido de pagamento urgente e a pressão de tempo.'
  },
  {
    id: 'sim_school',
    title: 'Aviso Oficial da Biblioteca Escolar',
    channel: 'Email Interno',
    sender: 'biblioteca@escola-exemplo.pt',
    subject: 'Devolução de livro requisitado',
    body: 'Olá! Lembramos que o prazo de entrega do livro "Introdução às Redes" termina sexta-feira. Podes entregar presencialmente na biblioteca. Não é necessário responder a este email.',
    hint: 'Verifica se pede palavras-passe, pagamentos ou links suspeitos.',
    isThreat: false,
    explanation: 'Este email parece legítimo: usa o domínio institucional esperado, não pede palavras-passe, não exige pagamentos nem tem links suspeitos.'
  },
  {
    id: 'sim_insta',
    title: 'Mensagem Direta sobre Prémio',
    channel: 'Rede Social',
    sender: '@suporte_oficial_premios_2026',
    subject: 'Parabéns! Foste selecionado!',
    body: 'Ganhaste um telemóvel novo! Para receberes, envia-nos o código de verificação que acabou de chegar ao teu telemóvel e a tua palavra-passe para confirmarmos a conta.',
    hint: 'Alguma empresa séria pede o código 2FA ou a tua palavra-passe?',
    isThreat: true,
    explanation: 'É uma burla para roubo de conta! Nenhuma empresa legítima pede a tua palavra-passe nem códigos de verificação 2FA.'
  },
  {
    id: 'sim_bank',
    title: 'Site de Início de Sessão Suspeito',
    channel: 'Website',
    sender: 'https://bancoportugal-seguranca-login.com/entrar',
    subject: 'Atualização Obrigatória de Segurança',
    body: 'Introduz o teu número de cartão, código PIN e NIF para desbloquear o acesso à tua conta bancária imediatamente.',
    hint: 'Repara no pedido do código PIN do cartão e no domínio não oficial.',
    isThreat: true,
    explanation: 'É um site falso de phishing! Mesmo tendo HTTPS, o domínio não é oficial e pede dados altamente sensíveis (PIN do cartão).'
  },
  {
    id: 'sim_mbway',
    title: 'Burla do Comprador no MB WAY',
    channel: 'WhatsApp',
    sender: '+351 939 000 111 (Desconhecido)',
    subject: 'Compra de artigo usado',
    body: 'Olá! Quero comprar a tua bicicleta. Vou enviar-te o dinheiro por MB WAY, só tens de aceitar o pedido que vai aparecer na tua aplicação e colocar o teu PIN.',
    hint: 'Para RECEBER dinheiro no MB WAY precisas de aceitar um pedido com PIN?',
    isThreat: true,
    explanation: 'É uma burla clássica de MB WAY! Para receber dinheiro não precisas de aceitar pedidos nem inserir o PIN — aceitar um pedido envia dinheiro para o burlão.'
  },
  {
    id: 'sim_gaming',
    title: 'Site de Skins Grátis para Jogos',
    channel: 'Website',
    sender: 'http://skins-gratis-vip-2026.ru/login',
    subject: 'Ganha 5000 moedas grátis!',
    body: 'Faz login com a tua conta Steam/Epic Games aqui para receberes skins lendárias gratuitamente hoje!',
    hint: 'Repara no protocolo HTTP (sem cadeado), no domínio .ru e na promessa de moedas grátis.',
    isThreat: true,
    explanation: 'É um site falso para roubar contas de jogos! Promessas de moedas ou skins grátis pedindo login fora da plataforma oficial são armadilhas.'
  },
  {
    id: 'sim_popup',
    title: 'Pop-up de Vírus no Navegador',
    channel: 'Pop-up Web',
    sender: 'alerta-sistema-rapido.info',
    subject: 'ATENÇÃO: 14 VÍRUS DETETADOS!',
    body: 'O teu computador está infetado! Clica em "Descarregar Limpador Agora" ou liga para o número de suporte técnico imediatamente.',
    hint: 'Os navegadores web conseguem fazer análises de antivírus com pop-ups alarmistas?',
    isThreat: true,
    explanation: 'É Scareware (falso antivírus)! Sites não conseguem analisar o teu computador. Fecha o separador e nunca descarregues programas destes avisos.'
  },
  {
    id: 'sim_2fa_ok',
    title: 'Notificação Oficial na App do Banco',
    channel: 'Notificação na App Oficial',
    sender: 'App Oficial do Banco',
    subject: 'Autorização de compra online',
    body: 'Iniciaste uma compra de 12,90€ na loja que acabaste de abrir. Confirma na aplicação oficial se foste tu.',
    hint: 'Aconteceu mesmo quando estavas a fazer a compra e veio dentro da app oficial.',
    isThreat: false,
    explanation: 'É legítimo! A confirmação dentro da aplicação oficial durante uma compra que tu próprio iniciaste faz parte da autenticação forte (2FA).'
  }
];

/* ==========================================================================
   QUIZ TÉCNICO (10 PERGUNTAS)
   ========================================================================== */
const QUIZ_QUESTIONS = [
  {
    q: 'O que é o phishing?',
    options: [
      'Um programa para acelerar a velocidade da Internet',
      'Uma técnica de fraude que tenta enganar o utilizador para roubar dados',
      'Uma atualização automática do sistema operativo',
      'Um tipo de cabo de rede'
    ],
    correct: 1,
    exp: 'Phishing consiste em mensagens ou sites falsos que imitam entidades reais para roubar palavras-passe, dados bancários ou informação pessoal.'
  },
  {
    q: 'Qual destas palavras-passe é a mais segura?',
    options: ['12345678', 'joao2010', 'Sol!Serafim#2026Mar', 'password'],
    correct: 2,
    exp: 'Uma palavra-passe forte tem pelo menos 12 caracteres e combina letras maiúsculas, minúsculas, números e símbolos.'
  },
  {
    q: 'O que faz um ataque de Ransomware?',
    options: [
      'Limpa ficheiros temporários do computador',
      'Encripta/bloqueia os ficheiros e pede um pagamento para os libertar',
      'Melhora a bateria do telemóvel',
      'Bloqueia apenas anúncios no navegador'
    ],
    correct: 1,
    exp: 'O ransomware bloqueia o acesso aos ficheiros através de encriptação e exige um resgate. Fazer backups regulares ajuda a proteger-te.'
  },
  {
    q: 'Para que serve a Autenticação de Dois Fatores (2FA)?',
    options: [
      'Para adicionar uma segunda camada de proteção além da palavra-passe',
      'Para partilhar a conta com dois amigos ao mesmo tempo',
      'Para apagar o histórico do navegador',
      'Para deixar a palavra-passe mais curta'
    ],
    correct: 0,
    exp: 'Mesmo que alguém descubra a tua palavra-passe, não consegue entrar sem o segundo fator (código na app ou SMS).'
  },
  {
    q: 'Se um site tem o cadeado (HTTPS), isso significa que:',
    options: [
      'O site é 100% honesto e nunca pode ser uma burla',
      'A ligação entre o teu dispositivo e o site está cifrada',
      'Não existem vírus na Internet',
      'Podes partilhar o teu PIN bancário à vontade'
    ],
    correct: 1,
    exp: 'HTTPS cifra a comunicação, mas atacantes também podem criar sites falsos com HTTPS. Verifica sempre o endereço (domínio) do site!'
  },
  {
    q: 'Recebeste uma mensagem de um desconhecido a pedir a tua morada e uma foto. O que deves fazer?',
    options: [
      'Enviar logo para ser simpático',
      'Não partilhar dados pessoais, bloquear/ignorar e avisar um adulto ou professor',
      'Publicar nas redes sociais a tua morada',
      'Dar a tua palavra-passe em vez da morada'
    ],
    correct: 1,
    exp: 'Nunca partilhes dados pessoais, morada ou fotos com desconhecidos online. Pede ajuda a um adulto ou professor se alguém insistir.'
  },
  {
    q: 'Um ficheiro recebido por email chama-se "Fatura_2026.pdf.exe". Qual é o risco?',
    options: [
      'Nenhum, é apenas um PDF normal',
      'É um ficheiro executável (.exe) disfarçado de PDF que pode conter malware',
      'Vai abrir mais depressa no telemóvel',
      'Serve para atualizar o antivírus'
    ],
    correct: 1,
    exp: 'A extensão real é sempre a última (.exe). Os atacantes usam extensões duplas para disfarçar programas maliciosos.'
  },
  {
    q: 'Para receber dinheiro por MB WAY, precisas de:',
    options: [
      'Aceitar um pedido de pagamento com o teu PIN',
      'Enviar a tua palavra-passe do banco ao comprador',
      'Nada — quem envia é que faz a transferência para o teu número',
      'Desativar o bloqueio do telemóvel'
    ],
    correct: 2,
    exp: 'Para receber dinheiro não tens de confirmar nada com PIN. Aceitar um pedido envia o teu dinheiro para outra pessoa!'
  },
  {
    q: 'Qual é o melhor hábito ao usar redes Wi-Fi públicas (cafés, centros comerciais)?',
    options: [
      'Fazer transferências bancárias sem cuidados',
      'Evitar aceder a contas bancárias ou introduzir palavras-passe importantes',
      'Partilhar a tua palavra-passe do email com todos',
      'Desligar todas as atualizações do telemóvel'
    ],
    correct: 1,
    exp: 'Redes Wi-Fi abertas podem ser intercetadas. Para operações sensíveis, prefere os dados móveis ou uma rede segura.'
  },
  {
    q: 'O que deves fazer para evitar perder ficheiros importantes em caso de avaria ou ransomware?',
    options: [
      'Guardar tudo apenas numa pasta chamada "Importante"',
      'Fazer cópias de segurança (backups) regulares num disco externo ou nuvem segura',
      'Desinstalar o antivírus',
      'Abrir todos os anexos recebidos por email'
    ],
    correct: 1,
    exp: 'Cópias de segurança (backups) offline ou na nuvem garantem que recuperas os teus trabalhos e fotos mesmo após um ataque.'
  }
];

let simIndex = 0;
let simAnswered = false;
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function refreshProgressUI() {
  const state = NavegixApp.getState();
  const lvl = NavegixApp.getLevel(state.xp);
  const titleEl = document.getElementById('academy-level-title');
  const textEl = document.getElementById('academy-xp-text');
  const barEl = document.getElementById('academy-xp-bar');
  const roomsDoneEl = document.getElementById('stat-rooms-done');
  const flagsDoneEl = document.getElementById('stat-flags-done');

  const completedRooms = ACADEMY_ROOMS.filter(r => isRoomComplete(r, state)).length;
  const totalFlags = ACADEMY_ROOMS.flatMap(r => getRoomQuestions(r)).filter(q => state.completedChallenges.includes(q.id)).length;

  if (titleEl) titleEl.textContent = `Nível ${lvl.level} — ${lvl.title}`;
  if (textEl) textEl.textContent = `${state.xp} XP acumulados • ${state.completedChallenges.length} desafios concluídos`;
  if (barEl) {
    const pct = Math.min(100, Math.round((state.xp / 1000) * 100));
    barEl.style.width = `${pct}%`;
  }
  if (roomsDoneEl) roomsDoneEl.textContent = `${completedRooms} / ${ACADEMY_ROOMS.length}`;
  if (flagsDoneEl) flagsDoneEl.textContent = `${totalFlags}`;

  renderRanking();
}

function renderSimulatorCase() {
  const c = SIMULATOR_CASES[simIndex];
  simAnswered = false;
  document.getElementById('sim-counter').textContent = `Caso ${simIndex + 1} de ${SIMULATOR_CASES.length}`;
  document.getElementById('sim-title').textContent = c.title;
  document.getElementById('sim-artifact').innerHTML = `
    <div class="sim-meta">
      <div><strong>Canal:</strong> ${NavegixApp.escapeHTML(c.channel)}</div>
      <div><strong>Remetente / Origem:</strong> <code>${NavegixApp.escapeHTML(c.sender)}</code></div>
      <div><strong>Assunto:</strong> ${NavegixApp.escapeHTML(c.subject)}</div>
    </div>
    <p>${NavegixApp.escapeHTML(c.body)}</p>
  `;
  const fb = document.getElementById('sim-feedback');
  fb.style.display = 'none';
  fb.innerHTML = '';
  const hintBox = document.getElementById('sim-hint');
  if (hintBox) {
    hintBox.style.display = 'none';
    hintBox.textContent = '';
  }
  document.getElementById('btn-sim-next').style.display = 'none';
}

function handleSimulatorAnswer(userSaysThreat) {
  if (simAnswered) return;
  simAnswered = true;
  const c = SIMULATOR_CASES[simIndex];
  const correct = userSaysThreat === c.isThreat;
  const fb = document.getElementById('sim-feedback');
  fb.style.display = 'block';

  if (correct) {
    const res = NavegixApp.addXP(40, `Simulador: ${c.title}`, c.id);
    NavegixApp.unlockBadge('first_step');
    if (c.isThreat) NavegixApp.unlockBadge('phishing_hunter');
    fb.className = 'alert alert-success';
    fb.innerHTML = `<strong>Correto!</strong> ${res.awarded ? '+40 XP ganhos. ' : '(Desafio já concluído antes). '}${NavegixApp.escapeHTML(c.explanation)}`;
  } else {
    fb.className = 'alert alert-danger';
    fb.innerHTML = `<strong>Atenção!</strong> ${NavegixApp.escapeHTML(c.explanation)}`;
  }

  document.getElementById('btn-sim-next').style.display = 'inline-flex';
  refreshProgressUI();
}

function getAllQuizQuestions() {
  const custom = (window.NavegixApp && NavegixApp.getCustomQuiz) ? NavegixApp.getCustomQuiz() : [];
  return [...QUIZ_QUESTIONS, ...custom];
}

function renderQuizQuestion() {
  const container = document.getElementById('quiz-container');
  const allQuestions = getAllQuizQuestions();
  if (quizIndex >= allQuestions.length) {
    const pct = Math.round((quizScore / allQuestions.length) * 100);
    const state = NavegixApp.getState();
    if (pct > state.quizBestScore) {
      state.quizBestScore = pct;
      NavegixApp.saveState(state);
    }
    if (pct >= 80) NavegixApp.unlockBadge('quiz_master');
    NavegixApp.addXP(quizScore * 15, `Quiz concluído (${pct}%)`, 'quiz_main_' + quizScore);
    refreshProgressUI();

    container.innerHTML = `
      <span class="threat-badge badge-safe">Quiz Concluído</span>
      <h2 style="margin-top:0.5rem;">Resultado: ${quizScore} / ${allQuestions.length} (${pct}%)</h2>
      <p style="color:var(--text-secondary);">
        ${pct >= 80 ? 'Excelente! Demonstraste ótimos conhecimentos de cibersegurança.' : 'Bom esforço! Revê a secção Aprender e tenta novamente para melhorar a pontuação.'}
      </p>
      <div style="display:flex;gap:0.8rem;margin-top:1rem;">
        <button class="btn btn-primary" onclick="restartQuiz()">Repetir Quiz</button>
        <a href="perfil.html" class="btn btn-secondary">Ver o meu Perfil</a>
      </div>
    `;
    return;
  }

  quizAnswered = false;
  const item = allQuestions[quizIndex];
  document.getElementById('quiz-progress').textContent = `Pergunta ${quizIndex + 1} de ${allQuestions.length}`;
  document.getElementById('quiz-score-live').textContent = `Pontuação: ${quizScore}`;
  document.getElementById('quiz-question').textContent = item.q;

  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = '';
  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleQuizAnswer(idx, btn));
    optionsEl.appendChild(btn);
  });

  document.getElementById('quiz-feedback').style.display = 'none';
  document.getElementById('btn-quiz-next').style.display = 'none';
}

function handleQuizAnswer(selectedIdx, btn) {
  if (quizAnswered) return;
  quizAnswered = true;
  const item = getAllQuizQuestions()[quizIndex];
  const buttons = document.querySelectorAll('#quiz-options .quiz-option');
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === item.correct) b.classList.add('correct');
  });

  const fb = document.getElementById('quiz-feedback');
  fb.style.display = 'block';
  if (selectedIdx === item.correct) {
    quizScore++;
    NavegixApp.unlockBadge('first_step');
    fb.className = 'alert alert-success';
    fb.innerHTML = `<strong>Certo!</strong> ${NavegixApp.escapeHTML(item.exp)}`;
  } else {
    btn.classList.add('wrong');
    fb.className = 'alert alert-warn';
    fb.innerHTML = `<strong>Quase!</strong> ${NavegixApp.escapeHTML(item.exp)}`;
  }

  document.getElementById('quiz-score-live').textContent = `Pontuação: ${quizScore}`;
  document.getElementById('btn-quiz-next').style.display = 'inline-flex';
}

window.restartQuiz = function () {
  quizIndex = 0;
  quizScore = 0;
  location.reload();
};

function renderRanking() {
  const tbody = document.getElementById('ranking-body');
  if (!tbody) return;
  const state = NavegixApp.getState();
  const sampleUsers = [
    { name: 'Beatriz_TGPSI', xp: 640 },
    { name: 'Tiago_Sec', xp: 450 },
    { name: 'Ines_Digital', xp: 290 },
    { name: 'Rafael_9B', xp: 140 }
  ];
  const all = [
    ...sampleUsers,
    { name: `${state.userName} (Tu)`, xp: state.xp, isMe: true }
  ].sort((a, b) => b.xp - a.xp);

  tbody.innerHTML = all.map((u, idx) => {
    const lvl = NavegixApp.getLevel(u.xp);
    return `
      <tr class="${u.isMe ? 'ranking-row-me' : ''}">
        <td><strong>#${idx + 1}</strong></td>
        <td>${NavegixApp.escapeHTML(u.name)}</td>
        <td>Nível ${lvl.level} (${lvl.title})</td>
        <td><strong>${u.xp} XP</strong></td>
      </tr>
    `;
  }).join('');
}

/* ==========================================================================
   JOGO INTERATIVO: LIGAR CONCEITOS COM LINHAS SVG
   ========================================================================== */
const MATCH_PAIRS = [
  { id: 'm1', left: '🎣 Phishing', right: 'Verificar sempre o domínio e remetente antes de clicar' },
  { id: 'm2', left: '🦠 Ransomware', right: 'Fazer cópias de segurança (backups) regulares' },
  { id: 'm3', left: '🔓 Palavra-passe Fraca', right: 'Usar 12+ caracteres únicos e ativar 2FA' },
  { id: 'm4', left: '💉 SQL Injection', right: 'Utilizar Consultas Preparadas (Prepared Statements)' },
  { id: 'm5', left: '📶 Wi-Fi Público Aberto', right: 'Evitar aceder a contas bancárias em redes sem proteção' }
];

let selectedLeftId = null;
let matchedIds = [];
let shuffledRight = [];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawMatchLines() {
  const board = document.getElementById('match-board');
  const svg = document.getElementById('match-svg');
  if (!board || !svg) return;
  const boardRect = board.getBoundingClientRect();
  svg.innerHTML = '';

  matchedIds.forEach(id => {
    const lEl = document.querySelector(`.match-node[data-side="left"][data-id="${id}"]`);
    const rEl = document.querySelector(`.match-node[data-side="right"][data-id="${id}"]`);
    if (!lEl || !rEl) return;
    const lRect = lEl.getBoundingClientRect();
    const rRect = rEl.getBoundingClientRect();

    const x1 = lRect.right - boardRect.left;
    const y1 = lRect.top + lRect.height / 2 - boardRect.top;
    const x2 = rRect.left - boardRect.left;
    const y2 = rRect.top + rRect.height / 2 - boardRect.top;
    const cx = (x1 + x2) / 2;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`);
    path.setAttribute('stroke', '#10b981');
    path.setAttribute('stroke-width', '3');
    path.setAttribute('fill', 'none');
    svg.appendChild(path);
  });
}

function renderMatchBoard() {
  const leftCol = document.getElementById('match-left');
  const rightCol = document.getElementById('match-right');
  const fb = document.getElementById('match-feedback');
  if (!leftCol || !rightCol) return;

  leftCol.innerHTML = MATCH_PAIRS.map(p => {
    const isMatched = matchedIds.includes(p.id);
    const isSel = selectedLeftId === p.id;
    return `<button type="button" class="match-node ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-side="left" data-id="${p.id}" ${isMatched ? 'disabled' : ''}>${NavegixApp.escapeHTML(p.left)}</button>`;
  }).join('');

  rightCol.innerHTML = shuffledRight.map(p => {
    const isMatched = matchedIds.includes(p.id);
    return `<button type="button" class="match-node ${isMatched ? 'matched' : ''}" data-side="right" data-id="${p.id}" ${isMatched ? 'disabled' : ''}>${NavegixApp.escapeHTML(p.right)}</button>`;
  }).join('');

  leftCol.querySelectorAll('.match-node').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedLeftId = btn.dataset.id;
      fb.textContent = 'Agora seleciona a defesa correspondente na coluna da direita.';
      fb.style.color = 'var(--text-secondary)';
      renderMatchBoard();
    });
  });

  rightCol.querySelectorAll('.match-node').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!selectedLeftId) {
        fb.textContent = 'Seleciona primeiro um conceito na coluna da esquerda!';
        fb.style.color = '#fcd34d';
        return;
      }
      if (btn.dataset.id === selectedLeftId) {
        matchedIds.push(selectedLeftId);
        selectedLeftId = null;
        renderMatchBoard();
        if (matchedIds.length === MATCH_PAIRS.length) {
          const res = NavegixApp.addXP(45, 'Ligar Conceitos concluído', 'academy_match_game');
          NavegixApp.unlockBadge('first_step');
          refreshProgressUI();
          fb.innerHTML = `<div class="alert alert-success">🎉 <strong>Todas as ligações corretas!</strong> ${res.awarded ? '+45 XP ganhos.' : '(XP já atribuído antes).'}</div>`;
        } else {
          fb.textContent = `✓ Ligação correta! (${matchedIds.length}/${MATCH_PAIRS.length})`;
          fb.style.color = '#6ee7b7';
        }
      } else {
        btn.classList.add('error');
        fb.textContent = '✗ Essa ligação não corresponde. Tenta outra!';
        fb.style.color = '#fca5a5';
        setTimeout(() => btn.classList.remove('error'), 500);
      }
    });
  });

  requestAnimationFrame(drawMatchLines);
}

function initMatchGame() {
  selectedLeftId = null;
  matchedIds = [];
  shuffledRight = shuffleArray(MATCH_PAIRS);
  const resetBtn = document.getElementById('btn-reset-match');
  if (resetBtn) {
    resetBtn.onclick = () => {
      selectedLeftId = null;
      matchedIds = [];
      shuffledRight = shuffleArray(MATCH_PAIRS);
      document.getElementById('match-feedback').textContent = '';
      renderMatchBoard();
    };
  }
  window.addEventListener('resize', drawMatchLines);
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tab === 'ligacoes') requestAnimationFrame(drawMatchLines);
    });
  });
  renderMatchBoard();
}

/* ==========================================================================
   INICIALIZAÇÃO
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  document.querySelectorAll('#category-filters .filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#category-filters .filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.cat;
      renderRoomsCatalog();
    });
  });

  document.getElementById('room-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderRoomsCatalog();
  });

  document.getElementById('toggle-free-mode')?.addEventListener('change', (e) => {
    freeMode = e.target.checked;
    renderRoomsCatalog();
  });

  document.getElementById('btn-sim-threat')?.addEventListener('click', () => handleSimulatorAnswer(true));
  document.getElementById('btn-sim-safe')?.addEventListener('click', () => handleSimulatorAnswer(false));
  document.getElementById('btn-sim-hint')?.addEventListener('click', () => {
    const hintBox = document.getElementById('sim-hint');
    hintBox.style.display = 'block';
    hintBox.textContent = `💡 Pista: ${SIMULATOR_CASES[simIndex].hint}`;
  });
  document.getElementById('btn-sim-next')?.addEventListener('click', () => {
    simIndex = (simIndex + 1) % SIMULATOR_CASES.length;
    renderSimulatorCase();
  });

  document.getElementById('btn-quiz-next')?.addEventListener('click', () => {
    quizIndex++;
    renderQuizQuestion();
  });

  initMatchGame();
  renderRoomsCatalog();
  renderSimulatorCase();
  renderQuizQuestion();
  refreshProgressUI();
});
