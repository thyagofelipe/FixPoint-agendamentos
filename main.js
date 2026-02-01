const { app, BrowserWindow } = require('electron')
const path = require('path')

function criarJanela() {
  const janela = new BrowserWindow({
    width: 1000,
    height: 750,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    },
    icon: path.join(__dirname, 'icon.png') // opcional
  })

  janela.loadFile('index.html')
  // janela.webContents.openDevTools() // descomente para debug
}

app.whenReady().then(criarJanela)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) criarJanela()
})