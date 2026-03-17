<template>
  <div class="translator-view">
    <!-- Loading Overlay -->
    <div v-if="store.loading" class="loading-overlay">
      <div class="loading-spinner">
        <div class="spinner-border text-primary" role="status"></div>
        <p class="mt-3">Processing...</p>
      </div>
    </div>



    <!-- Error Alert -->
    <div v-if="store.error" class="alert alert-danger alert-dismissible fade show" role="alert">
      <i class="fas fa-exclamation-circle me-2"></i>
      {{ store.error }}
      <button type="button" class="btn-close" @click="store.error = null"></button>
    </div>

    <!-- Success Alert -->
    <div v-if="successMessage" class="alert alert-success alert-dismissible fade show" role="alert">
      <i class="fas fa-check-circle me-2"></i>
      {{ successMessage }}
      <button type="button" class="btn-close" @click="successMessage = ''"></button>
    </div>

    <div class="translator-card">
      <!-- Header -->
      <div class="header">
        <h1>TOA - Translator Tool</h1>
        <!-- <p class="text-muted">Tales of Androgyny Translator tool</p> -->
      </div>

      <div class="selector-file form-label label">
        <label for="">Select File</label>
        <select name="select-file" id="select-file" class="form-control" v-on:change="alert('asdasd')">
          <option value="">Select an File</option>
          <option v-for="file in storedFiles" @key="file" value="">{{ file }}</option>
        </select>
      </div>

      <hr>

      <!-- Progress Info -->
      <div class="progress-info">
        <div class="progress-text">
          <i class="fas fa-list-ol me-2"></i>
          Progress: <strong>{{ store.currentProgress }}</strong>
        </div>
        <div class="progress-text">
          <span class="badge bg-primary">{{ Math.round(store.progressPercentage) }}%</span>
        </div>
      </div>

      <!-- Progress Bar -->
      <div class="progress mb-4" style="height: 8px;">
        <div 
          class="progress-bar" 
          role="progressbar" 
          :style="{ width: store.progressPercentage + '%' }"
          :aria-valuenow="store.progressPercentage"
          aria-valuemin="0" 
          aria-valuemax="100"
        ></div>
      </div>

      <!-- Form -->
      <div v-if="store.currentText" class="translation-form">
        <div class="row">
          <div class="col-12 mb-3">
            <label class="form-label">
              <i class="fas fa-key me-2"></i>Key
            </label>
            <input 
              type="text" 
              class="form-control" 
              :value="store.currentText.key" 
              readonly
            />
          </div>

          <div class="col-12 mb-3">
            
            <!-- <p>Reference</p> -->
            <!-- <p>{{ referenceTranslationText }}</p> -->

            <label class="form-label">
              <i class="fas fa-comment-dots me-2"></i>{{ referenceTranslationText }}
            </label>
            <textarea 
              v-model="translationText" 
              class="form-control"
              rows="6"
              placeholder="Type or paste text here..."
            ></textarea>
            <small class="text-muted">
              {{ translationText.length }} characters
            </small>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="btn-group-custom">
          <!-- Navigation -->
          <button 
            class="btn btn-primary" 
            @click="store.previousText()"
            :disabled="!store.hasPrevious || store.loading"
          >
            <i class="fas fa-backward-step me-2"></i>Previous
          </button>

          <button 
            class="btn btn-primary" 
            @click="store.nextText()"
            :disabled="!store.hasNext || store.loading"
          >
            <i class="fas fa-forward-step me-2"></i>Next
          </button>

          <!-- Divider -->
          <div class="vr d-none d-md-block"></div>

          <!-- Translation Buttons -->
          <button 
            class="btn btn-info" 
            @click="translateWithGoogle"
            :disabled="!translationText || store.loading"
            title="Translate with Google Translate"
          >
            <i class="fas fa-language me-2"></i>Google
          </button>

          <button 
            class="btn btn-info" 
            @click="translateWithGroq"
            :disabled="!translationText || store.loading"
            title="Translate with AI Remote (Groq)"
          >
            <i class="fas fa-cloud me-2"></i>AI Remote
          </button>

          <!-- Divider -->
          <div class="vr d-none d-md-block"></div>

          <!-- Save & Continue -->
          <button 
            class="btn btn-success" 
            @click="saveAndContinue"
            :disabled="!translationText || store.loading"
          >
            <i class="fas fa-save me-2"></i>Save & Continue
          </button>

          <!-- Reset -->
          <button 
            class="btn btn-secondary" 
            @click="store.reset()"
            :disabled="store.loading"
          >
            <i class="fas fa-rotate-left me-2"></i>Reset
          </button>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-5">
        <i class="fas fa-inbox fa-4x text-muted mb-3"></i>
        <h3>No texts found</h3>
        <p class="text-muted">Add a strings.properties file in the backend</p>
      </div>
    </div>

    <!-- Stats Card - Commented out as requested -->
    <!-- 
    <div class="translator-card mt-3">
      <h5><i class="fas fa-chart-line me-2"></i>Statistics</h5>
      <div class="row text-center mt-3">
        <div class="col-md-3">
          <div class="stat-item">
            <h3 class="text-primary">{{ store.totalTexts }}</h3>
            <p class="text-muted">Total Texts</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-item">
            <h3 class="text-success">{{ store.statistics.totalTranslations }}</h3>
            <p class="text-muted">Total Translations</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-item">
            <h3 class="text-info">{{ store.currentIndex + 1 }}</h3>
            <p class="text-muted">Current Text</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-item">
            <h3 class="text-warning">{{ store.history.length }}</h3>
            <p class="text-muted">History</p>
          </div>
        </div>
      </div>
      
      <div class="row text-center mt-3">
        <div class="col-md-6">
          <div class="engine-stat">
            <i class="fas fa-language fa-2x text-primary mb-2"></i>
            <h4>{{ store.statistics.translationsByEngine.google }}</h4>
            <p class="text-muted">Google</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="engine-stat">
            <i class="fas fa-cloud fa-2x text-info mb-2"></i>
            <h4>{{ store.statistics.translationsByEngine.groq }}</h4>
            <p class="text-muted">AI Remote</p>
          </div>
        </div>
      </div>
    </div>
    -->
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useTranslatorStore } from '../stores/translator';

const store = useTranslatorStore();
const translationText = ref('');
const referenceTranslationText = ref('');
const successMessage = ref('');
const storedFiles = ref('')


// Load texts on mount
onMounted(async () => {
  await store.loadAllTexts();
  if (store.currentText) {
    translationText.value = store.currentText.value || '';
    referenceTranslationText.value = store.currentText.value || '';
  }

  await store.listAllInputFiles();

  if(store.files){
    storedFiles.value = store.files || [];
  }

});

// Watch for current text changes
watch(() => store.currentText, (newText) => {
  if (newText) {
    translationText.value = newText.value || '';
    referenceTranslationText.value = newText.value || '';
    
  }
});

// Translation methods
const translateWithGoogle = async () => {
  try {
    const translation = await store.translateWithGoogle(translationText.value);
    translationText.value = translation;
    showSuccess('Translation with Google completed!');
  } catch (error) {
    console.error('Translation error:', error);
  }
};

const translateWithGroq = async () => {
  try {
    const translation = await store.translateWithGroq(translationText.value);
    translationText.value = translation;
    showSuccess('Translation with AI Remote completed!');
  } catch (error) {
    console.error('Translation error:', error);
  }
};

const saveAndContinue = async () => {
  if (!store.currentText || !translationText.value) return;
  
  const saved = await store.saveAndContinue(
    store.currentText.key, 
    translationText.value
  );
  
  if (saved) {
    showSuccess('Translation saved successfully!');
  }
};

const showSuccess = (message) => {
  successMessage.value = message;
  setTimeout(() => {
    successMessage.value = '';
  }, 3000);
};

</script>

<style scoped>
.translator-view {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stat-item {
  padding: 20px;
  border-radius: 8px;
  background: #f8f9fa;
  transition: transform 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-5px);
}

.engine-stat {
  padding: 15px;
  border-radius: 8px;
  background: #f8f9fa;
  transition: all 0.3s ease;
}

.engine-stat:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.vr {
  width: 2px;
  min-height: 38px;
  background-color: #dee2e6;
  opacity: 1;
  margin: 0 10px;
}
</style>
