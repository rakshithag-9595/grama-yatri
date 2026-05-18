# Security Specification - Grama-Yatri

## 1. Data Invariants
- A `Ping` must always have a valid `routeId` and `stopId`.
- Only authenticated users can report a `Ping` or an `Alert`.
- A user can only create a `Ping` with their own `uid` as `reporterId`.
- Users cannot modify or delete other users' pings.
- Alerts are public to read but can only be created by verified users.
- Route information is read-only for passengers.

## 2. The "Dirty Dozen" Payloads
1. **Identity Spoofing**: `Ping` with `reporterId` different from `request.auth.uid`.
2. **ID Poisoning**: `Ping` with a 2KB junk string as `id`.
3. **Ghost Fields**: `Ping` with an extra field `isVerified: true`.
4. **Invalid Type**: `Ping` where `timestamp` is a boolean.
5. **PII Leak**: Non-admin user reading private user data.
6. **State Skip**: (Not applicable here, but maybe modifying a ping's routeId).
7. **Future/Past Timestamp**: `Ping` with a timestamp far in the future/past (must use `request.time`).
8. **Malicious Route Creation**: Unauthenticated user trying to create a `Route`.
9. **Mass Alert Spam**: User trying to create multiple alerts in a short time (hard to enforce strictly without functions, but can limit frequency).
10. **ID Injection**: Trying to write to `pings/../alerts/..` (nested paths if not allowed).
11. **Email Spoofing**: Unverified email users accessing protected routes.
12. **Blanket Read**: Trying to `list` all users.

## 3. The Test Runner Plan
I will implement `firestore.rules` first and then check them against these invariants.
