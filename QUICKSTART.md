# 🚀 Guia de Instalação Rápida

## Instalação Express (5 minutos)

### 1. Backend

```bash
# Entre na pasta do backend
cd backend

# Instale as dependências
npm install

# Configure o ambiente
cp .env.example .env
nano .env  # Adicione sua GROQ_API_KEY

# Inicie o servidor
npm run dev
```

✅ Backend rodando em `http://localhost:3000`

### 2. Frontend

```bash
# Em outro terminal, entre na pasta do frontend
cd frontend

# Instale as dependências
npm install

# Inicie o frontend
npm run dev
```

✅ Frontend rodando em `http://localhost:5173`

### 3. Acesse a aplicação

Abra seu navegador em: **http://localhost:5173**

---

## Configuração Opcional: IA Local (Ollama)

Se quiser usar tradução local com Mistral:

```bash
# 1. Instale o Ollama
# macOS/Linux:
curl -fsSL https://ollama.ai/install.sh | sh

# Windows: baixe de https://ollama.ai

# 2. Baixe o modelo Mistral
ollama pull mistral:7b

# 3. Verifique se está rodando
ollama list
```

---

## Obter API Key do Groq (Grátis)

1. Acesse: https://console.groq.com
2. Crie uma conta (grátis)
3. Vá em "API Keys"
4. Clique em "Create API Key"
5. Copie a chave e cole no `backend/.env`:
   ```
   GROQ_API_KEY=gsk_sua_chave_aqui
   ```

---

## Arquivo de Entrada

Crie ou coloque seu arquivo em: `backend/data/input/strings.properties`

Exemplo:
```properties
app.title=Welcome
app.description=This is my app
app.button.save=Save
```

O sistema criará automaticamente um arquivo de exemplo se não existir.

---

## Verificação Rápida

Teste se tudo está funcionando:

```bash
# Teste o backend
curl http://localhost:3000/api/health

# Deve retornar:
# {"status":"ok","message":"Translation API is running"}
```

---

## Comandos Úteis

```bash
# Parar os servidores
Ctrl + C (em cada terminal)

# Limpar instalação
cd backend && rm -rf node_modules
cd frontend && rm -rf node_modules

# Reinstalar tudo
cd backend && npm install
cd frontend && npm install
```

---

## Problemas Comuns

### Porta 3000 já está em uso
```bash
# Encontre o processo
lsof -i :3000
# Mate o processo
kill -9 [PID]
```

### Erro de módulo não encontrado
```bash
# Reinstale as dependências
rm -rf node_modules package-lock.json
npm install
```

### CORS error no navegador
- Certifique-se de que o backend está rodando
- Verifique se as portas estão corretas (3000 e 5173)

---

## 🎉 Pronto!

Agora você pode:
1. ✅ Navegar entre textos
2. ✅ Traduzir com Google, IA Local ou IA Remota
3. ✅ Salvar traduções
4. ✅ Ver estatísticas em tempo real

**Divirta-se traduzindo! 🌐**
