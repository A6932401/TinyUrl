# TinyUrlApp — Angular Frontend

The Angular 19 client for **TinyUrlApp** — a production-grade URL shortener. This SPA communicates with the [TinyUrlApp .NET 8 API](../TinyUrlApp/README.md), handles all HTTP concerns through a centralised service layer, intercepts errors globally, and reads its API base URL from a generated `appsettings.json` injected at deployment time via GitHub Secrets.

## Prerequisites

| Tool | Version | Download |
|---|---|---|
| Node.js | 20 LTS+ | https://nodejs.org |
| npm | 10+ | Bundled with Node.js |
| Angular CLI | 19 | `npm install -g @angular/cli@19` |
| Git | Latest | https://git-scm.com |

Verify your setup:

```bash
node  --version   # v20.x.x
npm   --version   # 10.x.x
ng    --version   # Angular CLI: 19.x.x
```

---

## Getting Started — Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/A6932401/TinyUrl.git
cd TinyUrl
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Configure the API URL

The app reads its API base URL from `src/appsettings.json` at runtime via `AppInitService`. This file is **generated automatically during deployment** (see [Deployment](#deployment--github-actions--github-secrets)) and is **not committed to source control**.

For local development, create the file manually:

```bash
# From the project root (TinyUrlApp.Angular/)
touch src/assets/appsettings.json
```

Paste the following, pointing at your locally running .NET API:

```json
{
  "apiUrl": "https://localhost:7092/api/"
}
```

```json
"assets": [
  "src/assets",
  "src/appsettings.json"
]
```

---

### 4. Run the Development Server

```bash
ng serve
```

The app will be available at:

```
http://localhost:4200
```

---
### 5. Build for Production & Deploy via CI/CD → Azure Static Web Apps
---

## Project Structure

```
TinyUrl/
├── src/
│   ├── app/
│   │   ├── interceptor/
│   │   │   └── error-interceptor.ts
│   │   ├── presentation/
│   │   │   └── tiny-url/
│   │   │       ├── tiny-url.component.ts
│   │   │       ├── tiny-url.component.html
│   │   │       └── tiny-url.component.scss
│   │   ├── service/
│   │   │   ├── app-init.service.ts
│   │   │   ├── http.service.ts
│   │   │   ├── notification.service.ts
│   │   │   └── tinyurl.service.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   └── app.config.ts
│   ├── appsettings.json          ← generated at deploy / created manually for local dev
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Deployment — GitHub Actions & GitHub Secrets

The `apiBaseUrl` is stored as a **GitHub Secret** and injected into `appsettings.json` at build time in the GitHub Actions workflow. This means the Angular source code never contains environment-specific URLs, and no manual file editing is needed between environments.

### GitHub Secret

| Secret Name | Example Value |
|---|---|
| `API_BASE_URL` | `https://example-api.azurewebsites.net` |

Add it in your repository under **Settings → Secrets and variables → Actions → New repository secret**.
