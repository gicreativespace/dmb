# Role Permission Matrix (implementation baseline)

- Head Master: school-scoped management and reports.
- Teacher: only assigned class/student records and teaching operations.
- Parent: only linked child records and parent profile.
- Alumni/Sponsor: approved community and support functions only.
- GI Admin: separate trusted authorization; school settings and activation only.

Never rely on frontend route/card visibility for authorization. Enforce permissions in Firestore Security Rules and trusted account provisioning.
