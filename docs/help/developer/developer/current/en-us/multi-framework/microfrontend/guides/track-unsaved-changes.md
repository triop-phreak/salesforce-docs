---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91c83d6bc6ae610a56a3bf0f4677e879e72c7a15e973a22ced9c826475e50510
title: Track Unsaved Changes in an Embedded App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/multi-framework/microfrontend/guides/track-unsaved-changes.md
canonical_url: https://developer.salesforce.com/docs/platform/microfrontend/guide/track-unsaved-changes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5141d927c33d1b0ee2058b7d8d4145194c17ec0087e202aa4211310b22a705
products:
  - Salesforce Platform
---
# Track Unsaved Changes in an Embedded App

When a user edits data inside an embedded app and then tries to navigate away, Salesforce shows its standard unsaved-changes warning. It's the same prompt users see on native Salesforce pages. Your embedded app tells Salesforce when it has unsaved work, and the platform handles the confirmation prompt.

## How It Works

From inside the embedded app (the guest), you use the view SDK to mark the view as dirty when the user makes an unsaved change, and to clear that state when the user saves. Salesforce re-bubbles this state to the platform navigation guard, which shows the standard confirmation when the user navigates away. Your app doesn't manage the browser's `beforeunload` event. The platform does that.

## Prerequisites

- Your app is embedded with `lightning-ui-embedding` and loads successfully.
- Your app runs in Lightning Experience or an Experience Cloud site (LWR-based or Aura-based). These surfaces observe the dirty-state signal natively.

**note:** Dirty-state tracking isn't supported in the Salesforce mobile app.

## Mark and Clear the Dirty State

1. In your embedded app, import and create the view SDK.

```javascript
import "@salesforce/platform-sdk/ui-embedding";
import { createViewSDK } from "@salesforce/platform-sdk/view";

const viewSdk = await createViewSDK();
```

2. When the user makes an unsaved change, mark the view as dirty.

```javascript
await viewSdk.markDirtyState?.("profileForm");
```

3. When the user saves, clear the dirty state.

```javascript
await viewSdk.clearDirtyState?.("profileForm");
```

The `label` argument identifies a specific region of unsaved work, so you can track more than one independently.

**note:** On an embedding surface, `markDirtyState` and `clearDirtyState` are always available. Off an embedding surface, `createViewSDK` resolves to an empty object and these methods are `undefined`. Guard every call with optional chaining, as shown with `viewSdk.markDirtyState?.(...)`, so your app works predictably across surfaces.

## Known Limitation

The unsaved-changes confirmation doesn't appear when a user closes an embedded app that's inside a modal by clicking the modal's close (X) button. Dismissing a modal isn't a navigation, so the platform navigation guard doesn't run. If your app runs inside a modal, implement your own confirm-on-close.

## See Also

- [Get Started with UI Embedding](https://developer.salesforce.com/docs/platform/microfrontend/guide/get-started.md)
