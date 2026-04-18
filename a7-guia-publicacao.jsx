import { useState } from "react";

const C = {
  navy: "#1B2A4A", gold: "#C9A84C", goldLight: "#F5EFD9", white: "#FFF",
  bg: "#F8F7F4", green: "#2E7D32", greenBg: "#E8F5E9", red: "#C62828",
  orange: "#E65100", orangeBg: "#FFF3E0", blue: "#1565C0", blueBg: "#E3F2FD",
  gray: "#94A3B8", grayLight: "#F1F5F9", border: "#E2E8F0",
};

const STEPS = [
  {
    phase: "FIREBASE",
    title: "Criar o projeto no Firebase",
    substeps: [
      { text: "Acesse console.firebase.google.com", link: "https://console.firebase.google.com", detail: "Faça login com sua conta Google (a mesma que usa no Gmail)." },
      { text: "Clique em 'Adicionar projeto'", detail: "É o botão grande com um + no centro da tela." },
      { text: "Nome do projeto: a7-impostos", detail: "Digite a7-impostos e clique em Continuar." },
      { text: "Desative o Google Analytics", detail: "Desmarque a chave do Google Analytics. Você não precisa disso. Clique em Criar projeto." },
      { text: "Aguarde e clique em Continuar", detail: "Leva uns 30 segundos. Quando aparecer 'Seu novo projeto está pronto', clique Continuar." },
    ]
  },
  {
    phase: "FIREBASE",
    title: "Ativar o login por e-mail/senha",
    substeps: [
      { text: "No menu lateral esquerdo, clique em Authentication", detail: "Fica na seção 'Criação' (ou 'Build')." },
      { text: "Clique em 'Vamos começar' (ou 'Get started')", detail: "É o botão azul no centro da tela." },
      { text: "Clique em 'E-mail/senha' na lista", detail: "É a primeira opção que aparece na lista de provedores." },
      { text: "Ative a primeira chave e clique Salvar", detail: "Só a primeira opção 'E-mail/senha'. Não precisa ativar 'Link do e-mail'." },
    ]
  },
  {
    phase: "FIREBASE",
    title: "Criar o banco de dados (Firestore)",
    substeps: [
      { text: "No menu lateral, clique em Firestore Database", detail: "Fica logo abaixo do Authentication na seção 'Criação'." },
      { text: "Clique em 'Criar banco de dados'", detail: "É o botão que aparece no centro da tela." },
      { text: "Selecione 'Iniciar no modo de teste'", detail: "Isso permite leitura e escrita sem restrições por 30 dias. Depois você pode ajustar." },
      { text: "Local: southamerica-east1 (São Paulo)", detail: "Selecione essa região para os dados ficarem no Brasil. Clique em Criar." },
      { text: "Aguarde a criação (~30 segundos)", detail: "Quando aparecer a tela vazia do Firestore com 'Iniciar coleção', está pronto." },
    ]
  },
  {
    phase: "FIREBASE",
    title: "Registrar o app web e pegar as chaves",
    substeps: [
      { text: "Volte para a página inicial do projeto", detail: "Clique no ícone de casa (Visão geral do projeto) no menu lateral, no topo." },
      { text: "Clique no ícone </> (Web)", detail: "São 3 ícones no centro da tela (iOS, Android, Web). Clique no terceiro, que parece um código </>" },
      { text: "Apelido: a7-web", detail: "Digite a7-web no campo 'Apelido do app'." },
      { text: "NÃO marque 'Firebase Hosting'", detail: "Deixe desmarcado. Vamos usar o Netlify para hospedar." },
      { text: "Clique em 'Registrar app'", detail: "Vai aparecer um bloco de código com as chaves." },
      { text: "COPIE OS VALORES DO firebaseConfig", detail: "Aparece um código JavaScript com apiKey, authDomain, projectId, etc. Copie cada valor (sem as aspas) e guarde num bloco de notas. São 6 valores." },
    ]
  },
  {
    phase: "GITHUB",
    title: "Subir os arquivos no GitHub",
    substeps: [
      { text: "Acesse github.com e faça login", link: "https://github.com", detail: "Crie uma conta se não tiver. É gratuito." },
      { text: "Clique no '+' e depois 'New repository'", detail: "O botão + fica no canto superior direito, ao lado da foto do perfil." },
      { text: "Nome: a7-impostos / Private", detail: "Coloque o nome a7-impostos, selecione Private e clique 'Create repository'." },
      { text: "Clique em 'uploading an existing file'", detail: "Na página que abriu, tem um link azul 'uploading an existing file'. Clique nele." },
      { text: "Extraia o ZIP e arraste TODOS os arquivos para o GitHub", detail: "Abra a pasta a7-firebase que veio no ZIP. Selecione TODOS os arquivos e pastas (src, public, package.json, etc.) e arraste para a área de upload do GitHub." },
      { text: "Clique em 'Commit changes'", detail: "Aguarde o upload terminar e clique no botão verde 'Commit changes'." },
    ]
  },
  {
    phase: "NETLIFY",
    title: "Publicar no Netlify",
    substeps: [
      { text: "Acesse app.netlify.com e faça login com GitHub", link: "https://app.netlify.com", detail: "Clique em 'Log in' e escolha 'GitHub'. Autorize o acesso." },
      { text: "Clique em 'Add new site' → 'Import an existing project'", detail: "É o botão no canto superior direito da dashboard." },
      { text: "Selecione GitHub e encontre o repositório a7-impostos", detail: "Pode pedir para autorizar. Depois selecione o repositório a7-impostos na lista." },
      { text: "Build command: npm run build", detail: "No campo 'Build command', digite: npm run build" },
      { text: "Publish directory: dist", detail: "No campo 'Publish directory', digite: dist" },
    ]
  },
  {
    phase: "NETLIFY",
    title: "Configurar as variáveis de ambiente (MAIS IMPORTANTE)",
    substeps: [
      { text: "ANTES de clicar Deploy, clique em 'Show advanced' ou 'Environment variables'", detail: "Tem que adicionar as variáveis ANTES do primeiro deploy. Procure o link 'Show advanced' ou a seção 'Environment variables'." },
      { text: "Adicione variável: VITE_FB_API_KEY", detail: "Clique em 'New variable'. No campo Key coloque VITE_FB_API_KEY e no campo Value cole o valor do apiKey que você copiou do Firebase (aquele que começa com AIza...)." },
      { text: "Adicione: VITE_FB_AUTH_DOMAIN", detail: "Key: VITE_FB_AUTH_DOMAIN / Value: a7-impostos.firebaseapp.com (o valor do authDomain)" },
      { text: "Adicione: VITE_FB_PROJECT_ID", detail: "Key: VITE_FB_PROJECT_ID / Value: a7-impostos (o valor do projectId)" },
      { text: "Adicione: VITE_FB_STORAGE_BUCKET", detail: "Key: VITE_FB_STORAGE_BUCKET / Value: a7-impostos.firebasestorage.app (o valor do storageBucket)" },
      { text: "Adicione: VITE_FB_MESSAGING_SENDER_ID", detail: "Key: VITE_FB_MESSAGING_SENDER_ID / Value: o número do messagingSenderId" },
      { text: "Adicione: VITE_FB_APP_ID", detail: "Key: VITE_FB_APP_ID / Value: o valor do appId (começa com 1: ...)" },
      { text: "Agora clique em 'Deploy site'", detail: "Com as 6 variáveis adicionadas, clique no botão 'Deploy site'. Aguarde ~2 minutos." },
    ]
  },
  {
    phase: "PRONTO",
    title: "Acessar o site e fazer primeiro login",
    substeps: [
      { text: "Copie a URL que o Netlify gerou", detail: "Algo como https://a7-impostos-xyz.netlify.app. Essa é a URL do seu site." },
      { text: "Acesse a URL e clique em 'Cadastrar'", detail: "Na tela de login, clique na aba 'Cadastrar'." },
      { text: "Preencha: seu nome, e-mail e senha (mín. 6 caracteres)", detail: "Como é o primeiro usuário, você vira admin automaticamente e as 59 empresas são carregadas." },
      { text: "Pronto! Você está dentro do sistema", detail: "O painel vai aparecer com todas as empresas organizadas por regime." },
      { text: "Para a terceirizada: envie a URL por WhatsApp", detail: "Ela acessa, clica em 'Cadastrar', e você aprova na aba 'Usuários'." },
    ]
  },
];

const PHASE_COLORS = {
  FIREBASE: { bg: "#FFF8E1", border: "#FFB300", icon: "🔥", label: "Firebase" },
  GITHUB: { bg: "#F3E5F5", border: "#8E24AA", icon: "📦", label: "GitHub" },
  NETLIFY: { bg: "#E3F2FD", border: "#1565C0", icon: "🚀", label: "Netlify" },
  PRONTO: { bg: C.greenBg, border: C.green, icon: "✅", label: "Pronto!" },
};

export default function App() {
  const [current, setCurrent] = useState(0);
  const [checked, setChecked] = useState({});

  const step = STEPS[current];
  const pc = PHASE_COLORS[step.phase];
  const allChecked = step.substeps.every((_, i) => checked[`${current}-${i}`]);
  const totalSteps = STEPS.reduce((s, st) => s + st.substeps.length, 0);
  const doneSteps = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((doneSteps / totalSteps) * 100);

  function toggleCheck(i) {
    setChecked(prev => ({ ...prev, [`${current}-${i}`]: !prev[`${current}-${i}`] }));
  }

  return (
    <div style={{ fontFamily: "'Segoe UI',system-ui,sans-serif", background: C.bg, minHeight: "100vh", color: C.navy }}>
      {/* Header */}
      <div style={{ background: C.navy, padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: C.navy }}>A7</div>
        <div>
          <div style={{ color: C.white, fontWeight: 700, fontSize: 16 }}>Guia de Publicação</div>
          <div style={{ color: C.gold, fontSize: 11 }}>Firebase + Netlify — Passo a passo</div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <div style={{ fontSize: 11, color: C.gold, fontWeight: 600 }}>{pct}% concluído</div>
          <div style={{ width: 120, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.15)", marginTop: 4 }}>
            <div style={{ height: "100%", width: `${pct}%`, background: C.gold, borderRadius: 2, transition: "width 0.4s" }} />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 700, margin: "0 auto", padding: "20px 16px" }}>
        {/* Step navigation */}
        <div style={{ display: "flex", gap: 4, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
          {STEPS.map((s, i) => {
            const p = PHASE_COLORS[s.phase];
            const done = s.substeps.every((_, j) => checked[`${i}-${j}`]);
            return (
              <button key={i} onClick={() => setCurrent(i)} style={{
                padding: "6px 12px", borderRadius: 8, border: current === i ? `2px solid ${p.border}` : `1px solid ${C.border}`,
                background: done ? p.bg : current === i ? C.white : C.grayLight,
                color: current === i ? p.border : C.gray, fontWeight: 600, fontSize: 11, cursor: "pointer",
                whiteSpace: "nowrap", minWidth: 36, position: "relative",
              }}>
                {done ? "✓" : i + 1}
              </button>
            );
          })}
        </div>

        {/* Phase badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 20 }}>{pc.icon}</span>
          <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 6, background: pc.bg, color: pc.border, border: `1px solid ${pc.border}33`, letterSpacing: 0.5 }}>
            {pc.label}
          </span>
          <span style={{ fontSize: 12, color: C.gray }}>Etapa {current + 1} de {STEPS.length}</span>
        </div>

        {/* Title */}
        <h2 style={{ fontSize: 22, fontWeight: 800, color: C.navy, marginBottom: 20, lineHeight: 1.3 }}>
          {step.title}
        </h2>

        {/* Substeps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {step.substeps.map((sub, i) => {
            const done = checked[`${current}-${i}`];
            return (
              <div key={i} onClick={() => toggleCheck(i)} style={{
                background: C.white, borderRadius: 12, border: `1px solid ${done ? C.green + "44" : C.border}`,
                padding: "14px 16px", cursor: "pointer", transition: "all 0.2s",
                borderLeft: `4px solid ${done ? C.green : C.border}`,
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 6, flexShrink: 0, marginTop: 1,
                    background: done ? C.green : C.grayLight, border: `2px solid ${done ? C.green : C.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: C.white, fontWeight: 700, fontSize: 14, transition: "all 0.2s",
                  }}>
                    {done ? "✓" : ""}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: done ? C.green : C.navy, marginBottom: 4, lineHeight: 1.4 }}>
                      {sub.text}
                    </div>
                    <div style={{ fontSize: 12, color: "#666", lineHeight: 1.6 }}>
                      {sub.detail}
                    </div>
                    {sub.link && (
                      <a href={sub.link} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                        style={{ display: "inline-block", marginTop: 6, fontSize: 11, color: C.blue, fontWeight: 600, textDecoration: "none", padding: "3px 10px", borderRadius: 6, background: C.blueBg, border: `1px solid ${C.blue}22` }}>
                        Abrir {sub.link.replace("https://", "")} ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, paddingTop: 16, borderTop: `1px solid ${C.border}` }}>
          <button onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}
            style={{ padding: "8px 20px", borderRadius: 8, border: `1px solid ${C.border}`, background: C.white, color: current === 0 ? C.gray : C.navy, fontWeight: 600, fontSize: 13, cursor: current === 0 ? "default" : "pointer", opacity: current === 0 ? 0.4 : 1 }}>
            ← Anterior
          </button>

          {allChecked && current < STEPS.length - 1 && (
            <div style={{ fontSize: 12, color: C.green, fontWeight: 600, animation: "pulse 1.5s infinite" }}>
              Tudo marcado! Avance →
            </div>
          )}

          <button onClick={() => setCurrent(Math.min(STEPS.length - 1, current + 1))} disabled={current === STEPS.length - 1}
            style={{ padding: "8px 20px", borderRadius: 8, border: "none", background: current === STEPS.length - 1 ? C.grayLight : C.gold, color: C.navy, fontWeight: 700, fontSize: 13, cursor: current === STEPS.length - 1 ? "default" : "pointer", opacity: current === STEPS.length - 1 ? 0.4 : 1 }}>
            Próximo →
          </button>
        </div>

        {/* Chave reference helper */}
        {current === 6 && (
          <div style={{ marginTop: 20, background: C.orangeBg, borderRadius: 12, padding: 16, border: `1px solid ${C.orange}33` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.orange, marginBottom: 8 }}>Referência: de onde vem cada variável</div>
            <div style={{ fontSize: 12, color: "#555", lineHeight: 2, fontFamily: "monospace" }}>
              <div><b>apiKey</b> → VITE_FB_API_KEY</div>
              <div><b>authDomain</b> → VITE_FB_AUTH_DOMAIN</div>
              <div><b>projectId</b> → VITE_FB_PROJECT_ID</div>
              <div><b>storageBucket</b> → VITE_FB_STORAGE_BUCKET</div>
              <div><b>messagingSenderId</b> → VITE_FB_MESSAGING_SENDER_ID</div>
              <div><b>appId</b> → VITE_FB_APP_ID</div>
            </div>
            <div style={{ fontSize: 11, color: C.orange, marginTop: 8, fontWeight: 600 }}>
              Cada valor do firebaseConfig que você copiou no passo 4 vai numa variável com o prefixo VITE_FB_
            </div>
          </div>
        )}

        {current === STEPS.length - 1 && allChecked && (
          <div style={{ marginTop: 20, background: C.greenBg, borderRadius: 12, padding: 20, border: `1px solid ${C.green}33`, textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🎉</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: C.green, marginBottom: 4 }}>Publicação concluída!</div>
            <div style={{ fontSize: 13, color: "#555", lineHeight: 1.6 }}>
              Seu site está no ar. Envie a URL para a terceirizada e aprove o acesso dela na aba Usuários.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
