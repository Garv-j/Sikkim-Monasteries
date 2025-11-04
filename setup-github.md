# Setup Instructions for GitHub Repository

## Step 1: Install Git (if not already installed)
1. Download Git from: https://git-scm.com/download/win
2. Install Git with default settings
3. Restart your terminal/PowerShell after installation

## Step 2: Run these commands in PowerShell

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Sikkim Monasteries website with beautiful images"

# Add remote repository
git remote add origin https://github.com/Garv-j/Sikkim-Monasteries.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub (you'll be prompted for credentials)
git push -u origin main
```

## Alternative: If you prefer using GitHub Desktop
1. Download GitHub Desktop from: https://desktop.github.com/
2. Sign in with your GitHub account
3. Click "File" > "Add Local Repository"
4. Select this folder
5. Click "Publish repository" and choose the repository

## Note:
- You may need to authenticate with GitHub (use Personal Access Token if 2FA is enabled)
- Make sure the repository at https://github.com/Garv-j/Sikkim-Monasteries.git exists and is empty

