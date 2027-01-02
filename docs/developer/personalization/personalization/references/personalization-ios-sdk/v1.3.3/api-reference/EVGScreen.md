---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e30d211565a952e535ef8d6fe5c111f7c2f3fb1eca8ee1ea71c06a088afaf210
title: EVGScreen Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.3/api-reference/EVGScreen.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0ac0e8e24c6a89580bae3631211440d38788bfca278654930337e978c171573
products:
  - Salesforce Personalization
---
# EVGScreen Class Reference

| Inherits from                              | Declared in   |
| ------------------------------------------ | ------------- |
| [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md) : `NSObject` | `EVGScreen.h` |

## Overview

An [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md) associated with a [`UIViewController`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/UIViewController-Evergage.md) for tracking and personalization, when an app can use a `UIViewController` for each screen or page of the app.

`EVGScreen` can be retrieved via [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen).

For APIs to track item views and activity, track manual actions, and handle data campaigns, see [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md). For detailed guidance and code examples on how to use `EVGScreen` to implement screen tracking, see [Tracking Screens](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md#tracking-screens).

If your app can't use a `UIViewController` for each of its screens or pages, use [`Evergage globalContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/Evergage.md#globalcontext).

## visible

If the screen is visible.

```c
@property (readonly, getter=isVisible) BOOL visible
```

**Discussion**

Personalization automatically handles the following operations:

- Updates visibility during `[super viewDidAppear:]` and `[super viewWillDisappear:]`, for eligible view controllers.
- Tracks the "view action" when the screen becomes visible and the app is or becomes active, if an action is dynamically mapped to the screen using the Personalization web app. For more information, see the [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md).
