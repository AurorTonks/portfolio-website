# 🚀 Step-by-Step Deployment Guide

## Your Current Status

✅ **Project Ready**: All code is complete and tested
✅ **Git Initialized**: Repository with 2 commits
✅ **Local Server Running**: http://localhost:8080
✅ **Chatbot Enhanced**: Analytical intelligence working

---

## 🎯 What We're Going to Do

1. ✅ **Already Done**: Project files ready
2. 📤 **Next**: Push to GitHub (5 minutes)
3. ☁️ **Then**: Deploy to Azure (10 minutes)
4. 🌐 **Result**: Live website with automatic deployments

---

## 📤 STEP 1: Push to GitHub (5 minutes)

### A. Create GitHub Repository

1. **Open your browser** and go to:
   ```
   https://github.com/new
   ```

2. **Fill in the form**:
   - **Repository name**: `portfolio-website`
   - **Description**: "Professional portfolio with intelligent AI chatbot"
   - **Visibility**: Choose **Public** (recommended) or **Private**
   - ⚠️ **IMPORTANT**: **DO NOT** check any boxes:
     - ❌ Do NOT check "Add a README file"
     - ❌ Do NOT check "Add .gitignore"
     - ❌ Do NOT check "Choose a license"

3. **Click**: Green button "Create repository"

4. **You'll see a page with commands** - Keep this page open!

---

### B. Connect Your Local Repository to GitHub

**Open Command Prompt** (or use the terminal in VS Code):

#### Step B1: Navigate to your project
```bash
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
```

#### Step B2: Add GitHub remote
**Copy this command and replace YOUR_USERNAME with your actual GitHub username:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
```

**Example**: If your GitHub username is `aishwarya123`, you would run:
```bash
git remote add origin https://github.com/aishwarya123/portfolio-website.git
```

#### Step B3: Verify the remote was added
```bash
git remote -v
```
**Expected output**: You should see two lines showing `origin` with your GitHub URL.

#### Step B4: Rename branch to main
```bash
git branch -M main
```

#### Step B5: Push to GitHub
```bash
git push -u origin main
```

**What happens**:
- Git will push all your files to GitHub
- You might be asked to log in to GitHub
- Takes about 30 seconds to upload

#### Step B6: Verify on GitHub
1. Go back to your GitHub repository page
2. **Refresh the browser**
3. You should see all your files listed!

---

## ☁️ STEP 2: Deploy to Azure Static Web Apps (10 minutes)

### A. Go to Azure Portal

1. **Open**: https://portal.azure.com
2. **Sign in** with your Microsoft account
3. **If you don't have an Azure account**:
   - Click "Start free"
   - Follow the signup process (requires credit card for verification but has free tier)

---

### B. Create Static Web App

#### Step 1: Start Creation
1. In Azure Portal, click **"Create a resource"** (top left or center)
2. In the search box, type: **"Static Web App"**
3. Click on **"Static Web App"** from the results
4. Click **"Create"** button

---

#### Step 2: Basics Tab

Fill in these fields:

**Project Details:**
- **Subscription**: Select your Azure subscription
- **Resource Group**:
  - Click "Create new"
  - Name it: `portfolio-rg`
  - Click "OK"

**Static Web App details:**
- **Name**: `aishwarya-portfolio` (or your preferred name - must be globally unique)
  - If taken, try: `aishwarya-swamy-portfolio` or add numbers
- **Plan type**: **Free** (select from dropdown)
- **Region for Azure Functions API**: Choose **East US 2** (or closest to you)

**Deployment details:**
- **Source**: Select **GitHub** (from dropdown)
- A popup will appear asking you to authorize Azure
- Click **"Authorize Azure Static Web Apps"**
- Sign in to GitHub if prompted
- Grant permissions

After authorization, more fields appear:
- **Organization**: Select your GitHub username
- **Repository**: Select **portfolio-website**
- **Branch**: Select **main**

---

#### Step 3: Build Details Tab

This is VERY IMPORTANT:

**Build Presets**: Select **Custom** from dropdown

Then fill in:
- **App location**: Type **`/`** (just a forward slash)
- **Api location**: Leave **empty** (delete any text)
- **Output location**: Leave **empty** (delete any text)

---

#### Step 4: Review and Create

1. Click **"Review + create"** (bottom left)
2. Azure will validate your settings
3. Review the summary
4. Click **"Create"** (bottom left)

**Wait 2-3 minutes** - Azure is now:
- Creating your Static Web App
- Setting up GitHub Actions
- Adding secrets to your GitHub repo
- Starting first deployment

---

### C. Get Your Live URL

#### Step 1: Wait for Deployment
- You'll see "Deployment is in progress"
- Wait until it says **"Your deployment is complete"**
- Click **"Go to resource"**

#### Step 2: Find Your URL
1. In the Overview page, look for **"URL"**
2. It will look like: `https://aishwarya-portfolio-abc123.azurestaticapps.net`
3. **Copy this URL** - This is your live website!

#### Step 3: Check GitHub Actions
1. Go to your GitHub repository: `https://github.com/YOUR_USERNAME/portfolio-website`
2. Click the **"Actions"** tab
3. You should see a workflow running or completed
4. Wait for the green checkmark ✅

**This means**:
- ✅ GitHub Actions is deploying your code
- ✅ Azure is building your site
- ✅ Your website will be live in 2-3 minutes

---

### D. Test Your Live Website

1. **Open your Azure URL** in browser
2. **Test all pages**:
   - Home/About page
   - Experience page
   - Projects page
   - Education page

3. **Test the chatbot**:
   - Click the chatbot button (bottom right)
   - Ask: "How many certifications does she have?"
   - Should show detailed list of 8 certifications
   - Ask: "How long has she worked?"
   - Should show "5 years and 9 months"

4. **Test on mobile**:
   - Open the URL on your phone
   - Or use Chrome DevTools device emulation

---

## 🎉 SUCCESS! Your Website is Live!

### What You Now Have:

✅ **Live Website**: `https://[your-name]-portfolio.azurestaticapps.net`
✅ **GitHub Repository**: `https://github.com/YOUR_USERNAME/portfolio-website`
✅ **Automatic Deployments**: Push to GitHub → Auto-updates live site
✅ **Free Hosting**: Azure Static Web Apps free tier
✅ **HTTPS Enabled**: Secure website with SSL
✅ **Global CDN**: Fast loading worldwide
✅ **Intelligent Chatbot**: Working on live site

---

## 🔄 How to Update Your Website

From now on, whenever you want to update your website:

```bash
# 1. Make changes to your files
# 2. Save the changes

# 3. Commit to git
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
git add .
git commit -m "Update: Description of your changes"

# 4. Push to GitHub
git push

# 5. Wait 2-3 minutes
# GitHub Actions will automatically deploy to Azure!
```

**Check deployment status**:
- Go to: `https://github.com/YOUR_USERNAME/portfolio-website/actions`
- Watch for green checkmark ✅
- Then check your live site

---

## 📝 Update Your Resume Data (Future)

When you want to update your experience/certifications:

```bash
# 1. Edit your Word resume
# C:\Users\Aishwarya Swamy\Downloads\Aishwarya Swamy Resume 2025.docx

# 2. Regenerate JSON
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
python create_resume_json.py

# 3. Test locally
python -m http.server 8080
# Open http://localhost:8080 and test chatbot

# 4. Commit and push
git add resume.json
git commit -m "Update: Resume data with latest experience"
git push

# 5. Live site updates automatically in 2-3 minutes!
```

---

## 🆘 Troubleshooting

### Problem: GitHub asks for username/password when pushing

**Solution**: Use Personal Access Token

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Name it: "Portfolio Deployment"
4. Check: `repo` (full control of private repositories)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. When git asks for password, paste the token instead

---

### Problem: Azure deployment fails

**Check**:
1. GitHub repository → Actions tab → Click the failed workflow
2. Read the error message
3. Common fix: Verify Build Details were set correctly:
   - App location: `/`
   - Api location: empty
   - Output location: empty

**Fix**:
1. Azure Portal → Your Static Web App → Configuration
2. Verify these settings match
3. If wrong, update and redeploy

---

### Problem: Chatbot not working on live site

**Check**:
1. Open live site → Press F12 (Developer Tools)
2. Go to Console tab
3. Look for errors
4. Check Network tab → Is resume.json loading?

**Common fixes**:
- Hard refresh: Ctrl + Shift + R
- Clear browser cache
- Wait 5 minutes after deployment
- Check if all .js files are in GitHub repository

---

### Problem: Can't find Azure URL

**Solution**:
1. Azure Portal: https://portal.azure.com
2. Search for your Static Web App name
3. Click on it
4. Look in "Overview" section for "URL"

---

## 📞 Quick Reference

### Important URLs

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

**Live Website (Azure):**
```
https://[your-app-name].azurestaticapps.net
(Get from Azure Portal)
```

**Azure Portal:**
```
https://portal.azure.com
```

---

### Useful Git Commands

```bash
# Check status
git status

# View commits
git log --oneline

# Check remote
git remote -v

# Add all changes
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push

# Pull latest changes
git pull
```

---

## 🎯 After Deployment Checklist

Once your site is live:

- [ ] Test live URL in browser
- [ ] Test all 4 pages (About, Experience, Projects, Education)
- [ ] Test chatbot with analytical questions
- [ ] Test on mobile device
- [ ] Add URL to your LinkedIn profile
- [ ] Add URL to your resume
- [ ] Share with potential employers
- [ ] Bookmark your Azure portal page
- [ ] Bookmark your GitHub repository

---

## 💡 Pro Tips

1. **Custom Domain** (Optional):
   - Azure Static Web Apps → Custom domains
   - Add your own domain (e.g., aishwaryaswamy.com)
   - Requires domain registration (~$12/year)

2. **Monitor Deployments**:
   - Enable GitHub notifications for Actions
   - Get alerts when deployments fail

3. **Analytics** (Optional):
   - Add Google Analytics to track visitors
   - See which pages are most popular

4. **SEO**:
   - Submit your site to Google Search Console
   - Add your URL to LinkedIn, resume, email signature

5. **Regular Updates**:
   - Update resume.json monthly with new achievements
   - Add new projects as you complete them
   - Keep certifications current

---

## 🎉 Congratulations!

You now have:
- ✅ Professional portfolio website
- ✅ Live on the internet with custom URL
- ✅ Intelligent AI chatbot
- ✅ Automatic deployments (CI/CD)
- ✅ Free hosting with Azure
- ✅ Global CDN for fast loading
- ✅ HTTPS security
- ✅ Mobile responsive design

**Your portfolio showcases 5 years of professional excellence with cutting-edge AI technology!**

---

## 📚 Next Steps

1. **Share your portfolio**:
   - Add to LinkedIn: Edit profile → Website → Add your Azure URL
   - Add to resume: Include URL in contact section
   - Email signature: Add portfolio link

2. **Keep it updated**:
   - Update resume.json regularly
   - Add new projects and achievements
   - Refresh certifications

3. **Get feedback**:
   - Share with friends and mentors
   - Ask for suggestions
   - Iterate and improve

---

**Need Help?**
- Check `DEPLOYMENT-CHECKLIST.md` for detailed verification
- Review `GITHUB-AZURE-SETUP.md` for quick reference
- Check GitHub Actions logs for deployment errors
- Review Azure Portal for infrastructure issues

**You're ready to go live! Start with Step 1 above.** 🚀
