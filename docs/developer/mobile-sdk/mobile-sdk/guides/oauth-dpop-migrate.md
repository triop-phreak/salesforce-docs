---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed8cdc6428a8df1d8699fd254e61e7d89cd91eaa258806161c87190db0c2ccd0
title: Migrate Existing Sessions to DPoP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-dpop-migrate.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-dpop-migrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 959bae03b1a8bef55fadf507d4e9e3f258a59d8771df448984ad62f61c6f44d1
products:
  - Mobile App
---
# Migrate Existing Sessions to DPoP

Starting in Mobile SDK 14.0, `upgradeToDPoP()` migrates an existing Bearer session to a DPoP-bound session in place. The method reuses the user's existing refresh token, without a new interactive login or consent prompt.

The migration is app-initiated. Mobile SDK doesn't run it automatically on upgrade. If your app never migrates its users, users who logged in before adopting DPoP stay on Bearer tokens indefinitely.

Starting in Mobile SDK 14.0.1, the recommended way to run the migration is the headless migration manager: `DPoPMigrationManager` on iOS and `DpopMigrationManager` on Android. It wraps `upgradeToDPoP()` and handles the details that every app otherwise has to write for itself. You can still call `upgradeToDPoP()` directly.

For how DPoP works, how the server treats proofs, and how to set the client flag, see [OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-dpop.md).

## Prerequisites

- Upgrade the app to Mobile SDK 14.0 or later.
- Leave the external client app or connected app in the DPoP allowed posture until migration is complete. See [How the Server Treats DPoP](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-dpop.md#how-the-server-treats-dpop).
- Set the DPoP client flag to `true` before new logins that you want to receive bound tokens. See [Controlling DPoP on the Client](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-dpop.md#controlling-dpop-on-the-client).

## Migrate with the Migration Manager

Available in Mobile SDK 14.0.1 and later. The migration manager upgrades a user's Bearer session to DPoP when the user needs it, and reports an outcome. It has no UI of its own, and it doesn't run automatically. Your app decides when to call it. For example, call it on launch, and show your own "securing your session" screen while it runs.

The manager:

- Does nothing when there's no user, or when the user's token is already DPoP-bound. The token type is the only source of truth, and the manager persists no state of its own.
- Runs one upgrade at a time for a user. Callers that arrive while an upgrade is in progress share its outcome.
- Calls you back exactly once, on the main thread.
- Leaves the session untouched on failure, so the next call retries. It doesn't retry automatically and doesn't log the user out.

**Android**

`DpopMigrationManager` is in the `com.salesforce.androidsdk.auth.dpop` package. Both `isMigrationNeeded()` and `migrateIfNeeded()` default to the current user.

```kotlin
if (DpopMigrationManager.isMigrationNeeded()) {
    // Optionally show your own progress screen.
    when (val outcome = DpopMigrationManager.migrateIfNeeded()) {
        is DpopMigrationManager.Outcome.NotNeeded -> { /* Nothing to do. */ }
        is DpopMigrationManager.Outcome.Migrated -> { /* The session is now DPoP-bound. */ }
        is DpopMigrationManager.Outcome.Failed -> { /* The session stays on Bearer. See outcome.reason. */ }
    }
}
```

`migrateIfNeeded()` is a suspend function. Java callers use the overload that takes a `DpopMigrationManager.Callback`.

The manager stops waiting after 90 seconds, for example if the user backs out of the migration screen, and reports `Failed`. To change the limit, pass `timeoutMs`. A value of 0 or less disables the timeout.

To read the manager's log output, run `adb logcat -s DPoPMigration`.

**iOS**

`DPoPMigrationManager.shared` migrates the current user.

```swift
if DPoPMigrationManager.shared.isMigrationNeeded {
    // Optionally show your own progress screen.
    switch await DPoPMigrationManager.shared.migrateIfNeeded() {
    case .notNeeded:
        break // Nothing to do.
    case .migrated:
        break // The session is now DPoP-bound.
    case .failed(let error):
        break // The session stays on Bearer. See error.
    }
}
```

A completion-handler variant, `migrateIfNeeded(completion:)`, is also available. `DPoPMigrationManager` migrates only the current user. If an upgrade for a different user is in progress, the call fails with `DPoPMigrationError.anotherMigrationInProgress`. An upgrade that's abandoned through `stopCurrentAuthentication` fails with `DPoPMigrationError.cancelled`. An upgrade that completes without DPoP-bound credentials fails with `DPoPMigrationError.notDPoPBound`.

## Call `upgradeToDPoP()`

To migrate the current user's Bearer session yourself, call `upgradeToDPoP()` directly. If you use the migration manager, you don't need to call it.

**important:** The migration is silent. The user sees at most a brief loading state. Mobile SDK doesn't run this call automatically.

**Android**

```kotlin
val userAccount = UserAccountManager.getInstance().currentUser ?: return
UserAccountManager.getInstance().upgradeToDPoP(
    userAccount,
    { upgradedAccount ->
        // Success — upgradedAccount is now DPoP-bound.
    },
    { error, errorDescription, throwable ->
        // Failure — the session remains on Bearer.
    }
)
```

**iOS**

```swift
guard let user = SFUserAccountManager.sharedInstance().currentUser else { return }
SFUserAccountManager.sharedInstance().upgradeToDPoP(
    user,
    success: { upgradedAccount in
        // Success — the account is now DPoP-bound.
    },
    failure: { error in
        // Failure — the session remains on Bearer.
    }
)
```

If `upgradeToDPoP()` fails, the session stays on Bearer tokens. Don't treat that session as DPoP-bound. Don't call `upgradeToDPoP()` again while other requests are using the refresh token.

Use these practices when you migrate sessions.

- Trigger the migration at a natural, low-traffic moment. The app foreground event is a good choice.
- Make sure that no other network calls are in flight when you call `upgradeToDPoP()`. The underlying refresh-token exchange needs exclusive use of the refresh token. Concurrent requests can interfere with it.
- Upgrade to Mobile SDK 14.0 and start migrating well ahead of DPoP enforcement. Give the migration time to run across your installed base before enforcement so that you avoid a mass logout.

## Prepare to Require DPoP

**warning:** Requiring DPoP on an external client app or connected app causes the server to reject unbound (Bearer) tokens. Any user still on a Bearer session is logged out. A client that can't present DPoP—for example, an app that isn't yet built on Mobile SDK 14.0—can't log back in.

Before you require DPoP, make sure that your entire user base can present bound tokens.

1. Confirm that every app build in the field is on Mobile SDK 14.0 or later.
2. Ship with the DPoP client flag set to `true` (the default) so that new logins are DPoP-bound.
3. Migrate users who logged in before DPoP was turned on, by using the migration manager or by calling `upgradeToDPoP()`. Otherwise they stay on Bearer tokens indefinitely and are logged out when the server starts requiring DPoP.

After all three conditions are true, require DPoP on the server. Until then, leave the app in the DPoP allowed posture, where bound and Bearer tokens coexist.

## See Also

- [OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-dpop.md)
- [Send Requests with DPoP](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-dpop.md#send-requests-with-dpop)
- [OAuth 2.0 Refresh Token Flow](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-refresh-token-flow.md)
