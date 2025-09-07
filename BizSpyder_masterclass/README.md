
# BizSpyder Masterclass

All-in-one package to get BizSpyder market-ready.

## Contents
- `nextjs/` — Next.js site with intro video, license generation, signed R2 downloads, contracts, admin trust intake, feature toggles, rate limiting.
- `electron/` — Electron Builder kit that produces Windows `.exe`, macOS `.dmg`, Linux `.AppImage`.
- `db/` — Supabase SQL for licenses, RLS, contracts, trusts, features.
- `.github/workflows/build-electron.yml` — CI that builds installers in the cloud (Windows/macOS/Linux) and can upload to R2.

## Quick Start
1. **Supabase:** run `db/supabase_schema.sql`, then `db/rls.sql`, `db/contracts.sql`, `db/trusts.sql`, `db/features.sql` (in that order).
2. **Vercel env:** set `DATABASE_URL`, R2 creds (`R2_ACCOUNT_ID`, `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`), installer keys (`INSTALLER_WIN_KEY`, `INSTALLER_MAC_KEY`, `INSTALLER_LINUX_KEY`), and `ADMIN_SECRET`.
3. **Next.js:** deploy `nextjs/` to Vercel. Put your `intro.mp4` etc. in `nextjs/public/`.
4. **Electron:** build locally (`electron/`) or use GitHub Actions workflow.

## Routes of note
- `/api/download` → generates license, returns presigned installer URL.
- `/api/activate` / `/api/deactivate` → device slots enforcement.
- `/contracts` → template merge UI; API under `/api/contracts/*`.
- `/admin/trusts?token=ADMIN_SECRET` → private intake form.
- `/my/features` → customer toggles per-license feature flags.

## Notes
- Replace placeholder public assets in `nextjs/public` before deploying intro.
- Use code signing + obfuscation for desktop app before distribution.
- For stricter rate limiting, integrate Upstash Redis and extend `middleware.ts`.
