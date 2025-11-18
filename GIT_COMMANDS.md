# Git Commands to Commit and Push

## If repository is not initialized:
```bash
git init
git add .
git commit -m "Initial commit: LMS project setup with Sanity CMS"
```

## If repository is already initialized:
```bash
# Check status
git status

# Stage all changes
git add .

# Commit with message
git commit -m "Update: Add Sanity CMS integration and fix dark mode"

# Add remote (if not already added)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

## If you need to set up a new GitHub repository:
1. Go to https://github.com/new
2. Create a new repository
3. Copy the repository URL
4. Use the commands above with your repository URL

