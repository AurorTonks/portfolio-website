@echo off

:: Deployment script for Azure App Service
echo Deploying portfolio website to Azure...

:: Copy files to wwwroot
xcopy /Y /E /I "%DEPLOYMENT_SOURCE%\*" "%DEPLOYMENT_TARGET%\"

echo Deployment completed successfully!
