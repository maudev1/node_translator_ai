# Translation Backend API

Backend Node.js + Express para sistema de tradução com múltiplas engines de IA.

## 🚀 Tecnologias

- Node.js 18+
- Express.js
- Google Translate (API não oficial)
- Groq AI (Llama 3.1)
- Ollama (Mistral 7B local)

## 📦 Instalação

```bash
npm install
```

## ⚙️ Configuração

1. Copie o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```

2. Configure suas variáveis de ambiente:
```env
PORT=3000
GROQ_API_KEY=sua_chave_aqui
OLLAMA_URL=http://localhost:11434
```

## 🎯 Como Usar

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## 📝 API Endpoints

### Textos

- `GET /api/texts` - Lista todos os textos
- `GET /api/texts/:index` - Busca texto por índice
- `POST /api/texts/save` - Salva tradução
- `GET /api/texts/meta/count` - Retorna total de textos

### Traduções

- `POST /api/translations/google` - Traduz com Google Translate
- `POST /api/translations/groq` - Traduz com Groq AI (remoto)
- `POST /api/translations/ollama` - Traduz com Ollama (local)
- `POST /api/translations/detect-language` - Detecta idioma do texto

## 📋 Exemplos de Requisição

### Traduzir com Google
```bash
curl -X POST http://localhost:3000/api/translations/google \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello World", "targetLang": "pt"}'
```

### Traduzir com Groq AI
```bash
curl -X POST http://localhost:3000/api/translations/groq \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello World", "targetLang": "português do Brasil"}'
```

### Salvar Tradução
```bash
curl -X POST http://localhost:3000/api/texts/save \
  -H "Content-Type: application/json" \
  -d '{"key": "app.title", "translatedText": "Meu Aplicativo"}'
```

## 📂 Estrutura de Arquivos

O sistema espera encontrar um arquivo `strings.properties` em:
- Input: `./data/input/strings.properties`
- Output: `./data/output/strings.properties`

Formato do arquivo:
```
app.title=My Application
app.description=This is a description
app.button.save=Save
```

## 🔧 Requisitos para Ollama Local

Para usar a tradução local com Mistral, você precisa ter o Ollama rodando:

1. Instale o Ollama: https://ollama.ai
2. Baixe o modelo Mistral:
```bash
ollama pull mistral:7b
```
3. O Ollama rodará automaticamente em `http://localhost:11434`

## 🐛 Troubleshooting

### Erro "ENOENT: no such file or directory"
O sistema criará automaticamente um arquivo de exemplo se não existir.

### Erro de conexão com Ollama
Verifique se o Ollama está rodando: `ollama list`

### Erro de API Key do Groq
Obtenha uma chave grátis em: https://console.groq.com
