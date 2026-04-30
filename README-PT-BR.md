<p align="center">
  <a href="https://contatocaiomenin.netlify.app">
    <img src="https://github.com/ApenasCaio/Christmas-Tree-3D/raw/main/assets/menin-logo.png" alt="Menin Logo" width="100%"/>
  </a>
</p>

---

# Projeto Pessoal — Roleta Interativa 🎡
### Vue 3 • Vite • Pinia • Tailwind CSS 4

<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/status-concluído-green">
  <img alt="Tipo" src="https://img.shields.io/badge/tipo-pessoal-blue">
</p>

---

## ℹ️ Visão Geral do Projeto

### 📝 Resumo
Este projeto é uma **Single Page Application (SPA)** moderna e responsiva que permite aos usuários criar roletas personalizadas para sorteios ou tomada de decisões. Apresenta renderização em canvas de alta fidelidade, física realista e efeitos visuais/sonoros imersivos.

### 🎯 Objetivo
Projeto pessoal desenvolvido para aprofundar conhecimentos em **Vue 3 (Composition API)**, gerenciamento de estado com **Pinia** e APIs complexas do navegador, como **HTML5 Canvas** (para gráficos 2D) e **Web Audio API** (para geração de som procedimental).

### ✨ Palavras-chave
Vue.js, Vite, Pinia, Tailwind CSS, Canvas API, Web Audio API, Simulação de Física, Dark Mode

---

### 🕹️ Funcionalidades Implementadas
- **Renderização Dinâmica em Canvas:** As fatias são geradas em tempo real com base na lista de itens do usuário.
- **Motor de Física:** Simulação de inércia, fricção e lógica "anti-manipulação" para resultados justos.
- **Controles em Tempo Real:** Adicione/Remova itens via campo de texto ou barra lateral com atualização visual imediata.
- **Áudio Procedimental:** Sons de "clique" realistas gerados via `AudioContext` conforme a roleta atinge os pinos.
- **Polimento Visual:** Luzes LED RGB ao redor da roleta (exclusivo para Modo Escuro) e celebração com confetes.
- **Temas Inteligentes:** Suporte global a Modo Escuro/Claro com persistência via `localStorage`.
- **Layout Responsivo:** Interface otimizada para desktop (visão compacta) e dispositivos móveis (toque).
- **Persistência:** Itens e configurações são salvos automaticamente entre sessões.

---

### ⚡️ Tecnologias & Versões
- **Vue 3** — versão **3.5.32**
- **Vite** — versão **8.0.10**
- **Pinia** — version **3.0.4**
- **Tailwind CSS** — versão **4.2.4**
- **HTML5 Canvas API** — para renderização de alta performance.
- **Web Audio API** — para efeitos sonoros em tempo real.

---

### 🔧 Ambiente de Desenvolvimento
- Editor: Visual Studio Code
- Navegador: OperaGX / Chrome / Firefox (suporte moderno para Canvas/Audio)
- Gerenciador de Pacotes: npm

---

### 🎓 Notas Técnicas
- **Física da Roleta**
  - Utiliza `requestAnimationFrame` para animações fluidas a 60fps.
  - Implementa `easeOutCubic` para uma desaceleração natural.
  - O resultado é pré-calculado, mas a animação é executada de forma realista.
- **Sistema de Temas**
  - Utiliza Variáveis CSS (`--bg-color`, `--text-color`) para transições suaves.
  - Variantes customizadas do Tailwind v4 para controle refinado do modo escuro.
- **Sistema de Áudio**
  - Utiliza osciladores e nós de ganho para simular o clique mecânico sem a necessidade de arquivos `.mp3` externos.

---

### 🚀 Como Executar
1. Clone o repositório.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Gere o build de produção:
   ```bash
   npm run build
   ```

---

## 📂 Estrutura do Repositório

```
roleta/
├── src/
│   ├── components/       # WheelCanvas, Navbar, ControlsPanel, etc.
│   ├── stores/           # Pinia wheelStore
│   ├── composables/      # Lógica de física e matemática
│   ├── utils/            # Helpers de cores e aleatoriedade
│   └── views/            # Página principal (Home)
├── public/               # Favicons e assets estáticos
├── index.html            # Ponto de entrada
└── package.json          # Dependências e scripts
```

---

## 📋 Licença
Sinta-se à vontade para usar este projeto para aprendizado e experimentação.
