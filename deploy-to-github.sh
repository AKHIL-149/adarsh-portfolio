#!/bin/bash

# GitHub Pages Deployment Script for Adarsh Kandoth Portfolio
# This script automates the process of deploying your portfolio to GitHub Pages

echo "╔══════════════════════════════════════════════════════════════╗"
echo "║         GitHub Pages Deployment - Adarsh Portfolio           ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}✗ Git is not installed. Please install Git first.${NC}"
    echo "  Download from: https://git-scm.com/downloads"
    exit 1
fi

echo -e "${GREEN}✓ Git is installed${NC}"
echo ""

# Check if already a git repository
if [ -d ".git" ]; then
    echo -e "${YELLOW}! Repository already initialized${NC}"
    echo ""
    read -p "Do you want to add changes and push? (y/n): " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add .
        read -p "Enter commit message (or press Enter for default): " commit_msg
        if [ -z "$commit_msg" ]; then
            commit_msg="Update portfolio"
        fi
        git commit -m "$commit_msg"
        git push
        echo -e "${GREEN}✓ Changes pushed successfully!${NC}"
    fi
    exit 0
fi

# Initialize new repository
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Step 1: Initialize Git Repository"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

git init
echo -e "${GREEN}✓ Git repository initialized${NC}"
echo ""

# Add all files
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Step 2: Add Files to Repository"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

git add .
echo -e "${GREEN}✓ All files added${NC}"
echo ""

# Create initial commit
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Step 3: Create Initial Commit"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

git commit -m "Initial commit: Adarsh Kandoth Professional Portfolio

- Modern responsive portfolio website
- 6 featured projects with visualizations
- Professional headshot and resume
- Interactive project modals with PDF downloads
- 12 data visualization charts
- Organized file structure
- Ready for deployment"

echo -e "${GREEN}✓ Initial commit created${NC}"
echo ""

# Get repository URL
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Step 4: Configure GitHub Repository"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Please create a repository on GitHub first:"
echo "1. Go to: https://github.com/new"
echo "2. Repository name: adarsh-portfolio (or your choice)"
echo "3. Set to Public"
echo "4. Do NOT initialize with README, .gitignore, or license"
echo "5. Click 'Create repository'"
echo ""
read -p "Press Enter once you've created the repository..."
echo ""

read -p "Enter your GitHub username: " github_username
read -p "Enter repository name (e.g., adarsh-portfolio): " repo_name

if [ -z "$github_username" ] || [ -z "$repo_name" ]; then
    echo -e "${RED}✗ Username and repository name are required${NC}"
    exit 1
fi

# Add remote and push
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Step 5: Push to GitHub"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

git branch -M main
git remote add origin "https://github.com/$github_username/$repo_name.git"
git push -u origin main

echo ""
echo -e "${GREEN}✓ Repository pushed to GitHub!${NC}"
echo ""

# Instructions for GitHub Pages
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Step 6: Enable GitHub Pages"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "To enable GitHub Pages:"
echo ""
echo "1. Go to: https://github.com/$github_username/$repo_name/settings/pages"
echo "2. Under 'Source', select: main branch"
echo "3. Click 'Save'"
echo "4. Wait a few minutes for deployment"
echo ""
echo "Your portfolio will be live at:"
echo -e "${GREEN}https://$github_username.github.io/$repo_name${NC}"
echo ""

# Custom domain instructions
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Optional: Custom Domain Setup"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "If you have a custom domain:"
echo "1. Rename CNAME.template to CNAME"
echo "2. Add your domain to the CNAME file"
echo "3. Configure DNS settings (see CNAME.template for details)"
echo "4. Commit and push the CNAME file"
echo ""

echo "╔══════════════════════════════════════════════════════════════╗"
echo "║                    Deployment Complete! 🚀                   ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo ""
echo "Next steps:"
echo "1. Enable GitHub Pages in repository settings (see above)"
echo "2. Wait a few minutes for deployment"
echo "3. Visit your live portfolio"
echo "4. Share the URL with recruiters and hiring managers!"
echo ""
