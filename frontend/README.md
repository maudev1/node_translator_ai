# Translation Frontend - Vue.js 3

Frontend moderno construído com Vue.js 3, Vite e Pinia para o sistema de tradução.

## 🚀 Tecnologias

- Vue.js 3 (Composition API)
- Vite
- Pinia (State Management)
- Axios
- Bootstrap 5
- Font Awesome

## 📦 Instalação

```bash
npm install
```

## ⚙️ Configuração

1. Copie o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```

2. Configure a URL da API (opcional):
```env
VITE_API_URL=http://localhost:3000/api
```

## 🎯 Como Usar

### Desenvolvimento
```bash
npm run dev
```
O frontend estará disponível em `http://localhost:5173`

### Build para Produção
```bash
npm run build
```

### Preview da Build
```bash
npm run preview
```

## 🎨 Funcionalidades

### Interface Principal
- ✅ Navegação entre textos (Anterior/Próximo)
- ✅ Barra de progresso visual
- ✅ Contador de progresso (#/Total)
- ✅ Campo de texto com contador de caracteres

### Traduções
- 🌐 **Google Translate**: Tradução rápida e gratuita
- 🤖 **IA Local (Ollama)**: Tradução com Mistral 7B rodando localmente
- ☁️ **IA Remota (Groq)**: Tradução com Llama 3.1 na nuvem

### Gerenciamento
- 💾 Salvar tradução e continuar automaticamente
- 🔄 Resetar progresso
- 📊 Estatísticas em tempo real
- 🎯 Histórico de traduções na sessão

## 📁 Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/         # Componentes reutilizáveis
│   ├── views/             # Views/Páginas
│   │   └── TranslatorView.vue
│   ├── stores/            # Pinia stores
│   │   └── translator.js
│   ├── services/          # API services
│   │   └── api.js
│   ├── App.vue            # Componente principal
│   ├── main.js            # Entry point
│   └── style.css          # Estilos globais
├── index.html             # HTML principal
├── vite.config.js         # Configuração Vite
└── package.json
```

## 🔧 Arquitetura

### State Management (Pinia)
O estado da aplicação é gerenciado pelo Pinia com a store `translator`:

**State:**
- `texts`: Array de todos os textos
- `currentIndex`: Índice do texto atual
- `currentText`: Texto sendo editado
- `totalTexts`: Total de textos
- `loading`: Estado de carregamento
- `error`: Mensagens de erro
- `translationHistory`: Histórico de traduções

**Getters:**
- `currentProgress`: Progresso formatado
- `hasNext`: Verifica se há próximo texto
- `hasPrevious`: Verifica se há texto anterior
- `progressPercentage`: Percentual de progresso

**Actions:**
- `loadAllTexts()`: Carrega todos os textos
- `loadTextByIndex(index)`: Carrega texto específico
- `saveTranslation()`: Salva tradução
- `translateWithGoogle()`: Traduz com Google
- `translateWithGroq()`: Traduz com IA Remota
- `translateWithOllama()`: Traduz com IA Local
- `nextText()`: Avança para próximo
- `previousText()`: Volta para anterior
- `saveAndContinue()`: Salva e avança
- `reset()`: Reseta para o início

### API Service
Centraliza todas as chamadas HTTP com axios:

```javascript
// Exemplos de uso
import { textApi, translationApi } from '@/services/api';

// Buscar textos
const texts = await textApi.getAll();

// Traduzir
const result = await translationApi.translateWithGroq(text);
```

## 🎨 Customização

### Cores
Edite as cores no arquivo `src/style.css`:

```css
/* Gradiente principal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Cores dos botões */
.btn-primary { background: linear-gradient(...); }
.btn-success { background: linear-gradient(...); }
```

### Layout
O layout é responsivo e se adapta a diferentes tamanhos de tela usando Bootstrap 5.

## 🐛 Troubleshooting

### Erro de CORS
Certifique-se de que o backend está rodando e configurado para aceitar requisições do frontend.

### Erro de conexão com API
Verifique se a URL da API no `.env` está correta e o backend está rodando.

### Build não funciona
Limpe o cache e reinstale:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- 📱 Smartphones (< 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktops (> 1024px)

## 🔐 Segurança

- Sem armazenamento de chaves de API no frontend
- Validação de dados antes de enviar ao backend
- Tratamento adequado de erros
- Sanitização de inputs

## 🚀 Deploy

Para fazer deploy, construa o projeto e sirva a pasta `dist`:

```bash
npm run build
# A pasta dist/ contém os arquivos estáticos prontos para deploy
```

Pode fazer deploy em:
- Vercel
- Netlify
- GitHub Pages
- Qualquer servidor de arquivos estáticos
