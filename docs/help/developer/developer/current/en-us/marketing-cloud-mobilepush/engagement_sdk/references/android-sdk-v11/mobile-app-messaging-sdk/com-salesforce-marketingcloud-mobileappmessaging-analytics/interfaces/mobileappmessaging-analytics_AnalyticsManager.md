---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44494687291f1da41d1c5a13c26044cc74edc9b10e28f3126dbd576734246f09
title: AnalyticsManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/mobile-app-messaging-sdk/com-salesforce-marketingcloud-mobileappmessaging-analytics/interfaces/mobileappmessaging-analytics_AnalyticsManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mobileappmessaging-analytics_AnalyticsManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 286db0bd3789649f0335e946af1edf591d8f0a45c520ad32dacc92aed29cd6e0
products:
  - Marketing Cloud Engagement
---
# AnalyticsManager

**Package:** `com.salesforce.marketingcloud.mobileappmessaging.analytics`

**SDK Version:** Mobile App Messaging SDK v1.1.0 (Salesforce Marketing Cloud Unified SDK 11.0.0)

**Platform:** androidJvm

## Overview

```kotlin
interface AnalyticsManager
```

Public interface for interacting with the MobileAppMessaging Analytics features. Provides status checking and configuration-based analytics control following SDK patterns.

> **Note:** Analytics state is controlled by the `analyticsEnabled` configuration parameter and cannot be changed at runtime.

The enable/disable methods are provided for API compatibility but will only log warnings about the current configuration state.

## Functions

### areAnalyticsEnabled

```kotlin
abstract fun areAnalyticsEnabled(): Boolean
```

Indicates whether the MobileAppMessaging analytics are enabled or disabled.

**Returns:** `Boolean` - The current analytics state

**Note:** The state is determined by the `analyticsEnabled` configuration parameter.

---

### disableAnalytics

```kotlin
abstract fun disableAnalytics()
```

Disable analytics collection.

**Note:** Analytics state is controlled by configuration and cannot be changed at runtime. This method logs a warning about the current configuration state.

---

### enableAnalytics

```kotlin
abstract fun enableAnalytics()
```

Enable analytics collection.

**Note:** Analytics state is controlled by configuration and cannot be changed at runtime. This method logs a warning about the current configuration state.
