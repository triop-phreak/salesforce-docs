---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7168cf726236c30274eb611559398aaa2048774c0fd0b7daee5a6e41f96e6f14
title: UIViewController(Evergage) Category Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.4.2/api-reference/UIViewController-Evergage.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/UIViewController-Evergage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 832a1bc1b960a5571ce58730ac9dfc038e79b9ef990b84934374a8f7ad7215ff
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

A [`EVGScreen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.md) [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md) for tracking and personalization, when your app can use a `UIViewController` for each of its screens or pages.

If your app can't use a `UIViewController` for each of its screens or pages, use [`[Evergage globalContext]`](Evergage.md#globalcontext) instead.

```c
@property (nullable, nonatomic, readonly, strong) EVGScreen *evergageScreen
```

**Discussion**

UI-related and lazily created on first access from main thread.

Returns `nil` if Personalization is disabled, or not yet accessed from main thread.

**See Also**

- [`EVGScreen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.md)
- [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md)

## evergageName

The optional `evergageName` for this `UIViewController`. This method is only relevant if using [Code-less Screen Upload and Action Mapping](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md#code-less-screen-upload-and-action-mapping).

```c
@property (nullable, atomic, copy) IBInspectable NSString *evergageName
```

**Discussion**

Uniquely naming your `UIViewControllers` may make action-mapping screens in the Personalization web-app even faster and easier.

Should be set before `viewDidAppear`, such as within Interface Builder (Attribute Inspector on the view controller) or programmatically in `viewDidLoad` or `viewWillAppear`.
