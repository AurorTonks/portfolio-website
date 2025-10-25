# 🚀 Quick Setup Guide: GitHub + Azure Deployment

## Current Status

✅ **Local Server Running**: http://localhost:8080
✅ **Resume.json Created**: From Word document with analytical data
✅ **Intelligent Chatbot Enhanced**: Analytical capabilities added
✅ **README Updated**: Latest features documented
✅ **Azure CI/CD Configured**: GitHub Actions workflow ready

---

## Step-by-Step Deployment (15 minutes)

### 🔧 Step 1: Initialize Git Repository (2 minutes)

Open Command Prompt or Terminal:

```bash
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"

# Initialize git (if not already done)
git init

# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Portfolio website with intelligent AI chatbot

Features:
- Responsive portfolio with 4 sections
- Hybrid RAG AI Chatbot with Analytical Intelligence
- Counting, duration calculation, comparison, aggregation
- JSON-based knowledge source
- Azure Static Web Apps CI/CD ready"
```

**Verify:**
```bash
git status
# Should show: "nothing to commit, working tree clean"

git log --oneline -1
# Should show your commit message
```

---

### 🌐 Step 2: Create GitHub Repository (3 minutes)

1. **Go to**: https://github.com/new

2. **Fill in details:**
   - **Repository name**: `portfolio-website`
   - **Description**: "Professional portfolio with intelligent AI chatbot"
   - **Visibility**: Public (or Private)
   - **DO NOT check any boxes** (no README, .gitignore, license)

3. **Click**: "Create repository"

4. **Copy** the repository URL:
   - Example: `https://github.com/YOUR_USERNAME/portfolio-website.git`

---

### 📤 Step 3: Push to GitHub (2 minutes)

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Verify remote
git remote -v

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

**Verify:**
- Go to your GitHub repository URL
- Refresh the page
- You should see all your files listed

---

### ☁️ Step 4: Deploy to Azure (8 minutes)

#### 4.1 Create Azure Static Web App

1. **Go to**: https://portal.azure.com
2. **Click**: "Create a resource"
3. **Search**: "Static Web App"
4. **Click**: "Create"

#### 4.2 Configure Deployment

**Basics Tab:**
- **Subscription**: Select your Azure subscription
- **Resource Group**: Create new → `portfolio-rg`
- **Name**: `aishwarya-portfolio` (must be globally unique)
- **Plan type**: Free (for hobby/personal projects)
- **Region**: East US 2 (or closest to you)

**Deployment Details:**
- **Source**: GitHub
- **Sign in**: Click "Sign in with GitHub" → Authorize Azure
- **Organization**: Your GitHub username
- **Repository**: portfolio-website
- **Branch**: main

**Build Details:**
- **Build Presets**: Custom
- **App location**: `/`
- **Api location**: (leave empty)
- **Output location**: (leave empty)

#### 4.3 Deploy

1. **Click**: "Review + create"
2. **Click**: "Create"
3. **Wait**: 2-3 minutes for deployment

#### 4.4 Get Your Live URL

1. In Azure Portal → Go to your Static Web App
2. **Click**: "Overview"
3. **Copy URL**: Will look like:
   ```
   https://aishwarya-portfolio-abc123.azurestaticapps.net
   ```

---

## ✅ Verification Steps

### 1. Check GitHub Actions

1. Go to: `https://github.com/YOUR_USERNAME/portfolio-website`
2. Click: **"Actions"** tab
3. Look for: Green checkmark ✅ (deployment successful)
4. If red X ❌: Click to see error details

### 2. Test Live Website

Visit your Azure URL and test:

- [ ] Home page loads
- [ ] All navigation links work
- [ ] Chatbot button appears (bottom right)
- [ ] Click chatbot → Opens successfully
- [ ] Test question: "How many certifications does she have?"
- [ ] Should respond with detailed count
- [ ] Test question: "How long has she worked?"
- [ ] Should respond with years/months calculation
- [ ] Check browser console (F12): Look for "✅ Resume data loaded successfully"

### 3. Mobile Test

- [ ] Open on phone or use Chrome DevTools device emulation
- [ ] Verify responsive design works
- [ ] Test chatbot on mobile

---

## 🔄 Continuous Deployment (Already Configured!)

Every time you push to GitHub, your site **automatically updates**:

```bash
# Make changes to any file
# Example: Edit index.html

# Stage and commit
git add .
git commit -m "Update: Improved about section"

# Push to GitHub
git push

# GitHub Actions automatically:
# ✅ Detects the push
# ✅ Runs deployment workflow
# ✅ Deploys to Azure
# ✅ Updates live site (2-3 minutes)
```

---

## 📝 Common Tasks

### Update Resume Data

When you have new experience/certifications:

```bash
# 1. Edit your Word resume
# C:\Users\Aishwarya Swamy\Downloads\Aishwarya Swamy Resume 2025.docx

# 2. Regenerate JSON
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
python create_resume_json.py

# 3. Test locally
python -m http.server 8080
# Open http://localhost:8080 and test chatbot

# 4. Deploy
git add resume.json
git commit -m "Update: Resume with latest experience"
git push

# 5. Wait 2-3 minutes, then check live site
```

### Make Code Changes

```bash
# 1. Edit files (HTML/CSS/JS)

# 2. Test locally
python -m http.server 8080
# Open http://localhost:8080

# 3. Deploy
git add .
git commit -m "Update: Description of changes"
git push
```

### View Deployment Status

```bash
# Check git status
git status

# View recent commits
git log --oneline -5

# View remote URL
git remote -v
```

---

## 🔧 Troubleshooting

### GitHub Push Failed

**Error: "remote origin already exists"**
```bash
# Remove and re-add
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
```

**Error: "authentication failed"**
- Use Personal Access Token instead of password
- Go to: GitHub → Settings → Developer settings → Personal access tokens
- Create token with `repo` scope
- Use token as password when pushing

### Azure Deployment Failed

1. **Check GitHub Actions logs**:
   - GitHub repo → Actions → Click failed workflow
   - Read error message

2. **Check Azure secret**:
   - GitHub repo → Settings → Secrets and variables → Actions
   - Verify `AZURE_STATIC_WEB_APPS_API_TOKEN` exists

3. **Re-deploy manually**:
   - Azure Portal → Your Static Web App
   - Click "Manage deployment token"
   - Copy token
   - GitHub → Settings → Secrets → Update `AZURE_STATIC_WEB_APPS_API_TOKEN`

### Chatbot Not Working

1. **Check browser console (F12)**
2. **Look for errors**:
   - "Failed to load resume.json" → File missing or wrong path
   - JavaScript errors → Check chatbot.js syntax

3. **Clear browser cache**: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

4. **Verify files deployed**:
   - Check GitHub repository
   - Ensure resume.json is in root directory
   - Verify chatbot.js and dependencies are present

---

## 📞 URLs & Links

**Local Development:**
```
http://localhost:8080
```

**GitHub Repository:**
```
https://github.com/YOUR_USERNAME/portfolio-website
```

**GitHub Actions (CI/CD):**
```
https://github.com/YOUR_USERNAME/portfolio-website/actions
```

**Live Azure Website:**
```
https://[your-app-name].azurestaticapps.net
```

**Azure Portal:**
```
https://portal.azure.com
```

---

## 🎉 Success Checklist

After completing all steps:

- [ ] ✅ Git repository initialized
- [ ] ✅ Pushed to GitHub successfully
- [ ] ✅ GitHub repository visible online
- [ ] ✅ Azure Static Web App created
- [ ] ✅ GitHub Actions workflow completed (green checkmark)
- [ ] ✅ Live URL accessible
- [ ] ✅ All pages load on live site
- [ ] ✅ Chatbot works on live site
- [ ] ✅ Analytical questions work ("How many certifications?")
- [ ] ✅ Mobile responsive
- [ ] ✅ No console errors

---

## 🚀 You're Done!

Your portfolio is now **live on the internet** with:
- ✅ Professional portfolio website
- ✅ Intelligent AI chatbot with analytical capabilities
- ✅ Automatic deployments (push to GitHub → deploys to Azure)
- ✅ Free hosting on Azure
- ✅ HTTPS enabled (secure)
- ✅ Global CDN (fast loading worldwide)

**Share your portfolio:**
- Add to LinkedIn profile
- Include in resume
- Share with potential employers
- Add to email signature

---

## 📚 Next Steps (Optional)

1. **Add Custom Domain**:
   - Azure Portal → Your Static Web App → Custom domains
   - Add your own domain (e.g., aishwaryaswamy.com)

2. **Enable Analytics**:
   - Add Google Analytics or Azure Application Insights
   - Track visitor metrics

3. **SEO Optimization**:
   - Add meta descriptions to all pages
   - Submit sitemap to Google Search Console
   - Optimize for keywords

4. **Enhance Chatbot**:
   - Add LLM integration (OpenAI/Claude) for complex questions
   - Customize responses further
   - Add more analytical features

---

**Questions or Issues?**
- Check `DEPLOYMENT-CHECKLIST.md` for detailed troubleshooting
- Review `README.md` for complete documentation
- Check GitHub Actions logs for deployment errors
- Review Azure Portal for infrastructure issues
