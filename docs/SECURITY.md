# Security Checklist

- Deny-by-default Firestore rules.
- School data isolated by Firebase project.
- Enforce role, ownership, active status and school scope in rules.
- Parent may access only verified linked children.
- Teacher may access assigned classes.
- Admin routes require trusted authorization; hidden route/long press is only navigation.
- Never store passwords or raw secret codes in readable documents.
- Use trusted server/admin environment for privileged Auth account creation and activation.
- Review privacy, retention and backups before production.
