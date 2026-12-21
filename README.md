# Aesterial Impact Protocol

Open infrastructure for verifiable funding agreements on **Stellar Soroban**. Aesterial combines a Next.js dashboard, Freighter wallet integration, on-chain milestone management, and off-chain agreement indexing.

- **Active repo:** [`github.com/QueridaEugenia/aesterial`](https://github.com/QueridaEugenia/aesterial)
- **Upstream origin (historical):** [`github.com/Fernandofarfan/ong-pulso`](https://github.com/Fernandofarfan/ong-pulso)
- **Live demo (Stellar Testnet):** https://aesterial.org/
- **Dashboard:** https://aesterial.org/dashboard
- **Release:** v1.0.0 (Stellar Ship It Mission 10)

### Try the published version

- Open https://aesterial.org/ to visit the institutional landing page.
- Open https://aesterial.org/dashboard to access the dashboard.

## Screenshots

### Dashboard

![Aesterial Dashboard](docs/screenshots/dashboard.png)

### Funding Agreements

![Funding Agreements](docs/screenshots/funding-agreements.png)

This repository contains:

- A **Soroban smart contract** (`funding-agreement`) for agreement lifecycle and milestones
- A **Next.js frontend** for operators, funders, and grantees
- **Makefile** automation for build, deploy, and CLI interaction
- **MongoDB** off-chain index for deployed agreement contract IDs and metadata

---

## Table of contents

- [Overview](#overview)
- [Release v1.0.0](#release-v100)
- [Architecture](#architecture)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Project structure](#project-structure)
- [Environment setup](#environment-setup)
- [Smart contract (CLI)](#smart-contract-cli)
- [Frontend](#frontend)
- [End-to-end workflow](#end-to-end-workflow)
- [API routes](#api-routes)
- [Documentation](#documentation)
- [Security notes](#security-notes)
- [Troubleshooting](#troubleshooting)

---

## Release v1.0.0

**v1.0.0** is the Stellar Ship It Mission 10 (Launch) release of Aesterial Impact Protocol. It provides a public **Stellar Testnet** demo of the Funding Agreement lifecycle.

The demo showcases the core flow: creating and deploying funding agreements, managing milestones, submitting and reviewing progress, and tracking agreement activity through a web dashboard.

- **Landing page:** https://aesterial.org/
- **Dashboard:** https://aesterial.org/dashboard

This release has not undergone an independent security audit and operates on Stellar Testnet, using test XLM rather than real-value assets.

The contract manages agreement state, roles, permissions, and milestone transitions on-chain. Native XLM payments are handled separately through Stellar transactions; they are not automatically triggered by milestone approval, and the contract does not custody funds.

## Overview

**Aesterial Impact Protocol** models grant-style funding as on-chain **Funding Agreements**:

- Each agreement has roles: **Factory**, **Funder**, **Grantee**, **Arbiter**
- Work is split into **milestones** with amounts and metadata URIs
- The contract manages **state**, **permissions**, and **events**
- Payments are sent as native **XLM** to the grantee (not inside the contract)
- Agreement instances are **indexed in MongoDB** for discovery in the UI

The contract follows the interface in [`SCOPE.md`](SCOPE.md) and the storage layout in [`STORAGE.md`](STORAGE.md).

---


## Architecture

```mermaid
flowchart LR
  subgraph client [Browser]
    UI[Next.js Dashboard]
    FW[Freighter Wallet]
    LS[(Browser localStorage)]
  end

  subgraph app [Next.js Application]
    API["/api/agreements"]
    DEPLOY["/api/agreements/deploy"]
    STATUS["/api/status"]
    IDX[Agreement Index Service]
    SDK[Stellar SDK]
    CLI[Stellar CLI fallback]
    DB[(MongoDB)]
    FILE[(Local JSON file)]
  end

  subgraph stellar [Stellar Testnet]
    RPC[Soroban RPC]
    CONTRACT[Funding Agreement Contract]
    HORIZON[Horizon API]
  end

  UI --> IDX
  IDX --> API
  IDX --> DEPLOY
  IDX --> STATUS
  IDX <--> LS

  API --> DB
  API --> FILE
  DEPLOY --> SDK
  SDK -. fallback .-> CLI
  SDK --> RPC
  CLI --> CONTRACT
  RPC --> CONTRACT

  UI <--> FW
  FW -->|sign transactions| RPC
  UI -->|XLM donations| HORIZON

  classDef client fill:#172554,stroke:#60a5fa,color:#fff
  classDef server fill:#27272a,stroke:#a1a1aa,color:#fff
  classDef chain fill:#422006,stroke:#f59e0b,color:#fff

  class UI,FW,LS client
  class API,DEPLOY,STATUS,IDX,SDK,CLI,DB,FILE server
  class RPC,CONTRACT,HORIZON chain
```

| Layer | Responsibility |
|--------|----------------|
| **Soroban contract** | Agreement lifecycle, milestone states, roles, permissions, and events |
| **Frontend** | Dashboard, wallet integration, agreement management, and XLM donations |
| **Agreement index** | Off-chain metadata and contract discovery, using MongoDB or a local JSON fallback |
| **Browser storage** | Local agreement copies and recent on-chain state for recovery and enrichment |
| **Stellar SDK / CLI** | Server-side contract deployment and initialization |
| **Stellar network** | Soroban RPC for contract interactions and Horizon for XLM payments |

---

## Features

### Smart contract

- Initialize agreement with dynamic milestones
- Lifecycle: Draft â†’ Active â†’ Paused â†’ Completed / Cancelled / Archived
- Milestone flow: Pending â†’ Submitted â†’ Approved / Rejected â†’ Completed
- Role-based authorization and contract events
- Query API: agreement, status, milestones, participants, config

### Frontend dashboard

- **Dashboard**: live agreement status, milestone progress, lifecycle actions
- **Funding Agreements**: deploy + initialize + index new agreements from the UI
- **Organizations**: derived rollup of the agreement index (per-organization totals)
- **Freighter** wallet integration with automatic connection restoration and transaction signing
- **XLM donations** to the grantee through Stellar Horizon, using a fixed transaction memo
- Auto-refresh of on-chain and indexed data (React Query + `no-store` API cache)

---

## Prerequisites

### To run the dashboard locally

| Tool | Purpose |
|------|---------|
| [Node.js](https://nodejs.org/) 20+ | Run the Next.js application |
| npm | Install frontend dependencies |
| Modern web browser | Access the dashboard |

### For wallet and on-chain interactions

| Tool | Purpose |
|------|---------|
| [Freighter](https://www.freighter.app/) | Browser wallet for Stellar Testnet |
| Testnet XLM | Fund the wallet for transactions |

### For contract development and deployment

| Tool | Purpose |
|------|---------|
| [Rust](https://rustup.rs/) | Build the Soroban contract |
| [Stellar CLI](https://developers.stellar.org/docs/tools/cli) | Build, deploy, and invoke contracts |
| MongoDB Atlas or local MongoDB | Optional persistent agreement index |

Verify the local frontend environment:

```bash
node --version
npm --version
```

---

## Project structure

```
aesterial/
â”œâ”€â”€ src/lib.rs              # Soroban Funding Agreement contract
â”œâ”€â”€ Cargo.toml
â”œâ”€â”€ Makefile                # Build, deploy, invoke helpers
â”œâ”€â”€ .env                    # CLI secrets (SECRET_KEY, OWNER_ADDRESS, MongoDB)
â”œâ”€â”€ SCOPE.md                # Public contract interface spec
â”œâ”€â”€ STORAGE.md              # On-chain storage model
â”œâ”€â”€ DESIGN.md               # UI design system
â”œâ”€â”€ FRONTEND.md             # Frontend architecture guide
â””â”€â”€ frontend/
    â”œâ”€â”€ app/                # Next.js App Router
    â”‚   â””â”€â”€ api/agreements/ # MongoDB + deploy routes
    â”œâ”€â”€ features/dashboard/ # Main dashboard UI
    â”œâ”€â”€ contracts/funding-agreement/  # Generated TypeScript bindings
    â”œâ”€â”€ hooks/              # React Query hooks
    â”œâ”€â”€ services/           # Contract, donation, index services
    â”œâ”€â”€ providers/          # Wallet, Soroban, Query providers
    â””â”€â”€ .env.local          # Frontend env (copy from .env.example)
```

---

## Environment setup

### Root `.env` (contract CLI + deploy API)

Create `.env` in the repository root:

```env
RPC_URL=https://soroban-testnet.stellar.org
NETWORK_PASSPHRASE=Test SDF Network ; September 2015
SECRET_KEY=S...                 # Testnet secret key (never commit)
OWNER_ADDRESS=G...              # Default participant address
DEPLOY_API_TOKEN=your-secret-token
```

> The root `.env` is used by the deploy API to read server-side credentials. It is not required to run the dashboard locally. Never commit secret keys or deploy tokens.

### MongoDB (Atlas)

MongoDB is optional. Without a MongoDB connection, the application uses a local JSON file fallback seeded with demo agreements. For persistent agreement indexing across deployments, configure MongoDB:

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a DB user + allow network access (0.0.0.0/0 or your IP)
3. Copy the connection string and set it in **both** places:
   - `frontend/.env.local` â†’ `MONGODB_URI=mongodb+srv://user:pass@cluster.../impact_protocol?retryWrites=true&w=majority`
   - Vercel â†’ Project Settings â†’ Environment Variables â†’ add `MONGODB_URI` (Production) â†’ redeploy

### Deploy API (on-chain from prod)

The deploy route (`POST /api/agreements/deploy`) signs with `SECRET_KEY` and requires header `x-deploy-token: $DEPLOY_API_TOKEN`. In production these come from Vercel env vars; locally from the root `.env`. The route deploys via stellar-sdk (WASM pre-built at `frontend/artifacts/funding_agreement.wasm`), falling back to the Stellar CLI when available.

`GET /api/status` reports `deployEnabled` / `deployConfigured` for quick checks.

### Frontend `.env.local`

Create `frontend/.env.local` from [`frontend/.env.example`](frontend/.env.example):

```env
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_FUNDING_AGREEMENT_CONTRACT_ID=C...
MONGODB_URI=
MONGODB_DB=impact_protocol
```

| Variable | Description |
|----------|-------------|
| `SECRET_KEY` | Signs CLI and server-side deploy transactions |
| `OWNER_ADDRESS` | Default Stellar public key for roles |
| `NEXT_PUBLIC_FUNDING_AGREEMENT_CONTRACT_ID` | Default contract loaded on dashboard startup |
| `MONGODB_URI` / `MONGODB_DB` | Agreement index database |

---

## Smart contract (CLI)

All commands run from the repository root.

```bash
make help          # List available targets
make test          # Run Rust unit tests
make fmt           # Format Rust code
make build         # Build WASM
make bindings      # Generate TypeScript client â†’ frontend/contracts/funding-agreement
make deploy        # Deploy to testnet (prints new contract ID)
make init          # Initialize deployed contract with milestones
```

### Deploy and initialize manually

```bash
make deploy
# Copy the contract ID from output

make init CONTRACT_ID=C... \
  METADATA_URI=ipfs://agreement \
  MILESTONES='[["100","ipfs://milestone-0"],["250","ipfs://milestone-1"]]'
```

### Common queries

```bash
make get-agreement CONTRACT_ID=C...
make get-status CONTRACT_ID=C...
make get-milestones CONTRACT_ID=C...
make get-milestone CONTRACT_ID=C... ID=0
```

### Lifecycle commands

```bash
make activate CONTRACT_ID=C...
make pause CONTRACT_ID=C...
make resume CONTRACT_ID=C...
make submit-milestone CONTRACT_ID=C... ID=0
make approve-milestone CONTRACT_ID=C... ID=0
make complete-milestone CONTRACT_ID=C... ID=0
```

### Regenerate frontend bindings

After changing the contract:

```bash
make bindings
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

- Open [http://localhost:3000](http://localhost:3000) for the institutional landing page.
- Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the dashboard.

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run lint` | ESLint |

### Wallet setup

1. Install the **Freighter** browser extension.
2. Switch the wallet network to **Testnet**.
3. Fund the account with testnet XLM.
4. Open the dashboard. If Freighter is already authorized, the application automatically restores the wallet connection. Otherwise, approve access when prompted.

### UI sections

| Section | Description |
|---------|-------------|
| **Dashboard** | Active agreement, milestones, lifecycle buttons, XLM donations |
| **Funding Agreements** | List indexed agreements, create new ones, sort by date/title/org |
| **Organizations** | Rollup derived from the agreement index (funds, contracts, statuses) |
| **Disbursements** | Milestone settlement queue sourced from the selected contract's on-chain state |

---

## End-to-end workflow

### 1. Create a new agreement (recommended â€” from UI)

1. Go to **Funding Agreements**.
2. Fill in the title, organization, metadata URI, and optional donation receiver (grantee).
3. Add milestones with their amounts and metadata URIs.
4. Click **Deploy + Initialize + Index**.
5. The app will:
   - Attempt to deploy and initialize the contract using the Stellar SDK.
   - Fall back to the Stellar CLI if the SDK deployment fails.
   - Save the agreement metadata in the configured index (MongoDB or local JSON fallback).
   - Store a local browser copy for recovery.
   - Switch the dashboard to the new contract.

**Requirements:** root `.env` with `SECRET_KEY`, `DEPLOY_API_TOKEN`, and either `OWNER_ADDRESS` or `PUBLIC_KEY`. The pre-built contract WASM must be available at `frontend/artifacts/funding_agreement.wasm` for the SDK deployment path. Stellar CLI is used as a fallback. MongoDB is optional.

### 2. Operate an agreement

1. Open **Dashboard** (or click an agreement in the list)
2. **Activate** when status is Draft
3. Run milestone actions: Submit â†’ Approve â†’ Complete
4. **Donate XLM** to milestones (sends testnet payment to grantee)

### 3. CLI-only workflow

```bash
make deploy
make init CONTRACT_ID=C...
make activate CONTRACT_ID=C...
make get-milestones CONTRACT_ID=C...
```

Then set `NEXT_PUBLIC_FUNDING_AGREEMENT_CONTRACT_ID` in `frontend/.env.local` and restart the dev server.

---

## API routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/agreements` | `GET` | List indexed agreements (newest first) |
| `/api/agreements` | `POST` | Upsert agreement metadata (does not deploy a contract) |
| `/api/agreements/deploy` | `POST` | Deploy, initialize, and index a new agreement |
| `/api/status` | `GET` | Report network, contract configuration, storage type, and deploy readiness |

Deploy request body example:

```json
{
  "title": "Water Access Cohort",
  "organization": "Pulso Foundation",
  "metadataUri": "ipfs://agreement",
  "grantee": "G...",
  "milestones": [
    { "id": 0, "amount": "100", "metadataUri": "ipfs://milestone-0" },
    { "id": 1, "amount": "250", "metadataUri": "ipfs://milestone-1" }
  ]
}
```

The API routes are dynamically rendered and return `Cache-Control: no-store` responses to avoid serving stale configuration or agreement data.

---

## Documentation

| File | Contents |
|------|----------|
| [`SCOPE.md`](SCOPE.md) | Contract public interface, roles, states, events |
| [`STORAGE.md`](STORAGE.md) | On-chain storage keys and data structures |
| [`FRONTEND.md`](FRONTEND.md) | Frontend layers, providers, hooks, services |
| [`DESIGN.md`](DESIGN.md) | Dark institutional UI theme and components |

---

## Security notes

- **Never commit** `.env` or `frontend/.env.local`
- Use **testnet keys only** for development
- Rotate credentials if they were exposed in chat or logs
- `SECRET_KEY` is used server-side by the deploy route â€” restrict production access
- Donations are native XLM payments; the contract does not custody funds

---

## Troubleshooting

### `make init` fails with missing addresses

Ensure `OWNER_ADDRESS` (or `PUBLIC_KEY`) is set in root `.env`.

### WASM not found on deploy

The Makefile sets `CARGO_TARGET_DIR=target`. Run `make build` first. WASM path:

```
target/wasm32v1-none/release/funding_agreement.wasm
```

### Activate button disabled

The agreement may already be **Active** on-chain. Only **Draft** agreements can be activated. Use Pause/Resume when appropriate.

### MongoDB index unavailable

MongoDB is optional. Without `MONGODB_URI`, the application uses the local JSON file fallback. For persistent agreement indexing, configure `MONGODB_URI` and `MONGODB_DB` in `frontend/.env.local` and restart `npm run dev`.

### Deploy from UI fails

- Check `GET /api/status` to verify deployment configuration.
- Confirm the root `.env` or server environment includes `SECRET_KEY`, `DEPLOY_API_TOKEN`, and either `OWNER_ADDRESS` or `PUBLIC_KEY`.
- Ensure the pre-built contract WASM is available at `frontend/artifacts/funding_agreement.wasm` for the SDK deployment path.
- If SDK deployment fails, verify that Stellar CLI is installed and available on PATH for the fallback.
- Check server logs for the deployment error. Never expose secret keys or deploy tokens.

### Donations fail

- Connect Freighter on **testnet**
- Ensure wallet has testnet XLM
- Grantee address must be a valid `G...` account

### Transaction simulation `Error(Contract, #4)`

Usually **InvalidState** â€” the action is not allowed in the current agreement or milestone status.

---

## License

Hackathon / MVP project. Add a license file before public release if needed.
