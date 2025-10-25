# 🚀 How to Start Your Portfolio Website Locally

## Quick Start

1. **Open Command Prompt or Terminal**

2. **Navigate to your portfolio folder:**
   ```bash
   cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
   ```

3. **Start the server:**
   ```bash
   python -m http.server 8080
   ```

4. **Open your browser and go to:**
   ```
   http://localhost:8080
   ```

## ✅ You should see:
- Professional portfolio homepage
- Skills cards (Python, Tableau, etc.)
- Navigation menu (About, Experience, Projects, Education)
- Chatbot button (bottom right corner)

## 🧪 Test the Chatbot:
1. Click the chatbot button
2. Press F12 to open Developer Console
3. Look for: `✅ Resume data loaded successfully from JSON`
4. Ask: "What are her AI skills?"

## 🛑 To Stop the Server:
Press `Ctrl+C` in the terminal

## 🔧 Troubleshooting:

### Port already in use?
Try a different port:
```bash
python -m http.server 8081
```
Then use: http://localhost:8081

### Page not loading?
1. Make sure you're in the correct folder
2. Check if server shows "Serving HTTP on..." message
3. Try: http://127.0.0.1:8080

### Chatbot not working?
1. Open browser console (F12)
2. Look for errors
3. Verify resume.json loads (check Network tab)

## 📱 Access from Phone/Tablet:
If on same WiFi network, use:
```
http://YOUR-IP:8080
```
Replace YOUR-IP with your computer's IP address (use `ipconfig` command)
