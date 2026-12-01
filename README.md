# Digital Mana Badi — Master App

A mobile-first school app starter aligned with the approved Master Blueprint.

## Included in this ZIP
- Splash screen and school-config driven tribute content
- Welcome screen with School Operations and School Community
- Four roles: Head Master, Teacher, Parent, Alumni & Sponsors
- Role dashboards and all planned function entry points
- Separate Learning & Inspiration section above the footer
- Footer GI popup and long-press admin entry
- Telugu/English language toggle
- Firebase modular SDK adapter and Firestore service boundary
- PWA manifest and service worker
- Starter Firestore rules (deny all until reviewed)
- School and Firebase configuration files

## Run locally
1. Install Node.js LTS.
2. Extract ZIP and open terminal in this folder.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local Vite URL.

## Preview
The app opens in Preview mode. Choose a role, then use **Preview Dashboard**. Preview mode is not real authentication and does not write school data.

## Configure Firebase
1. Create a separate Firebase project for the school.
2. Enable the required Authentication provider(s) and Firestore.
3. Copy `.env.example` to `.env`.
4. Fill in your Firebase Web App configuration.
5. Restart the dev server.

Do not add Firebase Admin credentials or service-account keys to this frontend repository.

## Production security
`firestore.rules` intentionally denies all access until real role/ownership rules are implemented and tested. Do not deploy this app as a production school system until:
- Real Firebase Auth login and account lifecycle are connected.
- Role claims / trusted role records and school ownership are enforced.
- Every collection has validated read/write rules.
- GI Admin is protected by trusted authorization (not hidden UI or long-press alone).
- Login activation is enforced in rules / trusted service.
- Parent-child linking and student secret verification are reviewed.
- Backup and recovery are configured and tested.

## Feature implementation status
This ZIP provides the complete app navigation and role/function map, plus reusable UI and Firebase service boundaries. Individual operations such as attendance entry, student CSV import, class creation, parent linking, reports, content publishing, and admin account provisioning still require their feature-specific data forms, validation, Firestore transactions/rules, and tests. They are not falsely marked as production-complete.

## School customization
Edit only `src/config/school-config.js` for school name, code, tagline, address, logo and splash contributors. Add school images under `public/assets/school/splash/` and reference them from the config.

## Next
After this Master App structure is reviewed, build the separate `GI Education` repository and integrate its versioned package/shared published content.
