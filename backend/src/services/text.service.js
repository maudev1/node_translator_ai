import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import configService from './config.service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class TextService {
  constructor() {
    this.inputFile = path.join(__dirname, '../../data/input/strings.properties'+(configService.selectedFile() || "strings.properties"));
    // this.outputFile = process.env.OUTPUT_FILE || path.join(__dirname, '../../data/output/strings.properties');
    let targetLanguageCode = configService.getTargetLanguage();
    let translationDir     = `translations/${targetLanguageCode}`;

    
    this.manifestFile    = `${configService.getGameDirectory()}/${translationDir}/manifest.json`;
    this.outputFile      = `${configService.getGameDirectory()}/${translationDir}/assets/translation/strings.properties` || path.join(__dirname, '../../data/output/strings.properties');

    this.ensureDirectories();
  }

  ensureDirectories() {
    const inputDir  = path.dirname(this.inputFile);
    const outputDir = path.dirname(this.outputFile);
    const manifest  = path.dirname(this.manifestFile);

    
    if (!fs.existsSync(inputDir)) {
      fs.mkdirSync(inputDir, { recursive: true });
    }
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
      
    }

    if (!fs.existsSync(manifest)) {
      fs.mkdirSync(manifest, { recursive: true });
      
    }
  
    this.setManifest()
      
  }

  getAllTexts() {
    try {
      const fileContent = fs.readFileSync(this.inputFile, 'utf-8');
      const lines = fileContent.split(/\r\n|\n|\r/).filter(line => line.trim() !== '');
      
      return lines.map((line, index) => {
        const [key, ...valueParts] = line.split('=');
        return {
          index,
          key: key?.trim() || '',
          value: valueParts.join('=').trim() || ''
        };
      });
    } catch (error) {
      if (error.code === 'ENOENT') {
        // Create sample file if doesn't exist
        // this.createSampleFile();
        return this.getAllTexts();
      }
      throw error;
    }
  }

  createSampleFile() {
    const sampleContent = `app.title=Welcome to Translation App
app.description=This is a sample text
app.button.save=Save
app.button.cancel=Cancel
app.message.success=Operation completed successfully
app.message.error=An error occurred
app.label.username=Username
app.label.password=Password
app.label.email=Email Address
app.menu.home=Home`;

    fs.writeFileSync(this.inputFile, sampleContent, 'utf-8');
  }

  getTextByIndex(index) {
    const texts = this.getAllTexts();
    return texts[index] || null;
  }

  saveTranslation(key, translatedText) {
     
    
    try {
      
      const row = `${key}=${translatedText}\n`;

      fs.appendFileSync(this.outputFile, row, 'utf-8');
      return { success: true, message: 'Translation saved successfully' };
    } catch (error) {
      throw new Error(`Failed to save translation: ${error.message}`);
    }
  }

  setManifest(){

    try{

      const {languageName, localeId} = configService.getTargetLanguage();

      const manifest = {
        "languageName": languageName,
        "localeId": localeId
      }

      fs.appendFileSync(this.manifestFile, JSON.stringify(manifest), 'utf-8');

    }catch(error){

      console.log(error)

    }
  }

  getTotalCount() {
    return this.getAllTexts().length;
  }
}

export default new TextService();
