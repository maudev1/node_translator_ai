const { app, BrowserWindow, Menu } = require('electron')

app.commandLine.appendSwitch('no-sandbox')
app.commandLine.appendSwitch('disable-gpu')

const path = require('path')
const { spawn } = require('child_process')

let backendProcess

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'assets/icon.png') // Caminho do ícone
  })


  win.webContents.openDevTools()
  Menu.setApplicationMenu(null)
  win.loadFile(path.join(__dirname, 'frontend/dist/index.html'))

  
  
}

app.whenReady().then(() => {

  // Inicia backend Node
  backendProcess = spawn('node', ['backend/src/server.js'], {
    stdio: 'inherit'
  })

  createWindow()
})

app.commandLine.appendSwitch('no-sandbox')

app.on('window-all-closed', () => {
  if (backendProcess) backendProcess.kill()
  if (process.platform !== 'darwin') app.quit()
})

