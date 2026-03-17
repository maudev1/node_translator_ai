# 🔄 Changelog - UI Updates & Improvements

## Version 2.0 - International Edition

### 🌍 Complete UI Translation to English
- ✅ All interface elements translated to English
- ✅ Error messages in English
- ✅ Success notifications in English
- ✅ Settings panel in English
- ✅ Application title: **TOA - Translator Tool**

### 🌐 IETF Language Support
- ✅ Added complete IETF language tag list (100+ languages)
- ✅ Language selector with proper IETF format (e.g., pt-BR, en-US, es-MX)
- ✅ Language mapping for better AI translation understanding
- ✅ Default language changed from text to IETF code (pt-BR)

### 🔧 Settings Improvements
- ✅ Added **Groq API Token** field in settings
- ✅ Token saved persistently in state
- ✅ Token used for AI translations instead of environment variable
- ✅ Secure password field for token input
- ✅ Link to get free Groq token

### 🗑️ Removals
- ✅ **AI Local (Ollama) button removed** from main interface
- ✅ Ollama translation function removed from store
- ✅ Ollama API endpoint removed from frontend
- ✅ Ollama statistics removed
- ✅ **Statistics card commented out** (not deleted, just hidden)

### 📝 Changed Files

#### Frontend
```
✏️ src/data/languages.js         → NEW: Complete IETF language list
✏️ src/components/SettingsPanel.vue → Updated with Groq token field + IETF selector
✏️ src/views/TranslatorView.vue  → Translated to English, removed AI Local button
✏️ src/stores/translator.js      → Updated for IETF + Groq token + English errors
✏️ src/services/api.js           → Updated to pass Groq token
✏️ index.html                    → Changed title to "TOA - Translator Tool"
```

#### Backend
```
✏️ src/services/translation.service.js → Accepts Groq token + IETF language mapping
✏️ src/controllers/translation.controller.js → Accepts apiToken parameter
✏️ src/services/state.service.js → Updated default settings with groqApiToken
```

#### Documentation
```
✏️ README.md → Updated title and removed Ollama references
```

### 🎯 New Features

#### 1. Groq Token Management
Users can now configure their own Groq API token directly in the application:
- Open Settings (⚙️ button)
- Enter your Groq API token
- Token is saved persistently
- Used for all AI Remote translations

#### 2. IETF Language Selection
Complete language support with proper IETF formatting:
```javascript
// Examples of supported languages:
'pt-BR' → Portuguese (Brazil)
'en-US' → English (United States)
'es-MX' → Spanish (Mexico)
'zh-CN' → Chinese (Simplified, China)
'ja-JP' → Japanese (Japan)
// ... and 100+ more
```

#### 3. Intelligent Language Mapping
The backend automatically converts IETF codes to natural language for better AI understanding:
```
pt-BR → "Brazilian Portuguese"
en-GB → "British English"
es-MX → "Mexican Spanish"
```

### 📊 Statistics (Commented Out)
The statistics card has been commented out but not deleted. To re-enable:
1. Open `src/views/TranslatorView.vue`
2. Find the commented section starting with `<!-- Stats Card -->`
3. Remove the `<!--` and `-->` tags

### 🔐 Security Note
The Groq API token is stored in:
- Frontend: LocalStorage (encrypted by browser)
- Backend: state.json file (server-side)

**Important:** Never commit your API token to version control!

### 🚀 Migration Guide

#### For Existing Users:
1. Update your code to the new version
2. Open the application
3. Click Settings (⚙️)
4. Enter your Groq API token
5. Select your preferred target language (IETF format)
6. Save settings

#### For New Users:
1. Get a free Groq API token at https://console.groq.com
2. Install and run the application
3. Configure your token in Settings
4. Start translating!

### 🐛 Bug Fixes
- Fixed language selection to use proper IETF format
- Fixed Groq API calls to accept custom tokens
- Fixed error messages displaying in wrong language

### ⚠️ Breaking Changes
- `targetLanguage` format changed from text to IETF code
  - Old: `"português do Brasil"`
  - New: `"pt-BR"`
- Ollama integration removed (can be re-added if needed)
- Statistics card hidden by default

### 📈 Performance Improvements
- Reduced bundle size by removing Ollama code
- Simplified translation flow
- Faster settings persistence

### 🔜 Future Plans
- [ ] User authentication
- [ ] Multiple projects support
- [ ] Translation memory
- [ ] Glossary management
- [ ] Batch translation
- [ ] Import/Export in multiple formats

---

**Version:** 2.0  
**Date:** 2024-02-16  
**Author:** Development Team  
**Status:** ✅ Production Ready
