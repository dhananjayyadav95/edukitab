# Deploy EduCopy Track B to GitHub Pages (Free)

Everything is already configured via [.github/workflows/pages.yml](./.github/workflows/pages.yml) to publish **`prototype-a/track-b-app/`** (including all 64 offline Class 1–12 PDFs, `534 MB` total) straight to a free public URL.

## Quick 3-Step Deploy

### Step 1 — Create an empty repository on GitHub
Go to [github.com/new](https://github.com/new):
- Repository name: `educopy` (or `edupaper`)
- Visibility: **Public** *(free GitHub Pages requires Public on free accounts)*
- Leave **README / .gitignore / license unchecked**
- Click **Create repository**

### Step 2 — Commit and push from this folder
Run inside `d:\Dhananjay_yadav\Projects\edu\edupaper`:

```powershell
git add .
git commit -m "Initial EduCopy Track B app and Nepal Class 1-12 books"
git remote add origin https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
git push -u origin main
```

*(Note: Pushing `534 MB` of PDFs can take a few minutes depending on upload speed. Every file is under GitHub's 100 MB per-file limit, and total size fits inside GitHub Pages' 1 GB limit.)*

### Step 3 — Enable GitHub Pages
1. Open your repo on GitHub → **Settings** → **Pages**
2. Under **Build and deployment → Source**, pick **GitHub Actions**
3. Wait 1–2 minutes for the **Deploy EduCopy Track B to GitHub Pages** workflow under the **Actions** tab to finish green.
4. Your free live link will be:
   `https://<YOUR_USERNAME>.github.io/<REPO_NAME>/`

---

## Faster / Lighter Alternative (App Only, ~35 KB)
If you prefer **not** to upload the `534 MB` of government PDFs publicly (or your upload is slow):
1. Uncomment `# prototype-a/track-b-app/books/` inside [.gitignore](./.gitignore) **before** committing.
2. Push as above — deploys in seconds, and students can still click the live Sikai Chautari / E-Pustakalaya links or load any PDF from their device.
