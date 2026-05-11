// HN-NET Railway Server
// Hanya serve file HTML statis ke browser
// Proxy ke MikroTik tetap di server lokal via Cloudflare Tunnel

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Root → dashboard
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check untuk Railway
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'HN-NET Dashboard', time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`HN-NET Dashboard running on port ${PORT}`);
});
