# 🚀 Deployment Checklist - Portfolio Website to GitHub & Azure

## Pre-Deployment Checklist

### ✅ Local Testing (MUST COMPLETE)
- [ ] **Local server running**: `python -m http.server 8080`
- [ ] **Local URL accessible**: http://localhost:8080
- [ ] **All pages load correctly**:
  - [ ] http://localhost:8080/index.html (About/Home)
  - [ ] http://localhost:8080/experience.html
  - [ ] http://localhost:8080/projects.html
  - [ ] http://localhost:8080/education.html
- [ ] **Resume.json loads**: Check browser console for "✅ Resume data loaded successfully from JSON"
- [ ] **Chatbot works**: Click chatbot button and test questions
- [ ] **Test analytical chatbot questions**:
  - [ ] "How many certifications does she have?"
  - [ ] "How long has she worked?"
  - [ ] "List all her skills"
- [ ] **Test informational questions**:
  - [ ] "What GenAI projects has she done?"
  - [ ] "What is her current role?"
- [ ] **All CSS styles loading**: Check Network tab in DevTools
- [ ] **No JavaScript errors**: Check browser console (F12)
- [ ] **Profile image displays**: profile.jpg loads correctly
- [ ] **Font Awesome icons display**: Skills cards show icons

### ✅ Code Quality Checks
- [ ] **No sensitive data**: No API keys, passwords, or secrets in code
- [ ] **Resume.json updated**: Contains latest accurate information from Word document
- [ ] **README.md updated**: Reflects latest chatbot enhancements
- [ ] **Comments cleaned**: Remove unnecessary debug comments
- [ ] **File structure verified**: All essential files present

### ✅ Git Repository Setup
- [ ] **Initialize git** (if not done):
  ```bash
  cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
  git init
  ```
- [ ] **Check .gitignore**: Verify it excludes unnecessary files
- [ ] **Stage all files**:
  ```bash
  git add .
  ```
- [ ] **Create initial commit**:
  ```bash
  git commit -m "Initial commit: Portfolio website with intelligent AI chatbot

Features:
- Responsive portfolio with 4 sections (About, Experience, Projects, Education)
- Hybrid RAG AI Chatbot with Analytical Intelligence
- Analytical capabilities: counting, duration calculation, comparison, aggregation
- JSON-based knowledge source (resume.json)
- Optional LLM integration (OpenAI/Claude)
- Azure Static Web Apps CI/CD pipeline
- Premium card-grid design with animations
- Collapsible sidebar with contact information"
  ```

## GitHub Setup

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. **Repository name**: `portfolio-website` (or your preferred name)
3. **Description**: "Professional portfolio website with intelligent AI chatbot featuring analytical capabilities"
4. **Visibility**: Choose Public or Private
5. **DO NOT initialize** with README, .gitignore, or license (we already have these)
6. Click **"Create repository"**

### Step 2: Connect Local Repository to GitHub
```bash
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"

# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Verify remote
git remote -v

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Verify GitHub Upload
- [ ] Visit your GitHub repository URL
- [ ] Verify all files are present
- [ ] Check that README.md displays correctly
- [ ] Confirm .github/workflows/azure-static-web-apps.yml exists

## Azure Static Web Apps Deployment

### Step 1: Create Azure Static Web App
1. Go to [Azure Portal](https://portal.azure.com)
2. Click **"Create a resource"** → Search for **"Static Web App"**
3. Click **"Create"**

### Step 2: Configure Static Web App
Fill in the following details:

**Basics:**
- **Subscription**: Your Azure subscription
- **Resource Group**: Create new or select existing
- **Name**: `aishwarya-portfolio` (or your preferred name)
- **Plan type**: Free (for personal projects)
- **Region**: Choose closest to your target audience (e.g., East US, West Europe)

**Deployment Details:**
- **Source**: GitHub
- **GitHub Account**: Click "Sign in with GitHub" and authorize Azure
- **Organization**: Your GitHub username
- **Repository**: Select `portfolio-website`
- **Branch**: `main`

**Build Details:**
- **Build Presets**: Custom
- **App location**: `/` (root directory)
- **Api location**: (leave empty)
- **Output location**: (leave empty)

### Step 3: Review and Create
- [ ] Click **"Review + create"**
- [ ] Review all settings
- [ ] Click **"Create"**
- [ ] Wait for deployment to complete (2-3 minutes)

### Step 4: Azure Automatic Setup
Azure will automatically:
- [ ] Create the Static Web App resource
- [ ] Generate a deployment token (API key)
- [ ] Add `AZURE_STATIC_WEB_APPS_API_TOKEN` secret to your GitHub repository
- [ ] Trigger the first deployment via GitHub Actions
- [ ] Create a public URL for your site

### Step 5: Get Your Live URL
1. Go to Azure Portal → Your Static Web App
2. Click **"Overview"**
3. Copy the **URL** (e.g., `https://aishwarya-portfolio-abc123.azurestaticapps.net`)
4. **Bookmark this URL** - this is your live portfolio website!

## Post-Deployment Verification

### ✅ GitHub Actions Check
1. Go to your GitHub repository
2. Click **"Actions"** tab
3. Verify the workflow is running or completed successfully
4. Check for green checkmark ✅ (Success) or red X ❌ (Failed)
5. If failed, click on the workflow run to see error details

### ✅ Live Website Testing
- [ ] **Visit your Azure URL**: Open the URL from Azure portal
- [ ] **All pages accessible**:
  - [ ] Home/About page loads
  - [ ] Experience page works
  - [ ] Projects page works
  - [ ] Education page works
- [ ] **Navigation works**: Click through all menu items
- [ ] **Chatbot functional**:
  - [ ] Chatbot button appears
  - [ ] Chatbot opens when clicked
  - [ ] Test analytical questions work
  - [ ] Resume data loads (check console)
- [ ] **Mobile responsive**: Test on phone or use DevTools device emulation
- [ ] **HTTPS enabled**: URL shows padlock icon (secure)
- [ ] **Performance check**: Run Lighthouse audit in Chrome DevTools

### ✅ Azure Configuration Verification
- [ ] Go to Azure Portal → Your Static Web App
- [ ] Click **"Configuration"** → Verify settings
- [ ] Check **"Custom domains"** if you want to add your own domain later
- [ ] Review **"Environments"** to see production deployment

## Continuous Deployment (CI/CD) Workflow

Your portfolio now has **automatic deployment**:

### On Every Push to Main Branch:
```bash
# Make changes to your code
git add .
git commit -m "Update: Description of changes"
git push

# GitHub Actions will automatically:
# 1. Detect the push
# 2. Run the workflow
# 3. Deploy to Azure
# 4. Update your live site (2-3 minutes)
```

### On Pull Requests:
- Azure creates a **staging environment** with unique URL
- Test changes before merging to main
- Staging environment automatically closes when PR is merged/closed

## Updating Your Portfolio

### To Update Resume Data:
1. Edit `C:\Users\Aishwarya Swamy\Downloads\Aishwarya Swamy Resume 2025.docx`
2. Run the Python script to regenerate JSON:
   ```bash
   cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
   python create_resume_json.py
   ```
3. Verify locally: http://localhost:8080
4. Test chatbot with updated data
5. Commit and push:
   ```bash
   git add resume.json
   git commit -m "Update: Resume data with latest information"
   git push
   ```

### To Update Code/Design:
1. Make changes to HTML/CSS/JS files
2. Test locally: `python -m http.server 8080`
3. Verify all features work
4. Commit and push:
   ```bash
   git add .
   git commit -m "Update: Description of your changes"
   git push
   ```

## Troubleshooting

### GitHub Actions Deployment Failed
1. Go to GitHub → Actions → Click failed workflow
2. Read error messages
3. Common issues:
   - `AZURE_STATIC_WEB_APPS_API_TOKEN` secret missing or incorrect
   - Syntax errors in HTML/CSS/JS files
   - Large files exceeding limits

### Azure Website Not Loading
1. Check Azure Portal → Static Web App → "Overview" → Status should be "Ready"
2. Wait 5 minutes after deployment completes
3. Clear browser cache and try again
4. Check browser console (F12) for JavaScript errors

### Chatbot Not Working
1. Open browser console (F12)
2. Look for error: "Failed to load resume.json"
3. Verify `resume.json` is in root directory
4. Check Azure Static Web App configuration allows `.json` files
5. Verify `staticwebapp.config.json` has correct MIME type for JSON

### Resume Data Not Updating
1. Verify `resume.json` was updated locally
2. Check git status: `git status` (should show modified resume.json)
3. Ensure you committed the changes: `git log -1`
4. Wait 2-3 minutes after push for Azure deployment
5. Hard refresh browser: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

## Security Checklist

- [ ] **No secrets in code**: API keys only stored in browser localStorage (user-provided)
- [ ] **HTTPS enabled**: Azure provides free SSL certificate
- [ ] **.gitignore configured**: Sensitive files excluded
- [ ] **No hardcoded credentials**: LLM API keys are user-configurable via Settings panel
- [ ] **Content Security Policy**: Configured in `staticwebapp.config.json`

## Performance Optimization

- [ ] **Images optimized**: profile.jpg is reasonable size
- [ ] **No external dependencies**: Font Awesome via CDN (fast)
- [ ] **Minimal JavaScript**: Single chatbot.js file with dependencies
- [ ] **CSS optimized**: Single styles.css file
- [ ] **Caching enabled**: Azure Static Web Apps has built-in CDN

## Final Checklist Before Announcing

- [ ] Live website fully functional on desktop
- [ ] Mobile responsive (test on phone)
- [ ] All links work (LinkedIn, email, phone)
- [ ] Contact information is correct
- [ ] Resume data is accurate and up-to-date
- [ ] Chatbot answers questions correctly
- [ ] Analytical chatbot features work (count, duration, compare)
- [ ] No typos in text content
- [ ] Professional appearance
- [ ] Fast loading (Lighthouse score 90+)

## 🎉 Deployment Complete!

Your portfolio website is now live on Azure with continuous deployment from GitHub!

**Live URL**: https://[your-app-name].azurestaticapps.net

**GitHub Repository**: https://github.com/[YOUR_USERNAME]/portfolio-website

**Local Development**: http://localhost:8080

---

## Quick Reference Commands

### Local Development
```bash
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
python -m http.server 8080
# Open http://localhost:8080
```

### Git Commands
```bash
# Check status
git status

# Stage changes
git add .

# Commit
git commit -m "Update: Description"

# Push to GitHub (triggers auto-deploy)
git push

# View commit history
git log --oneline -5
```

### Update Resume
```bash
python create_resume_json.py
git add resume.json
git commit -m "Update: Resume data"
git push
```

---

**Next Steps:**
- Share your portfolio URL on LinkedIn
- Add custom domain (optional)
- Monitor GitHub Actions for deployment status
- Update resume.json as your experience grows
- Consider adding more projects as you complete them
