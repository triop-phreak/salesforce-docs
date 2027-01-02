---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d9504ef399ce443e3ebf96bfdbcdc98b29a1d991b43e48eb6a7591dfff5b4f3
title: EVGScreen Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.1/api-reference/EVGScreen.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b58d67e2d381bc6c90c70342ca3bd567269d91589e2bb46d48081ab7093f7a34
products:
  - Salesforce Personalization
---
# EVGScreen Class Reference

| Inherits from                              | Declared in   |
| ------------------------------------------ | ------------- |
| [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md) : `NSObject` | `EVGScreen.h` |

## Overview

A "screen" of the app, and the context for its associated user activity.

Typically an app screen is represented by a `UIViewController`. Its `EVGScreen` can be retrieved via [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen).

For APIs to track item views and activity, track manual actions, and handle data campaigns, see [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md). For detailed guidance and code examples on how to use `EVGScreen` to implement screen tracking, see [Tracking Screens](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md#tracking-screens).

If you need a non-`UIViewController` screen, please get in touch with the Support team.

## visible

If the screen is visible.

```c
@property (readonly, getter=isVisible) BOOL visible
```

**Discussion**

For the standard [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen), Personalization automatically:

- Updates visibility during `viewDidAppear:` and `viewWillDisappear:`, for eligible view controllers.
- Tracks the "view action" when the screen becomes visible and the app is or becomes active, if an action is dynamically mapped to the screen using the Personalization web app. For more information, see the [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md).
