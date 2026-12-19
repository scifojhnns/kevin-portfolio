# Kevin's Data Analyst Portfolio
Static site (HTML, CSS, JS). All content lives in `projects.js`.
Preview: open `index.html`, or run `npx serve .`
Deploy: see the step-by-step guide given in chat. Short version:
1. `bash scripts/00-check-tools.sh`
2. `bash scripts/01-setup-github.sh kevin-portfolio public`
3. `bash scripts/02-deploy-vercel.sh --prod`
Update later: edit `projects.js`, then `bash scripts/03-update.sh "message"`.
Add a project: `node scripts/add-project.js`
Windows: run the `.sh` files in Git Bash.
