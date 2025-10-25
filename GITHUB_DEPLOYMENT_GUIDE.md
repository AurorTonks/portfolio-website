# GitHub Deployment Guide - Portfolio Website

**Quick Reference:** Complete guide to push your portfolio to GitHub and deploy to Azure with CI/CD

---

## 📋 Pre-Deployment Checklist

✅ All logos verified and loading correctly
✅ AI Chatbot implemented and tested
✅ Responsive design works on all devices
✅ `.gitignore` file configured
✅ GitHub Actions workflow ready
✅ All documentation updated
✅ Code tested locally at http://localhost:8000

**Status:** READY FOR GITHUB PUSH ✅

---

## 🚀 STEP 1: Initialize Git Repository

Open your terminal/command prompt and navigate to the project directory:

```bash
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
```

### Initialize Git (if not already done)

```bash
git init
```

### Check Status

```bash
git status
```

You should see all your files listed as "Untracked files".

---

## 📦 STEP 2: Create GitHub Repository

1. **Go to GitHub**: https://github.com/new

2. **Repository Settings**:
   - **Repository name**: `portfolio-website` (or your preferred name)
   - **Description**: "Professional portfolio website with AI chatbot and Azure CI/CD"
   - **Visibility**: Public (recommended for GitHub Pages) or Private
   - **DO NOT** check "Initialize with README" (we already have one)
   - **DO NOT** add .gitignore or license (we have them)

3. **Click**: "Create repository"

4. **Copy the repository URL** (you'll need this next):
   - It looks like: `https://github.com/YOUR_USERNAME/portfolio-website.git`

---

## 💾 STEP 3: Add Files to Git

### Add all files to staging area

```bash
git add .
```

### Verify what will be committed

```bash
git status
```

All files should now be green and listed as "Changes to be committed".

### Create first commit

```bash
git commit -m "Initial commit: Professional portfolio with AI chatbot and Azure CI/CD

Features:
- Collapsible sidebar with contact information
- Intelligent AI chatbot for Q&A
- Official brand logos for all skills and certifications
- Fully responsive design (mobile, tablet, desktop)
- GitHub Actions workflow for Azure deployment
- Complete documentation and deployment guides"
```

---

## 🔗 STEP 4: Connect to GitHub Repository

### Add remote repository

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
```

### Verify remote was added

```bash
git remote -v
```

You should see:
```
origin  https://github.com/YOUR_USERNAME/portfolio-website.git (fetch)
origin  https://github.com/YOUR_USERNAME/portfolio-website.git (push)
```

### Rename branch to main (if needed)

```bash
git branch -M main
```

---

## 📤 STEP 5: Push to GitHub

### Push your code to GitHub

```bash
git push -u origin main
```

### Enter GitHub credentials if prompted

- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your password)
  - If you don't have a token, create one at: https://github.com/settings/tokens
  - Give it `repo` permissions
  - Copy and paste the token as your password

### Verify Upload

1. Go to your GitHub repository in the browser
2. Refresh the page
3. You should see all your files uploaded!

---

## ☁️ STEP 6: Deploy to Azure Static Web Apps

### Option A: Automatic Setup (Recommended)

1. **Go to Azure Portal**: https://portal.azure.com

2. **Create Resource**:
   - Click "+ Create a resource"
   - Search for "Static Web App"
   - Click "Create"

3. **Configure Basics**:
   - **Subscription**: Select your Azure subscription
   - **Resource Group**: Create new (e.g., "portfolio-rg") or use existing
   - **Name**: `aishwarya-portfolio` (must be unique)
   - **Plan type**: Free
   - **Region**: Choose closest to your users (e.g., "East US", "East Asia")

4. **Configure Deployment**:
   - **Source**: GitHub
   - **GitHub Account**: Click "Sign in with GitHub" and authorize
   - **Organization**: Your GitHub username
   - **Repository**: portfolio-website
   - **Branch**: main

5. **Build Details**:
   - **Build Presets**: Custom
   - **App location**: `/` (root directory)
   - **Api location**: (leave empty)
   - **Output location**: (leave empty)

6. **Review + Create**:
   - Click "Review + create"
   - Verify settings
   - Click "Create"

### What Happens Automatically:

1. Azure creates the Static Web App
2. Azure generates a deployment token
3. Azure adds the token as `AZURE_STATIC_WEB_APPS_API_TOKEN` secret to your GitHub repo
4. GitHub Actions workflow is triggered
5. Your site is built and deployed

### Wait for Deployment (2-3 minutes)

- Go to your GitHub repository
- Click "Actions" tab
- Watch the deployment workflow run
- Green checkmark = Successful deployment ✅

### Access Your Live Site

1. Go back to Azure Portal
2. Find your Static Web App resource
3. Click on the URL (looks like): `https://aishwarya-portfolio-XXXXX.azurestaticapps.net`
4. **Your portfolio is now LIVE!** 🎉

---

## 🔄 STEP 7: Continuous Deployment (Automatic)

Now every time you make changes:

### 1. Make your changes locally

Edit any HTML, CSS, or JS files

### 2. Commit changes

```bash
git add .
git commit -m "Update: Description of what you changed"
```

### 3. Push to GitHub

```bash
git push
```

### 4. Automatic Deployment

- GitHub Actions automatically detects the push
- Runs the deployment workflow
- Updates your live site in 2-3 minutes
- **No manual deployment needed!**

---

## 🔍 STEP 8: Verify Deployment

### Check Your Live Site

1. **Visit your Azure URL**: `https://YOUR_APP_NAME.azurestaticapps.net`

2. **Test all features**:
   - ✅ All pages load correctly
   - ✅ All logos display properly
   - ✅ Sidebar collapses/expands
   - ✅ Chatbot opens and responds
   - ✅ Mobile responsive works
   - ✅ Navigation between pages works

3. **Test Chatbot**:
   - Click the floating chat button
   - Try: "What are her technical skills?"
   - Try: "Tell me about her experience"
   - Try: "What certifications does she have?"

### Check Deployment Status

1. Go to GitHub repository → **Actions** tab
2. See all deployment runs
3. Green checkmark = Successful
4. Red X = Failed (click to see error logs)

---

## 🎨 STEP 9: Optional - Custom Domain

### Add Custom Domain (e.g., aishwaryaswamy.com)

1. **Purchase domain** from provider (GoDaddy, Namecheap, etc.)

2. **In Azure Portal**:
   - Go to your Static Web App
   - Click "Custom domains"
   - Click "+ Add"
   - Enter your domain name
   - Follow DNS configuration instructions

3. **In Domain Provider**:
   - Add CNAME record pointing to Azure URL
   - Wait for DNS propagation (up to 48 hours)

4. **Enable HTTPS**:
   - Azure automatically provides free SSL certificate
   - Your site will be accessible at: `https://yourdomain.com`

---

## 📊 Monitoring & Analytics (Optional)

### Enable Application Insights

1. In Azure Portal → Static Web App
2. Click "Application Insights"
3. Enable and configure
4. View visitor stats, performance, errors

### Add Google Analytics

Add to each HTML file `<head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

---

## 🛠️ Troubleshooting

### Problem: Git push rejected

**Solution:**
```bash
git pull origin main --rebase
git push origin main
```

### Problem: GitHub Actions deployment fails

**Solution:**
1. Go to GitHub → Settings → Secrets and variables → Actions
2. Verify `AZURE_STATIC_WEB_APPS_API_TOKEN` exists
3. If missing, get from Azure Portal → Static Web App → Manage deployment token
4. Add as new secret in GitHub

### Problem: Logos not loading on live site

**Solution:**
- All logo URLs are CDN-based, should work automatically
- Check browser console for CORS errors
- Verify URLs are accessible in incognito mode

### Problem: Chatbot not working

**Solution:**
1. Check browser console for JavaScript errors
2. Verify `chatbot.js` is loaded in network tab
3. Ensure Font Awesome CSS is loading
4. Clear browser cache and refresh

---

## 📝 Quick Command Reference

### Common Git Commands

```bash
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log --oneline

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

### Deployment Commands

```bash
# View deployment logs
# (Go to GitHub → Actions → Click on workflow run)

# Force redeploy without changes
git commit --allow-empty -m "Trigger redeployment"
git push
```

---

## ✅ Success Checklist

After completing all steps, verify:

- [ ] GitHub repository created and code pushed
- [ ] All files visible on GitHub
- [ ] Azure Static Web App created
- [ ] GitHub Actions workflow completed successfully
- [ ] Live site accessible at Azure URL
- [ ] All logos loading correctly
- [ ] Sidebar toggle working
- [ ] Chatbot responding to questions
- [ ] All pages navigating properly
- [ ] Mobile responsive design working
- [ ] Auto-deployment working on new pushes

---

## 🎉 Congratulations!

Your portfolio website is now:

✅ **Live on the internet**
✅ **Backed by GitHub version control**
✅ **Auto-deploying via GitHub Actions**
✅ **Hosted on Azure Static Web Apps**
✅ **Production-ready and professional**

### Next Steps:

1. **Share your portfolio**:
   - Add URL to LinkedIn profile
   - Share on social media
   - Add to email signature
   - Include in resume

2. **Keep updating**:
   - Add new projects as you complete them
   - Update experience when you change roles
   - Add new certifications
   - Improve chatbot responses

3. **Monitor performance**:
   - Check visitor analytics
   - Monitor page load speeds
   - Review chatbot usage
   - Fix any reported issues

---

## 📞 Support Resources

- **GitHub Help**: https://docs.github.com
- **Azure Static Web Apps Docs**: https://docs.microsoft.com/azure/static-web-apps
- **GitHub Actions Docs**: https://docs.github.com/actions
- **HTML/CSS/JS Reference**: https://developer.mozilla.org

---

**Built with:** HTML5 • CSS3 • JavaScript • AI Chatbot • GitHub Actions • Azure Static Web Apps

**Ready to impress!** 🚀
