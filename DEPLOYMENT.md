# Deploy the portfolio from Windows PowerShell

The site is a React frontend built by Vite with Tailwind CSS and Framer Motion. The build produces static HTML, JavaScript, and CSS in `dist`. GitHub and LeetCode are ordinary outbound links. The site has no backend, database, or cross-origin API requests.

Use Node.js 24 and npm. Start in the project folder.

```powershell
Set-Location 'D:\Projects\Portfolio'
node --version
npm.cmd ci
npm.cmd audit
npm.cmd run build
```

`npm ci` installs from the lockfile. The build writes the files you will deploy. If you want to offer a résumé, add the public-ready PDF at `src/resume.pdf` before building.

## Test the production files locally

Run the preview server in one PowerShell window.

```powershell
npm.cmd run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

In a second window, check that the HTML, JavaScript, and CSS load, then open the site.

```powershell
Set-Location 'D:\Projects\Portfolio'
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\deploy\Test-Portfolio.ps1 -Url 'http://127.0.0.1:4173/'
Start-Process 'http://127.0.0.1:4173/'
```

Vite preview serves build output for local checks. The hosting platform and Nginx apply the production security headers. Press Ctrl+C to stop preview.

## Option 1. Netlify Free

Netlify can upload the existing build directly from your PC. It uses the build settings in `netlify.toml` and the response headers in `dist/_headers`.

After approving public deployment, sign in to Netlify and create an empty project on the Free plan **without connecting a Git repository**. Copy the project API ID from project settings. Run the following from the portfolio folder. The final command publishes the site.

```powershell
$siteId = Read-Host 'Paste the Netlify project API ID'
npx.cmd netlify-cli login
npx.cmd netlify-cli deploy --prod --dir=dist --site $siteId
```

[Netlify manual deployments](https://docs.netlify.com/deploy/create-deploys/) and [Free plan limits](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/).

## Option 2. Cloudflare Pages Direct Upload

Cloudflare Pages is another option for an existing Pages setup or a project where Direct Upload is available. It reads the same `dist/_headers` file. After approving public deployment, use your free Cloudflare account. Choose a unique project name and reuse it on later deployments. Run the create command once, then deploy each new build.

```powershell
$projectName = Read-Host 'Enter the Cloudflare Pages project name'
npx.cmd wrangler login
npx.cmd wrangler pages project create $projectName --production-branch main
npx.cmd wrangler pages deploy dist --project-name $projectName --branch main
```

[Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) and [custom headers](https://developers.cloudflare.com/pages/configuration/headers/).

## Option 3. Docker

Use Docker Desktop with Linux containers. The Dockerfile builds the site with Node.js and serves the result with unprivileged Nginx. These commands bind the container to your PC's loopback address.

```powershell
docker build -t sakthi-portfolio:local .
docker run --rm --name sakthi-portfolio -p 127.0.0.1:8080:8080 sakthi-portfolio:local
```

In another PowerShell window, run the header and asset checks.

```powershell
Set-Location 'D:\Projects\Portfolio'
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\deploy\Test-Portfolio.ps1 -Url 'http://127.0.0.1:8080/' -RequireSecurityHeaders
docker inspect --format '{{.State.Health.Status}}' sakthi-portfolio
```

Allow up to 30 seconds for the first Docker health check. For an approved container host, set its upstream to port 8080 and use its HTTPS endpoint or a TLS reverse proxy.

## Verify the hosted site

Use the HTTPS URL printed by your hosting provider.

```powershell
$siteUrl = Read-Host 'Paste the deployed HTTPS URL'
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\deploy\Test-Portfolio.ps1 -Url $siteUrl -RequireSecurityHeaders
Start-Process $siteUrl
```

In the browser, check the mobile menu, project disclosures, GitHub and LeetCode destinations, and the résumé download if a PDF was included. Check DevTools Console for browser errors or policy violations. Backend and database connectivity checks are inapplicable to this site.

## Git and secrets

This workspace currently has no Git repository. If you want local history, run the following. These commands create local metadata and show what Git would include.

```powershell
git init -b main
git status --short --untracked-files=all
git check-ignore .env .env.production .npmrc node_modules/ dist/
```

Keep `package-lock.json` in version control. Review any résumé before committing or deploying it. Use provider login or a provider secret store for deployment credentials. Vite embeds `VITE_*` values in the browser bundle, so use those variables only for public settings. If you add a backend later, keep its credentials on the server and configure CORS there for the exact frontend origins that need access.
