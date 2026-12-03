# Abhijith — Cybersecurity Portfolio

A responsive, monochrome editorial portfolio inspired by the supplied reference screenshots: oversized condensed typography, outlined type, dark project panels, a floating portrait, scroll reveals and a compact navigation.

## Quick start

1. Extract the ZIP.
2. Open `index.html` in a modern browser, or run a local server from this folder:
   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000`.

The site uses plain HTML, CSS and JavaScript. GSAP + ScrollTrigger are loaded from a CDN for scroll-triggered motion. A native `IntersectionObserver` fallback is included.

## Personalise the content

- `assets/profile.webp` — your profile photo (already populated from the photo you supplied).
- `data.js` — update projects, skill groups and credentials. This is the main content-editing file.
- `index.html` — change the name, intro, about copy and contact email.
- `assets/resume.pdf` — add your current resume PDF with this exact filename. The download button points here.
- Replace the project links in `data.js` with the actual repository URLs for each project. The current links point to your GitHub profile because individual repository URLs were not supplied.
- Replace `your.email@example.com` with a public professional email address, or remove the contact button.

## Resume upload behaviour

GitHub Pages is static hosting; it does not provide a server-side upload endpoint or persistent admin dashboard. The resume picker in this demo previews a PDF locally in the visitor's browser only. It does **not** upload or publish the file. To publish a resume, replace `assets/resume.pdf` in the repository and push the change. Do not publish private information such as home address, personal ID numbers or references' contact details.

## Update workflow

1. Edit `data.js` to add, remove or update projects and skills.
2. Replace `assets/resume.pdf` when your resume changes.
3. Replace `assets/profile.webp` if you want a different portrait.
4. Test locally, then commit and push the changes to GitHub.

Example project object:
```js
{
  number: "05",
  title: "YOUR PROJECT",
  type: "VAPT / SECURITY RESEARCH",
  status: "COMPLETED",
  description: "A short, accurate summary of what you built and tested.",
  tags: ["Python", "Nmap", "OWASP"],
  link: "https://github.com/artist198/your-repository",
  linkLabel: "VIEW SOURCE ↗"
}
```

## Publish on GitHub Pages

Your GitHub profile is configured as `https://github.com/artist198`.

### Option A — Upload through GitHub website

1. Create a public repository named `cybersecurity-portfolio` (or another name).
2. Open the repository, choose **Add file → Upload files**.
3. Upload the contents of this folder (make sure `index.html` is at the repository root, not nested inside another folder).
4. Commit the files to the `main` branch.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
7. Select branch **main**, folder **/(root)**, then click **Save**.
8. Wait for the Pages deployment to finish. Your site will normally be available at:
   `https://artist198.github.io/cybersecurity-portfolio/`

### Option B — Git from Windows PowerShell

Install Git, open PowerShell in this extracted folder, then run:
```powershell
git init
git add .
git commit -m "Create cybersecurity portfolio"
git branch -M main
git remote add origin https://github.com/artist198/cybersecurity-portfolio.git
git push -u origin main
```
Then enable Pages using steps 5–7 above.

GitHub's interface and deployment status can take a few minutes to update. Check the **Actions** tab if the site does not publish.

## Design and accessibility notes

- Scroll reveals use GSAP ScrollTrigger with an IntersectionObserver fallback.
- The site respects `prefers-reduced-motion`.
- Navigation collapses on smaller screens.
- Use descriptive project summaries and link only to work you can demonstrate.
- Never publish API keys, passwords, private client reports, exploitable target details or confidential lab data.
- A static site cannot safely store secrets. Do not add credentials or tokens to `data.js`.
- The profile image is displayed in grayscale and returns to colour on hover.

## Useful references

- GitHub Pages publishing: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/


## Content imported from your updated profile README

The portfolio now includes:
- Full programming, development, security-tool and security-concept skill lists.
- Red Team, Blue Team, VAPT, SOC/SIEM, digital-forensics and web-security domains.
- Five project summaries (SOC Dashboard, CyberShield, AgroVision, BiteHub and E-Plastic Waste Analysis).
- Hands-on workflows for Metasploit, Splunk, Wazuh, PortSwigger, OWASP, PwnLab, Android/Frida and Windows/Active Directory labs.
- Learning platform links for PortSwigger, Hack The Box, TryHackMe, Cisco Skills for All and OWASP.
- Certification/training details and verification links where provided.
- GitHub, LinkedIn and email contact links.

Most portfolio content is maintained in `data.js`. Edit that file to update the lists without changing the page layout. Check each credential date, public link and project status before publishing.


## Certificate gallery and resume

The `assets/certificates/` folder contains image previews rendered from the supplied certificate PDFs, plus the supplied Thetechnique Academy workshop certificate image:
- Certified LLM Security Expert (CLLMSE) — Red Team Leaders
- Certified Cybersecurity Educator Professional (CCEP) — Red Team Leaders
- Certified Cybersecurity Foundations (CORE) — Hackviser
- Ethical Hacking — NPTEL / IIT Kharagpur
- Cyber Security (2 Hours Workshop) — Thetechnique Academy

The certificates appear in the animated Certificates section. Select a certificate image to open the large preview. PDF and verification links are included where available. The duplicate Hackviser PDF was included only once. The supplied ATS-friendly resume is installed at `assets/resume.pdf`.

To add or change certificate cards, edit the `certificates` array in `data.js` and place the matching image/PDF in `assets/certificates/`.


## Latest resume and preview

`assets/resume.pdf` is the latest resume supplied by the owner. `assets/resume-preview.png` is a rendered first-page image used in the portfolio's Resume section. Visitors can open the full PDF or download it from the preview panel.


## Latest layout changes
- Removed the number-guessing game section and its JavaScript.
- Removed the obsolete local resume upload placeholder.
- Kept the actual resume image preview, PDF preview and download actions.
- Added a dedicated image-first certificate gallery with enlarged previews and issuer links.
- Kept the Skills and Security Domains sections and added them to the main navigation.
- Added a Preview Resume button in the hero section.
- Tightened the profile image crop slightly while keeping the face visible.


## Certificate gallery fix (December 2026)
The certificate gallery now includes five visual certificate cards:
1. Certified LLM Security Expert (CLLMSE) — Red Team Leaders.
2. Certified Cybersecurity Educator Professional (CCEP) — Red Team Leaders.
3. Certified Cybersecurity Foundations (CORE) — Hackviser.
4. Ethical Hacking — NPTEL / IIT Kharagpur.
5. Cyber Security Workshop — Thetechnique Academy.

Each PDF certificate has a rendered PNG preview and an Open PDF action. The workshop certificate is displayed from the supplied image. The gallery JavaScript was made null-safe so absent optional lab/platform containers cannot stop certificate rendering.
