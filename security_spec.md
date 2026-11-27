# PathCraft 3D — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict Ownership Isolation**: Every `/users/{userId}` document and every `/users/{userId}/timelines/{timelineId}` document is strictly private to `request.auth.uid == userId` with `ownerId == request.auth.uid`.
2. **Master Gate Parent Integrity**: A `/users/{userId}/timelines/{timelineId}` document can only be created if the parent `/users/{userId}` document exists and its `ownerId == request.auth.uid`.
3. **Verified Identity**: All create, update, and delete operations require `request.auth != null && request.auth.token.email_verified == true`.
4. **Immutable Audit & Ownership Fields**: `ownerId` and `createdAt` can never change after creation. `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
5. **Terminal State Locking**: Once a `CareerTimeline` reaches `completed == true` (Age 64 retirement summary), simulation stats (`netWorthMMK`, `debtMMK`, `history`, `trajectory`, `completed`) are locked and only the `title` and `updatedAt` may be modified.
6. **Volumetric & Type Bounds**: Every string field enforces `.size() <= MAX`, every ID matches `^[a-zA-Z0-9_\\-]+$` (`<= 128`), `history.size() <= 20`, `trajectory.size() <= 25`, and `hasOnly` prevents ghost/shadow fields.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated Read**: `GET /users/uid_alice/timelines/tl_1` with `auth == null`.
2. **Cross-Tenant Read**: `GET /users/uid_alice/timelines/tl_1` authenticated as `uid_bob`.
3. **Unverified Email Write**: `CREATE /users/uid_alice` with `auth.token.email_verified == false`.
4. **Identity Spoofing on Create**: `CREATE /users/uid_alice/timelines/tl_1` with `ownerId: "uid_bob"`.
5. **Orphaned Timeline Create**: `CREATE /users/uid_alice/timelines/tl_1` before `/users/uid_alice` exists.
6. **Shadow / Ghost Field Injection**: `CREATE /users/uid_alice` including extra field `isAdmin: true`.
7. **ID Poisoning**: `CREATE /users/uid_alice/timelines/bad$id_with_1500_chars...` violating `isValidId`.
8. **Client Timestamp Forgery**: `CREATE /users/uid_alice` with `createdAt: Timestamp(2020-01-01)` != `request.time`.
9. **Immutable Owner Mutation**: `UPDATE /users/uid_alice/timelines/tl_1` attempting to change `ownerId` or `createdAt`.
10. **Terminal State Tampering**: `UPDATE /users/uid_alice/timelines/tl_completed` modifying `netWorthMMK` when `existing().completed == true`.
11. **Array Overflow (Denial of Wallet)**: `UPDATE /users/uid_alice/timelines/tl_1` with `history.size() == 25` (> 20) or `trajectory.size() == 30` (> 25).
12. **Value Poisoning on Whitelisted Key**: `UPDATE /users/uid_alice/timelines/tl_1` setting `title: 12345` or a 500-char string (> 120).
