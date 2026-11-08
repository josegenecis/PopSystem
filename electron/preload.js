
const { contextBridge, ipcRenderer } = require('electron');
if (window.location.protocol !== 'file:' && window.location.origin !== 'https://popsystem.com.br' && window.location.origin !== 'http://localhost:8080') { throw new Error('Origem não autorizada para a integração nativa do PopSystem.'); }


contextBridge.exposeInMainWorld('electronAPI', {
  // Device scanning and management
  scanSerialPorts: () => ipcRenderer.invoke('scan-serial-ports'),
  listSerialPorts: () => ipcRenderer.invoke('list-serial-ports'),
  getConnectedDevices: () => ipcRenderer.invoke('get-connected-devices'),
  getSupportedProtocols: (deviceType) => ipcRenderer.invoke('get-supported-protocols', deviceType),
  updateDeviceOptions: (deviceType, deviceId, options) => ipcRenderer.invoke('update-device-options', deviceType, deviceId, options),
  
  // Printer operations
  getAvailablePrinters: () => ipcRenderer.invoke('get-available-printers'),
  connectPrinter: (deviceId, protocol, options) => ipcRenderer.invoke('connect-printer', deviceId, protocol, options),
  disconnectPrinter: (deviceId) => ipcRenderer.invoke('disconnect-printer', deviceId),
  printReceipt: (deviceId, orderData, template) => ipcRenderer.invoke('print-receipt', deviceId, orderData, template),
  openCashDrawer: (deviceId) => ipcRenderer.invoke('open-cash-drawer', deviceId),
  printProductLabel: (deviceId, productData) => ipcRenderer.invoke('print-product-label', deviceId, productData),
  printSystem: (deviceName, html, silent) => ipcRenderer.invoke('print-system', { deviceName, html, silent }),
  printSystemRaster: (deviceName, html) => ipcRenderer.invoke('print-system-raster', { deviceName, html }),
  previewPdf: (html, fileName) => ipcRenderer.invoke('preview-pdf', { html, fileName }),
  previewPdfBuffer: (pdfBytes, fileName) => ipcRenderer.invoke('preview-pdf-buffer', { pdfBytes, fileName }),
  printRawSystem: (deviceName, text) => ipcRenderer.invoke('print-raw-system', { deviceName, text }),

  // Local database migration (read-only)
  selectFirebirdDatabase: () => ipcRenderer.invoke('select-firebird-database'),
  analyzeFirebirdDatabase: (options) => ipcRenderer.invoke('analyze-firebird-database', options),
  
  // Scale operations
  connectScale: (deviceId, protocol, options) => ipcRenderer.invoke('connect-scale', deviceId, protocol, options),
  disconnectScale: (deviceId) => ipcRenderer.invoke('disconnect-scale', deviceId),
  readWeight: (deviceId, timeout) => ipcRenderer.invoke('read-weight', deviceId, timeout),
  tareScale: (deviceId) => ipcRenderer.invoke('tare-scale', deviceId),
  zeroScale: (deviceId) => ipcRenderer.invoke('zero-scale', deviceId),
  calibrateScale: (deviceId, knownWeight, currentReading) => ipcRenderer.invoke('calibrate-scale', deviceId, knownWeight, currentReading),
  startAutoReading: (deviceId) => ipcRenderer.invoke('start-auto-reading', deviceId),
  stopAutoReading: (deviceId) => ipcRenderer.invoke('stop-auto-reading', deviceId),
  
  // System notifications
  showNotification: (title, body) => ipcRenderer.invoke('show-notification', title, body),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  getPendingOAuthCallback: () => ipcRenderer.invoke('get-pending-oauth-callback'),
  onOAuthCallback: (callback) => {
    const listener = (_event, url) => callback(url);
    ipcRenderer.on('oauth-callback', listener);
    return () => ipcRenderer.removeListener('oauth-callback', listener);
  },
  setCashSessionStatus: (payload) => ipcRenderer.send('cash-session-status', payload),
  onNavigateToCashClose: (callback) => {
    const listener = () => callback();
    ipcRenderer.on('navigate-to-cash-close', listener);
    return () => ipcRenderer.removeListener('navigate-to-cash-close', listener);
  },
  
  // Platform detection
  isElectron: true,
  platform: process.platform
});
