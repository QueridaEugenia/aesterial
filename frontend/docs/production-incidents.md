# Production Incident: Invalid Funding Agreement Contract ID

**Date:** December 17, 2026  
**Environment:** Production  
**Application:** Aesterial  
**Status:** Resolved

## 1. Symptom

The Agreement section displayed an error when attempting to load the Funding Agreement contract:

`Invalid contract ID: CCZBRUVFYUBH7DMWCQFL7LYO2V5UNVPSI2HAK7HCJA`

The application was unable to load the agreement in production.

## 2. Diagnosis

The public API endpoint `/api/status` returned a 42-character contract ID.

The endpoint obtains this value from:

`stellarConfig.fundingAgreementContractId`

The configuration in `constants/stellar.ts` reads the environment variable:

`NEXT_PUBLIC_FUNDING_AGREEMENT_CONTRACT_ID`

The agreement index API returned the complete 56-character contract ID, which helped isolate the issue to the public Stellar configuration rather than the agreement records.

## 3. Root Cause

The Production environment variable in Vercel contained an incomplete contract ID.

The incorrect value was overriding the valid fallback value defined in `constants/stellar.ts`.

## 4. Resolution

The incorrect Vercel environment variable was deleted and recreated with the following configuration:

- **Name:** `NEXT_PUBLIC_FUNDING_AGREEMENT_CONTRACT_ID`
- **Type:** Config
- **Environments:** Production and Preview
- **Value:** The complete 56-character Funding Agreement contract ID.

A new Production deployment was triggered without using the existing build cache.

## 5. Verification

The fix was verified through:

- `GET /api/status` returning the complete 56-character contract ID.
- Successful agreement loading in an incognito browser session.
- Successful agreement loading in the regular browser after a hard refresh.

## 6. Impact

No Soroban contract, agreement records, or dashboard application logic needed to be modified.

The incident was resolved through a Production environment configuration correction and redeployment.
