# 🌐 TOA - Translator Tool (Vue.js + Node.js)

Complete translation system with multiple AI engines, built with Vue.js 3 on the frontend and Node.js + Express on the backend.

## 📋 Overview

This project is a complete refactoring of a PHP system into a modern architecture with frontend/backend separation, offering:

- 🎨 **Modern interface** with Vue.js 3 and Bootstrap 5
- 🔧 **RESTful API** with Node.js and Express
- 🤖 **Multiple translation engines**:
  - Google Translate (free)
  - Groq AI with Llama 3.1 (remote)
- 💾 **File management** for .properties files
- 📊 **Real-time statistics**
- 🎯 **Progress system** and navigation
- 🌍 **Full IETF language support** (100+ languages)

## 🏗️ Arquitetura

```
translator-app/
├── backend/           # API Node.js + Express
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   └── server.js
│   ├── data/
│   │   ├── input/    # strings.properties (entrada)
│   │   └── output/   # strings.properties (saída)
│   └── package.json
│
└── frontend/          # Vue.js 3 + Vite
    ├── src/
    │   ├── views/
    │   ├── stores/
    │   ├── services/
    │   └── App.vue
    └── package.json
```

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- (Opcional) Ollama instalado localmente

### 1. Clone o repositório

```bash
git clone https://github.com/maudev1/node_translator_ai
cd translator-app
```

### 2. Configure o Backend

```bash
cd backend
npm install

# Configure variáveis de ambiente
cp .env.example .env
# Edite o .env com sua chave do Groq

# Inicie o servidor
npm run dev
```

O backend estará rodando em `http://localhost:3000`

### 3. Configure o Frontend

```bash
cd frontend
npm install

# Configure variáveis de ambiente (opcional)
cp .env.example .env

# Inicie o frontend
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

### 4. Acesse a aplicação

Abra seu navegador em `http://localhost:5173` e comece a traduzir!

## 📚 Documentação Detalhada

- [Backend README](./backend/README.md) - Documentação completa da API
- [Frontend README](./frontend/README.md) - Documentação completa do frontend

## 🎯 Funcionalidades

### Interface de Tradução

- ✅ Navegação entre textos (Anterior/Próximo)
- ✅ Barra de progresso visual com percentual
- ✅ Exibição de chave e valor do texto
- ✅ Contador de caracteres em tempo real
- ✅ Feedback visual de sucesso e erro

### 💾 Sistema de Persistência

- ✅ **Estado salvo permanentemente** (mesmo fechando o navegador)
- ✅ **Dupla camada**: LocalStorage + arquivo JSON no backend
- ✅ **Sincronização automática** entre frontend e backend
- ✅ **Trabalha offline** com cache local
- ✅ **Backup/Restore** completo do estado
- ✅ **Histórico persistente** de todas as traduções
- ✅ **Estatísticas acumuladas** por engine
- ✅ **Configurações personalizadas** salvas

**Veja [PERSISTENCE.md](./PERSISTENCE.md) para detalhes técnicos**

### Engines de Tradução

#### 🌐 Google Translate
- Tradução rápida e gratuita
- Suporta detecção automática de idioma
- Ideal para traduções simples

#### ☁️ IA Remota (Groq)
- Powered by Llama 3.1 8B
- Tradução contextual e precisa
- Requer API key (grátis em groq.com)

#### 🤖 IA Local (Ollama)
- Roda Mistral 7B localmente
- Totalmente offline e privado
- Requer Ollama instalado

### Gerenciamento

- 💾 **Salvar & Continuar**: Salva tradução e avança automaticamente
- 🔄 **Resetar**: Volta para o primeiro texto
- 📊 **Estatísticas**: Visualize progresso em tempo real
- 🎯 **Histórico**: Acompanhe traduções da sessão

## 🔧 Configuração

### Arquivo de Entrada (strings.properties)

Coloque seu arquivo em `backend/data/input/strings.properties`:

```properties
app.title=My Application
app.description=This is a description
app.button.save=Save
app.button.cancel=Cancel
app.message.success=Success!
```

### API Keys

#### Groq (IA Remota)
1. Crie uma conta grátis em [console.groq.com](https://console.groq.com)
2. Gere uma API key
3. Adicione no `backend/.env`:
```env
GROQ_API_KEY=gsk_sua_chave_aqui
```

#### Ollama (IA Local)
1. Instale: [ollama.ai](https://ollama.ai)
2. Baixe o modelo:
```bash
ollama pull mistral:7b
```
3. Ollama roda automaticamente em `http://localhost:11434`

## 📊 API Endpoints

### Textos
- `GET /api/texts` - Lista todos os textos
- `GET /api/texts/:index` - Busca texto por índice
- `POST /api/texts/save` - Salva tradução

### Traduções
- `POST /api/translations/google` - Traduz com Google
- `POST /api/translations/groq` - Traduz com IA Remota
- `POST /api/translations/ollama` - Traduz com IA Local
- `POST /api/translations/detect-language` - Detecta idioma

## 🛠️ Scripts Úteis

### Backend
```bash
npm start          # Produção
npm run dev        # Desenvolvimento com nodemon
```

### Frontend
```bash
npm run dev        # Desenvolvimento
npm run build      # Build para produção
npm run preview    # Preview da build
```

## 🔍 Comparação com Versão Original

### ❌ Versão Original (PHP)
- Código monolítico em um único arquivo
- jQuery para manipulação do DOM
- Sessions do PHP para estado
- Difícil de manter e testar

### ✅ Nova Versão (Vue.js + Node.js)
- Separação clara frontend/backend
- API RESTful bem definida
- Gerenciamento de estado com Pinia
- Código modular e testável
- Interface moderna e responsiva
- Melhor performance

## 🎨 Tecnologias Utilizadas

### Frontend
- Vue.js 3 (Composition API)
- Pinia (State Management)
- Axios (HTTP Client)
- Vite (Build Tool)
- Bootstrap 5
- Font Awesome

### Backend
- Node.js 18+
- Express.js
- Node Fetch
- dotenv
- CORS

## 📱 Screenshots

```
┌─────────────────────────────────────┐
│   Sistema de Tradução               │
│   Traduza com múltiplas IA          │
├─────────────────────────────────────┤
│ Progresso: 1 / 10         [10%]     │
│ ████░░░░░░░░░░░░░░░░░░░░░░          │
├─────────────────────────────────────┤
│ Chave: app.title                    │
│ ┌─────────────────────────────────┐ │
│ │ Welcome to My App               │ │
│ └─────────────────────────────────┘ │
│                                     │
│ [◄ Anterior] [Próximo ►]           │
│ [🌐 Google] [🤖 IA Local] [☁️ Remota]│
│ [💾 Salvar & Continuar] [🔄 Reset] │
└─────────────────────────────────────┘
```

## 🐛 Troubleshooting

### Backend não inicia
```bash
# Verifique se a porta 3000 está livre
lsof -i :3000

# Reinstale dependências
rm -rf node_modules package-lock.json
npm install
```

### Frontend não conecta ao backend
- Verifique se o backend está rodando
- Confirme a URL no `.env` do frontend
- Verifique console do navegador para erros CORS

### Ollama não funciona
```bash
# Verifique se está rodando
ollama list

# Teste manualmente
curl http://localhost:11434/api/tags
```

### Erro ao salvar arquivo
- Verifique permissões da pasta `backend/data/output/`
- Confirme que existe o arquivo de entrada

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Roadmap

- [ ] Adicionar testes unitários e E2E
- [ ] Implementar autenticação de usuários
- [ ] Suporte a múltiplos projetos
- [ ] Export para diferentes formatos (JSON, XML, etc)
- [ ] Histórico persistente de traduções
- [ ] Modo offline com Service Workers
- [ ] Suporte a mais idiomas de destino
- [ ] Integração com mais APIs de tradução
- [ ] Dashboard de análise de traduções
- [ ] Modo colaborativo multi-usuário

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes

## 👨‍💻 Autor

Desenvolvido com ❤️ para a comunidade

---

**⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!**
