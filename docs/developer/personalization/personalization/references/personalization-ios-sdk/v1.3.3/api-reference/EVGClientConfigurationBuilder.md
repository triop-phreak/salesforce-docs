---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f0de5be73c7f7543028f04047453cef956dc059ffdd7414260983469f6c2a3f
title: EVGClientConfigurationBuilder Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.3/api-reference/EVGClientConfigurationBuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGClientConfigurationBuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37b1a995972f2a2458d9f32b29357f2fa58cab732c4347329d380d246dfb44d3
products:
  - Salesforce Personalization
---
# EVGClientConfigurationBuilder Class Reference

| Inherits from | Declared in                       |
| ------------- | --------------------------------- |
| `NSObject`    | `EVGClientConfigurationBuilder.h` |

## Overview

Builds the Marketing Cloud Personalization iOS configuration, including some required settings, provided by the client in [`[Evergage startWithClientConfiguration:]`](Evergage.md#startwithclientconfiguration:).

## Required Settings

### account

Account within Personalization to use.

```c
@property (nonnull, nonatomic, copy) NSString *account
```

### dataset

Dataset within the Personalization account to use.

```c
@property (nonnull, nonatomic, copy) NSString *dataset
```

## Optional Settings

### usePushNotifications

If the app uses push notifications (APNS and/or Firebase), allow Personalization to collect the app’s APNS/Firebase token(s) in order to support Personalization push notification campaigns.

```c
@property (nonatomic) BOOL usePushNotifications
```

**Discussion**

Defaults to `false`.

For more information, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/push-notifications.md).

**See Also**

- [`[Evergage(Swizzling)]`](Evergage-Swizzling.md)

### useDesignMode

Allow user-initiated gesture to connect to the Personalization web console for action mapping screens.

```c
@property (nonatomic) BOOL useDesignMode
```

**Discussion**

Defaults to `false`. Recommended to use only during development in `DEBUG` builds.

For more information, see [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md).
