# Step-by-Step GitHub Deployment Guide

**Portfolio Website - Push to GitHub Repository**

---

## 🎯 Overview

This guide walks you through pushing your portfolio website code to GitHub for the first time.

**Time Required:** 10-15 minutes
**Prerequisites:** Git installed, GitHub account created

---

## 📋 Pre-Deployment Checklist

### ✅ Verify All Files Are Ready

**Core Website Files:**
- [x] `index.html` - About page (landing page)
- [x] `experience.html` - Experience timeline
- [x] `projects.html` - Projects showcase
- [x] `education.html` - Education & Certifications
- [x] `styles.css` - Main stylesheet with enhanced UI
- [x] `script.js` - JavaScript functionality
- [x] `chatbot.css` - Chatbot styling
- [x] `chatbot.js` - Chatbot functionality
- [x] `profile.jpg` - Profile photo

**Configuration Files:**
- [x] `.gitignore` - Git ignore rules
- [x] `.github/workflows/azure-static-web-apps.yml` - CI/CD workflow
- [x] `web.config` - Azure App Service config
- [x] `staticwebapp.config.json` - Azure Static Web Apps config
- [x] `deploy.cmd` - Deployment script
- [x] `.deployment` - Deployment configuration

**Documentation Files:**
- [x] `README.md` - Project documentation
- [x] `progress.md` - Development progress tracker
- [x] `DEPLOYMENT.md` - Azure deployment guide
- [x] `CI-CD-DEPLOYMENT-GUIDE.md` - Complete CI/CD guide
- [x] `CHANGES-SUMMARY.md` - Changes summary
- [x] `GITHUB-DEPLOYMENT-GUIDE.md` - This file

---

## 🚀 Step-by-Step Deployment Process

### **STEP 1: Open Terminal/Command Prompt**

**Windows:**
1. Press `Win + R`
2. Type `cmd` and press Enter
3. Or use Git Bash if installed

**Alternative:**
- Open VS Code
- Go to Terminal → New Terminal
- Or press `` Ctrl + ` ``

---

### **STEP 2: Navigate to Project Directory**

```bash
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
```

**Verify you're in the correct directory:**
```bash
dir
```

**You should see these files:**
```
index.html
styles.css
README.md
.github (folder)
... and other files
```

---

### **STEP 3: Initialize Git Repository (If Not Already Done)**

```bash
git init
```

**Expected Output:**
```
Initialized empty Git repository in C:/Users/Aishwarya Swamy/agents/portfolio-website/.git/
```

**If already initialized:**
```
Reinitialized existing Git repository in C:/Users/Aishwarya Swamy/agents/portfolio-website/.git/
```

---

### **STEP 4: Configure Git User (First Time Only)**

**Set your name and email:**
```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

**Example:**
```bash
git config user.name "Aishwarya Swamy"
git config user.email "aishwaryaswamy14@gmail.com"
```

**Verify configuration:**
```bash
git config --list
```

---

### **STEP 5: Stage All Files**

```bash
git add .
```

**What this does:**
- `.` means "all files"
- Stages all files for commit
- Includes new, modified, and deleted files

**Verify staged files:**
```bash
git status
```

**Expected Output:**
```
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   index.html
        new file:   styles.css
        new file:   README.md
        ... (all files listed)
```

---

### **STEP 6: Create Initial Commit**

```bash
git commit -m "Initial commit: Portfolio website with enhanced UI design and CI/CD pipeline"
```

**Expected Output:**
```
[main (root-commit) abc1234] Initial commit: Portfolio website with enhanced UI design and CI/CD pipeline
 25 files changed, 3500 insertions(+)
 create mode 100644 index.html
 create mode 100644 styles.css
 ... (all files listed)
```

**Commit Message Includes:**
- ✅ Premium dashboard skills design with enhanced animations
- ✅ Uniform certification cards with Font Awesome icons
- ✅ GitHub Actions workflow for Azure deployment
- ✅ Comprehensive documentation (README, guides)
- ✅ AI chatbot implementation
- ✅ Responsive design for all devices

---

### **STEP 7: Create GitHub Repository**

**Option A: Via GitHub Website (Recommended)**

1. **Go to GitHub:**
   - Navigate to https://github.com/new
   - Sign in if not already logged in

2. **Repository Settings:**

   | Field | Value |
   |-------|-------|
   | **Repository name** | `portfolio-website` |
   | **Description** | Professional portfolio website with AI chatbot and Azure CI/CD |
   | **Visibility** | Public (recommended) or Private |
   | **Initialize repository** | ❌ **DO NOT CHECK** - We have local files |
   | **Add .gitignore** | ❌ **DO NOT CHECK** - We already have one |
   | **Add a license** | ❌ Skip for now |

3. **Click "Create repository"**

4. **Copy the repository URL:**
   ```
   https://github.com/YOUR_USERNAME/portfolio-website.git
   ```
   - Replace `YOUR_USERNAME` with your actual GitHub username

**Option B: Via GitHub CLI (If Installed)**

```bash
gh repo create portfolio-website --public --source=. --remote=origin --push
```

---

### **STEP 8: Add GitHub Remote**

**Add remote repository:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
```

**⚠️ IMPORTANT:** Replace `YOUR_USERNAME` with your actual GitHub username

**Example:**
```bash
git remote add origin https://github.com/aishwaryaswamy/portfolio-website.git
```

**Verify remote was added:**
```bash
git remote -v
```

**Expected Output:**
```
origin  https://github.com/YOUR_USERNAME/portfolio-website.git (fetch)
origin  https://github.com/YOUR_USERNAME/portfolio-website.git (push)
```

---

### **STEP 9: Rename Branch to 'main'**

```bash
git branch -M main
```

**What this does:**
- Renames current branch to `main`
- GitHub's default branch is `main` (not `master`)

**Verify branch name:**
```bash
git branch
```

**Expected Output:**
```
* main
```

---

### **STEP 10: Push to GitHub**

```bash
git push -u origin main
```

**What this does:**
- Pushes all commits to GitHub
- `-u` sets upstream tracking
- `origin` is the remote name
- `main` is the branch name

**Expected Output:**
```
Enumerating objects: 30, done.
Counting objects: 100% (30/30), done.
Delta compression using up to 8 threads
Compressing objects: 100% (25/25), done.
Writing objects: 100% (30/30), 145.67 KiB | 9.71 MiB/s, done.
Total 30 (delta 4), reused 0 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (4/4), done.
To https://github.com/YOUR_USERNAME/portfolio-website.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

---

### **STEP 11: Verify on GitHub**

1. **Go to your repository:**
   ```
   https://github.com/YOUR_USERNAME/portfolio-website
   ```

2. **Verify files are present:**
   - ✅ `index.html`
   - ✅ `styles.css`
   - ✅ `README.md`
   - ✅ `.github/workflows/` folder
   - ✅ All documentation files

3. **Check commit message:**
   - Should see: "Initial commit: Portfolio website with enhanced UI design and CI/CD pipeline"

4. **View README:**
   - README.md should render with project description

---

## 🎉 Success! Your Code is on GitHub

**Your repository is now live at:**
```
https://github.com/YOUR_USERNAME/portfolio-website
```

---

## 📝 Future Updates - Quick Commands

### Making Changes and Pushing

**Every time you make changes:**

```bash
# 1. Check what changed
git status

# 2. Stage all changes
git add .

# 3. Commit with message
git commit -m "Update: Brief description of changes"

# 4. Push to GitHub
git push origin main
```

**Example workflow:**
```bash
# Made changes to styles.css
git add .
git commit -m "Update: Adjusted card hover animation timing"
git push origin main
```

---

## 🔍 Common Commands Reference

### Check Status
```bash
git status                    # See what files changed
git log --oneline            # View commit history
git diff                     # See specific changes
```

### Stage Files
```bash
git add .                    # Stage all files
git add styles.css           # Stage specific file
git add *.html               # Stage all HTML files
```

### Commit
```bash
git commit -m "Message"      # Commit with message
git commit --amend           # Modify last commit
```

### Push/Pull
```bash
git push origin main         # Push to GitHub
git pull origin main         # Pull latest from GitHub
git fetch                    # Fetch updates without merging
```

### Branches
```bash
git branch                   # List branches
git checkout -b feature      # Create new branch
git checkout main            # Switch to main
git merge feature            # Merge feature into current branch
```

### Remote
```bash
git remote -v                # View remotes
git remote remove origin     # Remove remote
git remote set-url origin URL # Change remote URL
```

---

## ⚠️ Troubleshooting

### Issue 1: "Permission denied (publickey)"

**Solution - Use HTTPS instead:**
```bash
# If you have SSH URL, change to HTTPS
git remote set-url origin https://github.com/YOUR_USERNAME/portfolio-website.git
```

**Or setup SSH keys:**
1. Generate SSH key: `ssh-keygen -t ed25519 -C "your.email@example.com"`
2. Add to GitHub: Settings → SSH and GPG keys → New SSH key
3. Copy public key: `cat ~/.ssh/id_ed25519.pub`

---

### Issue 2: "Authentication failed"

**Solution - Use Personal Access Token:**

1. **Generate token on GitHub:**
   - Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Generate new token
   - Select scopes: `repo`, `workflow`
   - Copy token (save it securely!)

2. **Use token as password:**
   ```bash
   git push origin main
   Username: YOUR_USERNAME
   Password: [paste token here]
   ```

3. **Or use credential manager:**
   ```bash
   git config --global credential.helper manager
   ```

---

### Issue 3: "Remote already exists"

**Solution:**
```bash
# Remove existing remote
git remote remove origin

# Add it again
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
```

---

### Issue 4: "Branch 'main' does not exist"

**Solution:**
```bash
# Check current branch
git branch

# If on 'master', rename to 'main'
git branch -M main
```

---

### Issue 5: "Nothing to commit"

**Solution:**
```bash
# Check status
git status

# If files not staged
git add .

# If already committed
# Nothing to do - everything is up to date!
```

---

### Issue 6: "Failed to push some refs"

**Solution - Pull first:**
```bash
# Pull latest changes
git pull origin main --rebase

# Then push
git push origin main
```

---

## 🔐 Security Best Practices

### What to NEVER Commit

**Never commit these files:**
- ❌ `.env` files with secrets
- ❌ `config.json` with API keys
- ❌ Database credentials
- ❌ Private keys
- ❌ `node_modules/` folder

**Good news:** Your `.gitignore` already handles this! ✅

### Review Before Pushing

**Always check before pushing:**
```bash
git status                   # What's staged?
git diff                     # What changed?
git log --oneline -5         # Recent commits
```

---

## 📊 Repository Statistics

**After successful push, you'll have:**

| Metric | Count |
|--------|-------|
| Total Files | ~25 files |
| HTML Pages | 4 pages |
| CSS Files | 2 files |
| JavaScript Files | 2 files |
| Documentation | 6+ markdown files |
| Configuration | 5 files |
| Total Lines | ~3,500+ lines |

---

## 🎯 Next Steps

**Now that your code is on GitHub:**

1. ✅ **Setup Azure Static Web Apps** (Next guide)
2. ✅ **Configure CI/CD pipeline**
3. ✅ **Deploy to production**
4. ✅ **Setup Azure AI Foundry** (If using AI features)

**Continue to:** `AZURE-STATIC-WEB-APPS-SETUP.md`

---

## 📞 Quick Help

### Git Command Not Found

**Windows:**
- Download Git: https://git-scm.com/download/win
- Install and restart terminal

**Mac:**
- Install Homebrew: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
- Install Git: `brew install git`

### Need Visual Interface?

**GitHub Desktop:**
- Download: https://desktop.github.com/
- Visual Git management
- Easier for beginners

**VS Code:**
- Built-in Git support
- Source Control panel (Ctrl+Shift+G)
- Visual diff viewer

---

## 💡 Pro Tips

### Commit Message Best Practices

**Good Messages:**
```bash
git commit -m "Add: New certification card for PMP"
git commit -m "Fix: Sidebar toggle on mobile devices"
git commit -m "Update: Enhanced hover animations for skill cards"
git commit -m "Refactor: Simplified CSS grid layout"
```

**Bad Messages:**
```bash
git commit -m "update"
git commit -m "fixes"
git commit -m "changes"
git commit -m "asdf"
```

### Commit Frequently

**Best Practice:**
- Commit after each logical change
- Don't wait until end of day
- Makes tracking easier
- Easier to rollback

**Example workflow:**
```bash
# Changed skills section
git add index.html styles.css
git commit -m "Update: Enhanced skills section animations"

# Added new project
git add projects.html
git commit -m "Add: New GenAI project card"

# Fixed bug
git add script.js
git commit -m "Fix: Sidebar persistence on page reload"
```

---

## 📚 Additional Resources

### Git Learning
- **Official Git Book**: https://git-scm.com/book
- **GitHub Learning Lab**: https://lab.github.com/
- **Interactive Tutorial**: https://learngitbranching.js.org/

### GitHub Documentation
- **GitHub Docs**: https://docs.github.com/
- **GitHub Actions**: https://docs.github.com/en/actions
- **Workflow Syntax**: https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions

---

## ✅ Deployment Checklist

**After pushing to GitHub:**

- [x] Code on GitHub
- [x] All files present
- [x] README displays correctly
- [x] Workflow file in `.github/workflows/`
- [ ] Azure Static Web App created (Next step)
- [ ] CI/CD pipeline configured (Next step)
- [ ] Site deployed to production (Next step)

---

**🎉 Congratulations! Your portfolio website is now on GitHub!**

**Next Guide:** Continue to `AZURE-STATIC-WEB-APPS-SETUP.md` for deployment setup.

---

**Document Version**: 1.0
**Created**: 2025-10-19
**Status**: Ready for Use ✅
