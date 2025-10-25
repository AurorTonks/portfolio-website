# CI/CD Deployment Guide - GitHub to Azure Static Web Apps

**Portfolio Website - Automated Deployment Pipeline**

---

## Overview

This guide provides a complete walkthrough of the CI/CD (Continuous Integration/Continuous Deployment) pipeline that automatically deploys your portfolio website from GitHub to Azure Static Web Apps.

### Technology Stack

- **Version Control**: GitHub
- **CI/CD Platform**: GitHub Actions
- **Hosting**: Azure Static Web Apps
- **Workflow File**: `.github/workflows/azure-static-web-apps.yml`
- **Frontend**: HTML5, CSS3, JavaScript (No build process required)

---

## Architecture Overview

```
┌─────────────────┐
│  Developer      │
│  Local Machine  │
└────────┬────────┘
         │ git push
         ▼
┌─────────────────┐
│  GitHub Repo    │
│  (main branch)  │
└────────┬────────┘
         │ Triggers
         ▼
┌─────────────────────────────┐
│  GitHub Actions Workflow    │
│  (.github/workflows/)       │
│  ┌─────────────────────┐   │
│  │ 1. Checkout code    │   │
│  │ 2. Deploy to Azure  │   │
│  │ 3. Build preview    │   │
│  └─────────────────────┘   │
└────────┬────────────────────┘
         │ Deploys
         ▼
┌─────────────────────────────┐
│  Azure Static Web Apps      │
│  Production URL:            │
│  https://[name].            │
│  azurestaticapps.net        │
└─────────────────────────────┘
```

---

## Prerequisites

### 1. GitHub Account Setup
- GitHub account created
- Repository initialized with portfolio code
- Main branch configured

### 2. Azure Account Setup
- Azure subscription active
- Azure Static Web Apps resource created
- Deployment token generated

### 3. Local Development Environment
- Git installed
- Code editor (VS Code recommended)
- Web browser for testing

---

## Step-by-Step Deployment Instructions

### Phase 1: Local Repository Setup

#### 1.1 Initialize Git Repository (If Not Done)

```bash
cd "C:\Users\Aishwarya Swamy\agents\portfolio-website"
git init
```

#### 1.2 Stage All Files

```bash
git add .
```

#### 1.3 Create Initial Commit

```bash
git commit -m "Initial commit: Portfolio website with enhanced UI design and CI/CD pipeline"
```

**Commit includes:**
- Premium dashboard skills design with enhanced animations
- Uniform certification cards with Font Awesome icons
- GitHub Actions workflow for Azure deployment
- Comprehensive documentation

---

### Phase 2: GitHub Repository Creation

#### 2.1 Create New Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `portfolio-website`
3. Description: "Professional portfolio website with AI chatbot and Azure CI/CD"
4. Visibility: **Public** or **Private** (your choice)
5. **DO NOT** initialize with README (we have local files)
6. Click "Create repository"

#### 2.2 Connect Local Repository to GitHub

```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Verify remote was added
git remote -v
```

#### 2.3 Push to GitHub

```bash
git branch -M main
git push -u origin main
```

**Expected Output:**
```
Enumerating objects: 25, done.
Counting objects: 100% (25/25), done.
Delta compression using up to 8 threads
Compressing objects: 100% (20/20), done.
Writing objects: 100% (25/25), 125.45 KiB | 8.36 MiB/s, done.
Total 25 (delta 3), reused 0 (delta 0), pack-reused 0
To https://github.com/YOUR_USERNAME/portfolio-website.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

---

### Phase 3: Azure Static Web Apps Setup

#### 3.1 Create Azure Static Web App

1. **Login to Azure Portal**
   - Navigate to https://portal.azure.com
   - Sign in with your Azure account

2. **Create Resource**
   - Click "+ Create a resource"
   - Search for "Static Web App"
   - Click "Create"

3. **Configure Basics Tab**

   | Field | Value |
   |-------|-------|
   | Subscription | Select your Azure subscription |
   | Resource Group | Create new: `portfolio-rg` |
   | Name | `aishwarya-portfolio` (must be globally unique) |
   | Plan type | Free (for personal projects) |
   | Region | Choose closest to your users (e.g., East US, West Europe) |
   | Source | GitHub |

4. **GitHub Integration**
   - Click "Sign in with GitHub"
   - Authorize Azure Static Web Apps
   - **Organization**: Your GitHub username
   - **Repository**: `portfolio-website`
   - **Branch**: `main`

5. **Build Configuration**

   | Field | Value |
   |-------|-------|
   | Build Presets | Custom |
   | App location | `/` |
   | Api location | _(leave empty)_ |
   | Output location | _(leave empty)_ |

   **Why these settings?**
   - App location `/`: Files are in the repository root
   - No API location: Static site with frontend only
   - No output location: No build process required (pure HTML/CSS/JS)

6. **Review + Create**
   - Click "Review + create"
   - Verify all settings
   - Click "Create"
   - Wait 2-3 minutes for deployment

#### 3.2 Azure Auto-Configuration

**What Azure Does Automatically:**

1. ✅ Creates Static Web App resource
2. ✅ Generates deployment token (API token)
3. ✅ Adds `AZURE_STATIC_WEB_APPS_API_TOKEN` secret to GitHub repo
4. ✅ Commits `.github/workflows/azure-static-web-apps.yml` to your repo (if not present)
5. ✅ Triggers first deployment
6. ✅ Assigns production URL: `https://[name]-[hash].azurestaticapps.net`

#### 3.3 Verify Deployment

1. **In Azure Portal:**
   - Go to your Static Web App resource
   - Click "Overview"
   - Copy the URL (e.g., `https://aishwarya-portfolio-abc123.azurestaticapps.net`)
   - Click the URL to open your live site

2. **In GitHub:**
   - Go to your repository
   - Click "Actions" tab
   - See the workflow running
   - Wait for green checkmark ✅

**Deployment Status:**
```
✅ Checkout code
✅ Build and Deploy to Azure
✅ Deployment successful
```

---

## GitHub Actions Workflow Explained

### Workflow File Location
```
.github/workflows/azure-static-web-apps.yml
```

### Workflow Breakdown

#### Trigger Events
```yaml
on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main
```

**What this means:**
- Workflow runs on every push to `main` branch
- Workflow runs on pull request events
- Enables preview environments for PRs

#### Job 1: Build and Deploy

```yaml
build_and_deploy_job:
  if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v3
    - uses: Azure/static-web-apps-deploy@v1
```

**Steps:**
1. **Checkout**: Downloads repository code to runner
2. **Deploy**: Uploads files to Azure Static Web Apps

**Configuration:**
- `app_location: "/"` - Source files in root directory
- `api_location: ""` - No backend API
- `output_location: ""` - No build output (static files)

#### Job 2: Close Pull Request

```yaml
close_pull_request_job:
  if: github.event_name == 'pull_request' && github.event.action == 'closed'
  steps:
    - uses: Azure/static-web-apps-deploy@v1
      with:
        action: "close"
```

**Purpose:**
- Cleans up staging environments when PR is closed
- Removes preview deployments
- Saves Azure resources

---

## Secrets Management

### Required Secret

**Secret Name:** `AZURE_STATIC_WEB_APPS_API_TOKEN`

**How it's set:**
- Automatically created by Azure during setup
- Stored in GitHub repository secrets
- Used by workflow to authenticate with Azure

### Viewing Secrets (GitHub)

1. Go to repository on GitHub
2. Click "Settings" tab
3. Click "Secrets and variables" → "Actions"
4. See `AZURE_STATIC_WEB_APPS_API_TOKEN` listed

**Security Notes:**
- ✅ Never commit secrets to code
- ✅ Secret is encrypted by GitHub
- ✅ Only accessible to workflows
- ✅ Rotate token if compromised

---

## Deployment Workflow

### Normal Push Workflow

```bash
# 1. Make changes locally
# Edit files in your code editor

# 2. Stage changes
git add .

# 3. Commit with descriptive message
git commit -m "Update: Enhanced skills section animations"

# 4. Push to GitHub
git push origin main

# 5. Automatic deployment triggered
# GitHub Actions runs workflow
# Site updates in 2-3 minutes
```

### Deployment Timeline

| Time | Event |
|------|-------|
| 0:00 | Push to GitHub |
| 0:01 | Workflow triggered |
| 0:05 | Code checkout complete |
| 0:10 | Files uploaded to Azure |
| 2:30 | Deployment complete ✅ |
| 2:31 | Live site updated |

---

## Pull Request Workflow (Preview Environments)

### Creating PR with Preview

```bash
# 1. Create feature branch
git checkout -b feature/update-skills

# 2. Make changes
# Edit files

# 3. Commit changes
git commit -m "Add new skill cards"

# 4. Push branch
git push origin feature/update-skills

# 5. Create Pull Request on GitHub
# GitHub Actions creates staging environment

# 6. Preview URL appears in PR comments
# Example: https://aishwarya-portfolio-123-preview.azurestaticapps.net
```

### Preview Environment Benefits

- ✅ Test changes before merging
- ✅ Share with stakeholders for review
- ✅ Isolated from production
- ✅ Automatic cleanup on PR close

---

## Monitoring and Logs

### GitHub Actions Logs

**View Workflow Runs:**
1. Go to repository on GitHub
2. Click "Actions" tab
3. See list of workflow runs
4. Click any run to view details

**Log Information:**
- Checkout step output
- Deployment progress
- Error messages (if any)
- Deployment URL

### Azure Portal Monitoring

**View Deployments:**
1. Go to Azure Portal
2. Navigate to your Static Web App
3. Click "Deployments" in sidebar
4. See deployment history

**Information Shown:**
- Deployment status (Success/Failed)
- Commit SHA
- Branch name
- Deployment time
- Live URL

---

## Troubleshooting

### Issue 1: Deployment Fails

**Symptoms:**
- Red X in GitHub Actions
- Site not updating

**Solutions:**

1. **Check workflow logs**
   ```
   Repository → Actions → Failed run → View logs
   ```

2. **Verify secret exists**
   ```
   Settings → Secrets → AZURE_STATIC_WEB_APPS_API_TOKEN
   ```

3. **Regenerate token**
   - Azure Portal → Static Web App → Manage deployment token
   - Copy new token
   - Update GitHub secret

### Issue 2: Site Not Loading

**Symptoms:**
- 404 error
- Blank page

**Solutions:**

1. **Check index.html exists in root**
   ```bash
   ls -la index.html
   ```

2. **Verify app_location in workflow**
   ```yaml
   app_location: "/"  # Should be root
   ```

3. **Check Azure deployment logs**
   - Azure Portal → Static Web App → Deployments

### Issue 3: Changes Not Reflecting

**Symptoms:**
- Pushed code but site unchanged

**Solutions:**

1. **Clear browser cache**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

2. **Verify workflow ran**
   - GitHub → Actions → Check latest run

3. **Wait for deployment**
   - Can take 2-5 minutes

---

## Continuous Deployment Best Practices

### 1. Commit Messages

**Good:**
```bash
git commit -m "Update: Enhanced skills section with premium animations"
git commit -m "Fix: Certification cards uniform formatting"
git commit -m "Add: New project card for GenAI chatbot"
```

**Bad:**
```bash
git commit -m "updates"
git commit -m "fix"
git commit -m "changes"
```

### 2. Branch Strategy

**Main Branch:**
- Always production-ready
- Protected with branch rules
- Requires PR for changes

**Feature Branches:**
```bash
git checkout -b feature/new-skill-cards
git checkout -b fix/sidebar-toggle
git checkout -b update/certifications
```

### 3. Testing Before Push

**Local Testing:**
```bash
# Start local server
python -m http.server 8000

# Open browser
# Test all pages
# Verify animations
# Check responsiveness
```

**Only push when:**
- ✅ All pages load correctly
- ✅ No console errors
- ✅ Responsive on mobile/tablet/desktop
- ✅ Hover effects working

---

## Custom Domain Setup (Optional)

### Add Custom Domain to Azure

1. **Purchase domain** (e.g., from GoDaddy, Namecheap)

2. **Azure Portal Configuration:**
   - Go to Static Web App
   - Click "Custom domains"
   - Click "+ Add"
   - Enter domain: `www.aishwaryaswamy.com`
   - Follow validation steps

3. **DNS Configuration:**

   **CNAME Record:**
   ```
   Type: CNAME
   Name: www
   Value: aishwarya-portfolio-abc123.azurestaticapps.net
   TTL: 3600
   ```

4. **SSL Certificate:**
   - Azure auto-generates free SSL certificate
   - HTTPS enforced automatically

---

## Performance Optimization

### Current Setup
- ✅ Static files only (fast load)
- ✅ Azure CDN (global distribution)
- ✅ Font Awesome from CDN
- ✅ No build process required

### Further Optimizations

1. **Image Optimization:**
   ```bash
   # Compress profile.jpg
   # Recommended: TinyPNG or ImageOptim
   ```

2. **Enable Caching:**
   - Configure in `staticwebapp.config.json`
   ```json
   {
     "globalHeaders": {
       "cache-control": "public, max-age=31536000"
     }
   }
   ```

3. **Minify CSS/JS (Optional):**
   ```bash
   # If you add build step later
   npm install -g clean-css-cli
   cleancss -o styles.min.css styles.css
   ```

---

## Cost Breakdown

### Free Tier (Current Setup)

| Resource | Limit | Cost |
|----------|-------|------|
| Bandwidth | 100 GB/month | Free |
| Storage | 0.5 GB | Free |
| Custom domains | Unlimited | Free |
| SSL certificates | Auto-generated | Free |
| GitHub Actions | 2,000 minutes/month | Free |

**Total Monthly Cost: $0** ✅

### Standard Tier (If Needed Later)

| Feature | Limit | Cost |
|---------|-------|------|
| Bandwidth | 100 GB + $0.20/GB | ~$9/month |
| Build time | Unlimited | Included |
| Custom domains | Unlimited | Included |

---

## Security Considerations

### 1. Repository Security
- ✅ No secrets in code
- ✅ `.gitignore` configured
- ✅ Environment variables via GitHub Secrets

### 2. Azure Security
- ✅ HTTPS enforced
- ✅ Deployment token encrypted
- ✅ No exposed API keys

### 3. Content Security
```json
// staticwebapp.config.json
{
  "globalHeaders": {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-XSS-Protection": "1; mode=block"
  }
}
```

---

## Rollback Strategy

### Rollback to Previous Version

**Method 1: Via Git**
```bash
# Find commit to rollback to
git log --oneline

# Revert to specific commit
git revert <commit-hash>
git push origin main

# Deployment auto-triggers with old code
```

**Method 2: Via Azure Portal**
1. Go to Static Web App
2. Click "Deployments"
3. Find previous successful deployment
4. Click "Redeploy"

---

## Monitoring & Analytics

### Add Google Analytics

**1. Get Analytics ID**
- Create account at https://analytics.google.com
- Get tracking ID: `G-XXXXXXXXXX`

**2. Add to all HTML pages**
```html
<head>
    <!-- Existing head content -->

    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXXXXX');
    </script>
</head>
```

**3. Commit and push**
```bash
git add .
git commit -m "Add: Google Analytics tracking"
git push origin main
```

---

## Backup Strategy

### Automated Backups

**GitHub = Backup System**
- Every commit is a backup
- Full version history
- Can restore any previous version

**Manual Backup:**
```bash
# Clone repository to backup location
git clone https://github.com/YOUR_USERNAME/portfolio-website.git backup-portfolio

# Or create zip archive
git archive --format=zip --output=portfolio-backup.zip HEAD
```

---

## Summary - Complete CI/CD Stack

```
┌──────────────────────────────────────────────────┐
│  LOCAL DEVELOPMENT                               │
│  • VS Code / Code Editor                         │
│  • Git version control                           │
│  • Python http.server (testing)                  │
└────────────┬─────────────────────────────────────┘
             │
             │ git push
             ▼
┌──────────────────────────────────────────────────┐
│  GITHUB REPOSITORY                               │
│  • Version control                               │
│  • Code hosting                                  │
│  • Secrets management                            │
│  • Actions (CI/CD runner)                        │
└────────────┬─────────────────────────────────────┘
             │
             │ Triggers workflow
             ▼
┌──────────────────────────────────────────────────┐
│  GITHUB ACTIONS WORKFLOW                         │
│  • Checkout code                                 │
│  • Run on ubuntu-latest                          │
│  • Deploy to Azure                               │
│  • Create PR previews                            │
└────────────┬─────────────────────────────────────┘
             │
             │ Deploy files
             ▼
┌──────────────────────────────────────────────────┐
│  AZURE STATIC WEB APPS                           │
│  • Global CDN                                    │
│  • HTTPS enforced                                │
│  • Auto-scaling                                  │
│  • Custom domains                                │
│  • Free SSL certificates                         │
└────────────┬─────────────────────────────────────┘
             │
             │ Serve content
             ▼
┌──────────────────────────────────────────────────┐
│  END USERS                                       │
│  • Fast load times (CDN)                         │
│  • Secure connection (HTTPS)                     │
│  • Responsive design (mobile/tablet/desktop)     │
│  • Premium UI experience                         │
└──────────────────────────────────────────────────┘
```

---

## Quick Reference Commands

### Essential Git Commands
```bash
# Check status
git status

# Stage all changes
git add .

# Commit with message
git commit -m "Your message here"

# Push to GitHub (triggers deployment)
git push origin main

# View commit history
git log --oneline

# Create new branch
git checkout -b feature/branch-name

# Switch to main branch
git checkout main

# Pull latest changes
git pull origin main
```

### Deployment Commands
```bash
# Full deployment workflow
git add .
git commit -m "Update: UI enhancements"
git push origin main

# Check deployment status
# Go to: https://github.com/YOUR_USERNAME/portfolio-website/actions
```

---

## Support and Resources

### Documentation Links
- **GitHub Actions**: https://docs.github.com/en/actions
- **Azure Static Web Apps**: https://docs.microsoft.com/en-us/azure/static-web-apps/
- **Git Documentation**: https://git-scm.com/doc

### Useful Tools
- **GitHub Desktop**: https://desktop.github.com/
- **VS Code**: https://code.visualstudio.com/
- **Azure Portal**: https://portal.azure.com

---

## Conclusion

Your portfolio website now has a **fully automated CI/CD pipeline**:

✅ **Continuous Integration**: Every push triggers automated workflow
✅ **Continuous Deployment**: Code automatically deployed to Azure
✅ **Preview Environments**: Test changes before merging
✅ **Zero Downtime**: Seamless updates without service interruption
✅ **Free Hosting**: No hosting costs with Azure Free Tier
✅ **Global CDN**: Fast load times worldwide
✅ **HTTPS Security**: Encrypted connections by default
✅ **Version Control**: Full Git history for rollbacks

**Next Steps:**
1. Push your code to GitHub
2. Create Azure Static Web App
3. Watch your site go live automatically!

---

**Document Version**: 1.0
**Last Updated**: 2025-10-19
**Author**: Portfolio Website CI/CD Team
