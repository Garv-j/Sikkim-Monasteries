# GitHub Pages Setup Instructions

## Step 1: Enable GitHub Pages in Repository Settings

1. Go to: https://github.com/Garv-j/Sikkim-Monasteries/settings/pages
2. Under "Source", select **"GitHub Actions"** (NOT "Deploy from a branch")
3. Click **Save**

## Step 2: Check Workflow Status

1. Go to: https://github.com/Garv-j/Sikkim-Monasteries/actions
2. You should see a workflow run (it may be running or completed)
3. If it failed, click on it to see the error

## Step 3: Verify Repository is Public

GitHub Pages requires public repositories (for free accounts):
1. Go to: https://github.com/Garv-j/Sikkim-Monasteries/settings
2. Scroll to "Danger Zone"
3. Make sure the repository is **Public**

## Step 4: Wait for Deployment

After enabling GitHub Pages:
- First deployment takes 2-5 minutes
- Check the Actions tab for progress
- Once complete, your site will be at: **https://garv-j.github.io/Sikkim-Monasteries/**

## Troubleshooting

If you still see 404:
1. Check the Actions tab - did the workflow run successfully?
2. Make sure you selected "GitHub Actions" as the source (not a branch)
3. Ensure the repository is public
4. Wait a few more minutes and try again

