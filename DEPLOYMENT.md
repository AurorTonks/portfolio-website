# Azure Deployment Guide for Portfolio Website

This guide provides step-by-step instructions for deploying your portfolio website to Azure.

## Prerequisites

1. Azure account (create one at https://azure.microsoft.com/free/)
2. Azure CLI installed (https://docs.microsoft.com/en-us/cli/azure/install-azure-cli)
3. Git installed on your machine

## Deployment Options

### Option 1: Azure Static Web Apps (Recommended)

Azure Static Web Apps is perfect for static websites and offers:
- Free tier available
- Automatic HTTPS
- Custom domains
- Global CDN distribution

#### Steps:

1. **Login to Azure CLI**
   ```bash
   az login
   ```

2. **Create a Resource Group**
   ```bash
   az group create --name portfolio-rg --location eastus
   ```

3. **Create Static Web App**
   ```bash
   az staticwebapp create \
     --name aishwarya-portfolio \
     --resource-group portfolio-rg \
     --source . \
     --location eastus2 \
     --branch main \
     --app-location "/" \
     --output-location "."
   ```

4. **Deploy using Azure Static Web Apps CLI**

   First, install the SWA CLI:
   ```bash
   npm install -g @azure/static-web-apps-cli
   ```

   Then deploy:
   ```bash
   cd portfolio-website
   swa deploy --app-location . --deployment-token <YOUR_DEPLOYMENT_TOKEN>
   ```

   You can find your deployment token in the Azure Portal under your Static Web App resource.

#### Alternative: Deploy via Azure Portal

1. Go to Azure Portal (https://portal.azure.com)
2. Click "Create a resource"
3. Search for "Static Web App"
4. Click "Create"
5. Fill in the details:
   - **Subscription**: Your Azure subscription
   - **Resource Group**: Create new or use existing
   - **Name**: aishwarya-portfolio
   - **Plan Type**: Free
   - **Region**: Choose closest to your target audience
   - **Source**: Other (for manual deployment)
6. Click "Review + Create" then "Create"
7. Once created, go to the resource and note the deployment URL
8. Upload your files using Azure Storage Explorer or Azure CLI

### Option 2: Azure App Service

Azure App Service offers more features but may require a paid tier.

#### Steps:

1. **Login to Azure CLI**
   ```bash
   az login
   ```

2. **Create a Resource Group**
   ```bash
   az group create --name portfolio-rg --location eastus
   ```

3. **Create an App Service Plan**
   ```bash
   az appservice plan create \
     --name portfolio-plan \
     --resource-group portfolio-rg \
     --sku F1 \
     --is-linux
   ```

4. **Create a Web App**
   ```bash
   az webapp create \
     --name aishwarya-portfolio \
     --resource-group portfolio-rg \
     --plan portfolio-plan \
     --runtime "NODE|18-lts"
   ```

5. **Deploy using Azure CLI**
   ```bash
   cd portfolio-website
   az webapp up \
     --name aishwarya-portfolio \
     --resource-group portfolio-rg \
     --html
   ```

### Option 3: Azure Blob Storage (Static Website Hosting)

Most cost-effective option for static sites.

#### Steps:

1. **Create a Storage Account**
   ```bash
   az storage account create \
     --name aishwaryaportfolio \
     --resource-group portfolio-rg \
     --location eastus \
     --sku Standard_LRS \
     --kind StorageV2
   ```

2. **Enable Static Website Hosting**
   ```bash
   az storage blob service-properties update \
     --account-name aishwaryaportfolio \
     --static-website \
     --404-document index.html \
     --index-document index.html
   ```

3. **Upload Files**
   ```bash
   az storage blob upload-batch \
     --account-name aishwaryaportfolio \
     --source ./portfolio-website \
     --destination '$web'
   ```

4. **Get the Website URL**
   ```bash
   az storage account show \
     --name aishwaryaportfolio \
     --resource-group portfolio-rg \
     --query "primaryEndpoints.web" \
     --output tsv
   ```

## Custom Domain Configuration

### For Azure Static Web Apps:

1. Go to your Static Web App in Azure Portal
2. Navigate to "Custom domains"
3. Click "Add"
4. Follow the instructions to add your custom domain
5. Azure will provide CNAME records to add to your DNS provider

### For Azure Storage:

1. Go to your Storage Account in Azure Portal
2. Navigate to "Static website"
3. Configure custom domain by adding a CNAME record pointing to your blob endpoint
4. For HTTPS, use Azure CDN

## Environment Variables (If Needed)

If you need to add environment variables or API keys:

1. Go to your resource in Azure Portal
2. Navigate to "Configuration" or "Environment variables"
3. Add your variables
4. Restart the service

## CI/CD with GitHub Actions (Optional but Recommended)

Azure Static Web Apps automatically sets up GitHub Actions when connected to a repository.

1. Push your code to GitHub
2. When creating Static Web App, choose GitHub as source
3. Azure will automatically create a workflow file in `.github/workflows/`
4. Every push to main branch will trigger automatic deployment

## Monitoring and Analytics

1. Enable Application Insights in Azure Portal
2. Add the instrumentation key to your website
3. Monitor traffic, performance, and errors

## Cost Optimization

- **Free Tier**: Azure Static Web Apps offers a generous free tier
- **Storage**: Blob storage is extremely cost-effective
- **CDN**: Consider Azure CDN for global performance
- **Clean Up**: Delete unused resources to avoid charges

## Useful Commands

### Check Deployment Status
```bash
az staticwebapp show --name aishwarya-portfolio --resource-group portfolio-rg
```

### View Logs
```bash
az webapp log tail --name aishwarya-portfolio --resource-group portfolio-rg
```

### Update Configuration
```bash
az webapp config set --name aishwarya-portfolio --resource-group portfolio-rg --startup-file "index.html"
```

## Troubleshooting

### Site Not Loading
- Check if index.html is in the root directory
- Verify deployment logs in Azure Portal
- Ensure all file paths are correct (case-sensitive)

### Custom Domain Issues
- Verify CNAME records are properly configured
- Wait for DNS propagation (up to 48 hours)
- Check SSL certificate status

### Performance Issues
- Enable CDN for faster global delivery
- Optimize images and assets
- Enable caching in web.config

## Support and Resources

- Azure Documentation: https://docs.microsoft.com/azure
- Azure Static Web Apps Docs: https://docs.microsoft.com/azure/static-web-apps/
- Azure Support: https://azure.microsoft.com/support/
- Community Forums: https://docs.microsoft.com/answers/

## Next Steps

1. Set up custom domain (optional)
2. Configure SSL certificate (automatic with Static Web Apps)
3. Set up monitoring and analytics
4. Implement CI/CD pipeline
5. Add SEO optimization
6. Configure CDN for better performance

---

**Your portfolio website is now ready to deploy to Azure!**

For the simplest deployment, I recommend **Azure Static Web Apps** with the free tier.
