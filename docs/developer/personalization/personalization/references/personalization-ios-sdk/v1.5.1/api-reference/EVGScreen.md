---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33a4304ec266b2247b0ef9a67578ab8e5125c40af54e1c2299a6e6d6a6316ec0
title: EVGScreen Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/api-reference/EVGScreen.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 742945d8974f5a5b099741af7cafff030f7a4699afd9c491b00ca8e320b07ac8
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

Personalization automatically handles these operations:

- Updates visibility during `[super viewDidAppear:]` and `[super viewWillDisappear:]`, for eligible view controllers.
- Tracks the "view action" when the screen becomes visible and the app is or becomes active, if an action is dynamically mapped to the screen using the Personalization web app. For more information, see the [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md).
