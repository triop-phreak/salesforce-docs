---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9dbf2a6a532f04c7c00ab61fb4f154982590798bf4b0d690235a1350077947c
title: UIViewController(Evergage) Category Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.1/api-reference/UIViewController-Evergage.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/UIViewController-Evergage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46b40231c3e5e216a2c30a813d719949e40806d410096d40d24c28b6ac3c4f65
products:
  - Salesforce Personalization
---
# UIViewController(Evergage) Category Reference

| Declared in                   |
| ----------------------------- |
| `UIViewController+Evergage.h` |

## Overview

`UIViewController` category used to enable Marketing Cloud Personalization to automatically track screens, dynamically map them to actions, and provide APIs for tracking and campaigns.

For access to [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md) APIs, see [`evergageScreen`](#evergagescreen). For information about dynamically mapping screens to view actions, see the [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md).

## evergageScreen

Provides APIs to track item views and activity, track manual actions, and handle custom data campaigns for this screen.

```c
@property (nullable, nonatomic, readonly, strong) EVGScreen *evergageScreen
```

**Discussion**

UI-related and lazily created on first access from main thread.

`nil` if Personalization is disabled, or not yet accessed from main thread.

**See Also**

- [`EVGScreen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.md)
- [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md)

## evergageName

The optional `evergageName` for this `UIViewController`.

```c
@property (nullable, atomic, copy) IBInspectable NSString *evergageName
```

**Discussion**

Uniquely naming your `UIViewControllers` may make action-mapping screens in the Personalization web-app even faster and easier.

Should be set before `viewDidAppear`, such as within Interface Builder (Attribute Inspector on the view controller) or programmatically in `viewDidLoad` or `viewWillAppear`.
