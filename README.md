# HN-NET Dashboard — Railway Version

Dashboard MikroTik yang di-host di Railway untuk URL permanen.

## Arsitektur

```
Browser → Railway (URL permanen) → serve index.html
              ↓ saat Connect
         Input Proxy URL (URL tunnel dari server lokal)
              ↓
         Cloudflare Tunnel
              ↓
         Server Lokal 192.168.1.12 (proxy-server.js)
              ↓
         MikroTik Router
```

## Deploy ke Railway

1. Push repo ini ke GitHub
2. Buka railway.app → New Project → Deploy from GitHub
3. Pilih repo ini → Railway otomatis detect Node.js dan deploy
4. Dapat URL permanen seperti `https://hn-net-dashboard.up.railway.app`

## Cara Pakai

1. Buka URL Railway di browser/HP
2. Isi **Router IP**: `http://192.168.1.2`
3. Isi **Username** dan **Password** MikroTik
4. Isi **Proxy URL**: URL tunnel dari server lokal (cek dengan `cat ~/tunnel-url.txt`)
5. Klik **Test** untuk verifikasi proxy aktif
6. Klik **Connect**

## Server Lokal (proxy-server.js)

Tetap harus jalan di server `192.168.1.12`:

```bash
cd "/home/hn-net/Documents/File Server"
pm2 start proxy-server.js --name hn-net-proxy
pm2 start /root/start-tunnel.sh --name cloudflare-tunnel
pm2 save

# Lihat URL tunnel aktif
cat ~/tunnel-url.txt
```
