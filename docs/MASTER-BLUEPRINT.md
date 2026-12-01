# Digital Mana Badi — Master Blueprint

## Repositories
1. Digital Mana Badi: independent school app template.
2. GI Education: common Learning & Inspiration platform (built separately).

## Opening
Splash Screen → Welcome → Role Selection → Role Login → Dashboard.
Splash design is shared; school tribute/photos/details come from `src/config/school-config.js`.
School Operations: Head Master, Teacher.
School Community: Parent, Alumni & Sponsors.

## Roles
Head Master: dashboard, class/teacher/student management, attendance/reports, diary, homework, notices, leave, calendar, MDM, today special, school settings, alumni/sponsors, requirements, student support, volunteers, merit awards, inbox.
Teacher: dashboard, assigned class/students, attendance, diary, homework, notices, leave, calendar, MDM, today special, great people/quotes.
Parent: dashboard, linked children, attendance, diary, homework, notices, calendar, MDM, today special, profile, add/verify child.
Alumni/Sponsors: dashboard, profile, updates, requirements, sponsorship, volunteering, events, contact school.
GI Super Admin is hidden from normal role selection and restricted to school details and activation.

## Learning & Inspiration
Separate section above footer on every post-login role page. Never merge it into role function cards. Common GI content and UI are shared, while school operational data remains in each school's Firebase project.

## School setup
School identity/branding/splash content in one school config. Firebase web config separately. Each school has its own Firebase project, Auth, Firestore and rules.

## Security
Default deny. Role permissions and ownership enforced in Firestore rules/trusted environment. UI hiding is not security. No Admin SDK credentials in frontend. Secure account creation/activation requires trusted authorization; do not promise privileged Firebase Auth management from browser-only code.

## PWA
Installable app shell, responsive UI, service worker cache, online/offline status and safe offline behavior. Avoid caching sensitive student records without explicit security design.

## Development
No unnecessary demo files. Test each feature, language, permissions, Firebase rules, mobile layout and backup/recovery before production.
