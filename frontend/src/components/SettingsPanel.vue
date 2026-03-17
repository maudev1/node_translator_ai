<template>
  <div class="settings-panel">
    <button 
      class="btn btn-secondary btn-sm" 
      @click="isOpen = !isOpen"
      title="Settings"
    >
      <i class="fas fa-cog"></i>
    </button>

    <!-- Settings Modal -->
    <div v-if="isOpen" class="settings-modal">
      <div class="settings-content">
        <div class="settings-header">
          <h5><i class="fas fa-cog me-2"></i>Settings</h5>
          <button class="btn-close" @click="isOpen = false"></button>
        </div>

        <div class="settings-body">
          <!-- Groq API Token -->
          <div class="setting-item">
            <label class="form-label">
              <strong>Groq API Token</strong>
            </label>
            <input 
              type="password" 
              class="form-control" 
              v-model="localSettings.groqApiToken"
              @blur="saveSettings"
              placeholder="Enter your Groq API token"
            >
            <small class="text-muted">
              Get your free token at <a href="https://console.groq.com" target="_blank">console.groq.com</a>
            </small>
          </div>

          <hr>

          <!-- Directories -->
          <div class="setting-item">
            <label class="form-label">
              Set Game Directory
            </label>
            <input class="form-control" v-model="localSettings.gameDirectory"
              @blur="saveSettings"
              placeholder="Enter Game Directory">
            

          </div>

          <!-- Edit Existing File -->
          <div class="setting-item">
            <label class="form-label">
              Edit Existing File
            </label>
            <input class="form-control" type="file"
              @change="loadFile"
              placeholder="Enter Game Directory">
            

          </div>

          <hr>

          <!-- Auto Save -->
          <div class="setting-item">
            <div class="form-check form-switch">
              <input 
                class="form-check-input" 
                type="checkbox" 
                id="autoSave"
                v-model="localSettings.autoSave"
                @change="saveSettings"
              >
              <label class="form-check-label" for="autoSave">
                <strong>Auto-save Translations</strong>
                <br>
                <small class="text-muted">Automatically saves translation when moving to next text</small>
              </label>
            </div>
          </div>

          <!-- Default Translation Engine -->
          <!-- <div class="setting-item">
            <label class="form-label">
              <strong>Default Translation Engine</strong>
            </label>
            <select 
              class="form-select" 
              v-model="localSettings.defaultTranslationEngine"
              @change="saveSettings"
            >
              <option value="google">Google Translate</option>
              <option value="groq">AI Remote (Groq)</option>
            </select>
          </div> -->

          <!-- Target Language -->
          <div class="setting-item">
            <label class="form-label">
              <strong>Target Language</strong>
            </label>
            <input type="hidden"  >
            <select class="form-select" v-model="localSettings.targetLanguage" @change="saveSettings($event)"  >
              <option v-for="lang in languages" :key="lang.code" :value="lang.code">
                {{ lang.name }}
              </option>
            </select>
          </div>

          <!-- Actions -->
          <div class="setting-item">
            <hr>
            <button 
              class="btn btn-danger w-100" 
              @click="clearHistory"
            >
              <i class="fas fa-trash me-2"></i>Clear History
            </button>
          </div>

          <div class="setting-item">
            <button 
              class="btn btn-warning w-100" 
              @click="exportData"
            >
              <i class="fas fa-download me-2"></i>Export Data
            </button>
          </div>
        </div>

        <div class="settings-footer">
          <small class="text-muted">
            <i class="fas fa-info-circle me-1"></i>
            Settings are saved automatically
          </small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useTranslatorStore } from '../stores/translator';
import { stateApi } from '../services/api';
import languages from '../data/languages';

const store = useTranslatorStore();
const isOpen = ref(false);
const localSettings = ref({
  autoSave: false,
  defaultTranslationEngine: 'google',
  targetLanguage: 'pt-BR',
  langName:'',
  groqApiToken: '',
  gameDirectory:''
});


onMounted(() => {
  localSettings.value = { ...store.settings };
});

watch(() => store.settings, (newSettings) => {
  localSettings.value = { ...newSettings };
}, { deep: true });


const saveSettings = async (event) => {

  let text = event.target[event.target.options.selectedIndex].text;
  let textSplit = text.split(' ');

  localSettings.value = { ...localSettings.value, ...{language: textSplit[0]}}

  await store.updateSettings(localSettings.value);
};

const clearHistory = async () => {
  if (confirm('Are you sure you want to clear the history?')) {
    try {
      await stateApi.clearHistory();
      store.history = [];
      alert('History cleared successfully!');
    } catch (error) {
      alert('Error clearing history');
    }
  }
};

const exportData = async () => {
  try {
    const response = await stateApi.exportState();
    const blob = new Blob([JSON.stringify(response, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toa-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    alert('Error exporting data');
  }
};

const loadFile = async ($ref) => {

  let file = $ref.target.files[0];
  
  if(!file){
    return;
  }

  let form = new FormData();
  form.append('file', file);

  let options = {
    method:'POST',
    body:form
  }

  try{
    let response = await fetch('http://localhost:3000/api/config/uploadfile', options);

    if(!response.ok){
      throw new Error(`HTTP error! status: ${response.status}`);    
    }

    let results = await response.json();

    if(results.success){
      alert('Upload successfull')
    }


  }catch(err){
    console.log(err)
  }


}
</script>

<style scoped>
.settings-panel {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
}

.settings-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1001;
  animation: fadeIn 0.3s ease;
}

.settings-content {
  background: white;
  border-radius: 16px;
  width: 90%;
  max-width: 500px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  animation: slideUp 0.3s ease;
}

.settings-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e9ecef;
}

.settings-header h5 {
  margin: 0;
  color: #667eea;
}

.settings-body {
  padding: 20px;
}

.setting-item {
  margin-bottom: 20px;
}

.setting-item:last-child {
  margin-bottom: 0;
}

.form-check-label strong {
  display: block;
  margin-bottom: 4px;
}

.settings-footer {
  padding: 15px 20px;
  border-top: 1px solid #e9ecef;
  text-align: center;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .settings-content {
    width: 95%;
    margin: 20px;
  }
}
</style>
