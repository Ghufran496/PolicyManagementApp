# Policy Management Full‑Stack App (ASP.NET Core 6 + Angular 19)

A full‑stack CRUD application for managing insurance policies. The backend is an ASP.NET Core 6 Web API, and the frontend is an Angular 19 SPA. It demonstrates a typical enterprise setup: API + SPA, typed models, service/repository pattern, and CORS‑enabled cross‑origin communication during development.

## Tech Stack
- Backend: ASP.NET Core 6 (`FullStackTest/`)
- Frontend: Angular 19 (`FullStackTest/ClientApp/`)
- Language: C#, TypeScript

## What the app does
- Lists existing policies
- Creates new policies
- Updates existing policies by policy number
- Deletes policies

The UI has routes to view, add, and edit policies. The API exposes endpoints under `api/Policy`.

## Prerequisites
- .NET 6 SDK
- Node.js (Recommended: v18.19+ / v20.11+ / v22+ for Angular 19)
- Visual Studio 2022 (optional but recommended) or VS Code

## Quick start

### Option A: Visual Studio 2022 (one‑click F5)
1. Open `FullStackTest.sln`.
2. Press F5. Visual Studio will:
   - Restore npm packages for the Angular app via SpaProxy
   - Start Angular dev server on `https://localhost:44439`
   - Host the ASP.NET Core API on `https://localhost:7121`
3. The SPA will open automatically. The app calls the API at `https://localhost:7121/api/Policy/`.

### Option B: CLI (run API and SPA separately)
1. Start the API:
   ```bash
   # from FullStackTest/
   dotnet restore
   dotnet run
   # API will listen at https://localhost:7121 (see Properties/launchSettings.json)
   ```
2. Start the Angular app in another terminal:
   ```bash
   # from FullStackTest/ClientApp/
   npm install
   npm start
   # Angular dev server runs at https://localhost:44439
   ```

CORS is configured as `AllowAll` in `Program.cs`, so cross‑origin calls from the dev server to the API work out of the box.

## API overview
Base URL during development: `https://localhost:7121/api/Policy/`

Endpoints implemented in `Controllers/PolicyController.cs`:
- GET `Get`
  - Returns an ordered list of all policies
- POST `Create`
  - Body: `Policy` JSON
  - 409 if a policy with the same `PolicyNumber` already exists
  - Returns the updated list
- PUT `Update?id={policyNumber}`
  - Body: `Policy` JSON; 400 if body `PolicyNumber` mismatches `id`
  - 404 if not found; returns the updated list on success
- DELETE `Delete?id={policyNumber}`
  - 404 if not found; returns the updated list on success

Sample `Policy` payload:
```json
{
  "PolicyNumber": 123456,
  "PolicyHolder": {
    "Name": "Jane Doe",
    "Age": 45,
    "Gender": 0
  }
}
```
Notes:
- `Gender`: 0 = Male, 1 = Female (see `Data/Gender.cs`)
- Data store is in‑memory (`Data/PolicyRepository.cs`) seeded with sample items

## Frontend overview
- Routes (`ClientApp/src/app/app-routing.module.ts`):
  - `/view` (default) — view policies
  - `/add` — add a policy
  - `/edit` — edit a policy
- Services:
  - `common/services/http.service.ts` — HTTP calls to API using `environment.apiUrl` and `apiFragment`
  - `common/services/policy.service.ts` — app-facing service + client-side datastore updates
  - `common/services/datastore.service.ts` — holds policy list in memory for the SPA
- Environment (`ClientApp/src/environments/environment.ts`):
  - `apiUrl: "https://localhost:7121/"`
  - `apiFragment: "api/Policy/"`

## Project structure
```
FullStackTestAngular/
├─ FullStackTest/                         # ASP.NET Core 6 project
│  ├─ Controllers/PolicyController.cs     # API endpoints (Get/Create/Update/Delete)
│  ├─ Data/                               # Models & repository
│  │  ├─ Policy.cs, PolicyHolder.cs, Gender.cs
│  │  └─ PolicyRepository.cs (in‑memory store)
│  ├─ Properties/launchSettings.json      # Dev ports (HTTPS 7121 by default)
│  ├─ Program.cs                          # DI, CORS, routing
│  └─ ClientApp/                          # Angular 19 SPA
│     ├─ src/app/pages/{view,add,edit}-policy/
│     ├─ src/app/common/services/*.ts
│     ├─ src/app/common/models/policy.model.ts
│     └─ package.json, angular.json, etc.
└─ FullStackTest.sln
```

## Build & production
- The `.csproj` includes targets to build the SPA during publish:
  - Restores npm packages and runs `npm run build -- --prod`
  - Outputs compiled assets into `wwwroot/`
- For a production build of the SPA only:
  ```bash
  # from ClientApp/
  npm run build
  ```

## Notes
- Initial seed data is defined in `Data/PolicyRepository.cs`.
- If SSL certs are missing for the Angular dev server, the `prestart` script (`aspnetcore-https.js`) will help generate them on first run.
