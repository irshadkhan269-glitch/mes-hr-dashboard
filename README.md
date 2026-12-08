# MES HR Dashboard

HR team dashboard for managing staff and new joins.

- **Roles:** HR (admin) and HR Manager (superadmin). No staff login.
- **Login:** mobile number + password. The first visitor creates the HR Manager login.
- **Data:** stored on the server (Supabase project `mes-institute`, schema `hr`, single entry point `public.hr_api`) and cached on each computer for offline use.
- **Excel:** upload and download from the New Joins and Staff tabs.

Static site: `index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg`. No build step.
