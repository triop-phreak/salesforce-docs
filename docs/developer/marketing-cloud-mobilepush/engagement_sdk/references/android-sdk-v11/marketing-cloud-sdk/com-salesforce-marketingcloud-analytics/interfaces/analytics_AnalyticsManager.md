---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc1cb35f469cee96d36a1364d4f798aa29d89d22c04de4acf41ee87b4301dffb
title: AnalyticsManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-analytics/interfaces/analytics_AnalyticsManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/analytics_AnalyticsManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adde9b479830fe0ed3c390e56bd2dc52f6bfb3f8310be72efad6333f17661965
products:
  - Marketing Cloud Engagement
---
# AnalyticsManager

**Package:** `com.salesforce.marketingcloud.analytics`

**Type:** `interface`

**SDK Version:** 11.0.0

## Overview

Public facing interface for interacting with the Marketing Cloud SDK's analytics features.

## Methods

### areAnalyticsEnabled

```kotlin
abstract fun areAnalyticsEnabled(): Boolean
```

Indicates whether the ET analytics are enabled or disabled.

**Returns:** `Boolean`

---

### arePiAnalyticsEnabled

```kotlin
abstract fun arePiAnalyticsEnabled(): Boolean
```

Indicates whether the Pi analytics are enabled or disabled.

**Returns:** `Boolean`

---

### disableAnalytics

```kotlin
abstract fun disableAnalytics()
```

This method allows you to disable the collection of ET Analytics through the SDK.

---

### disablePiAnalytics

```kotlin
abstract fun disablePiAnalytics()
```

This method allows you to disable the collection of Pi Analytics through the SDK.

---

### enableAnalytics

```kotlin
abstract fun enableAnalytics()
```

This method allows you to activate the collection of ET Analytics through the SDK.

---

### enablePiAnalytics

```kotlin
abstract fun enablePiAnalytics()
```

This method allows you to activate the collection of Pi Analytics through the SDK.

---

### getPiIdentifier

```kotlin
@Nullable
abstract fun getPiIdentifier(): String
```

Returns the value set by `setPiIdentifier`.

**Returns:** `String` (nullable)

---

### setPiIdentifier

```kotlin
abstract fun setPiIdentifier(
    @Nullable @Size(min = 1) piIdentifier: String
)
```

Set the Predictive Intelligence Identifier to be associated with your Predictive Intelligence analytics.

**Parameters:**

- `piIdentifier`: `String` (nullable, minimum size = 1)

---

### trackCartContents

```kotlin
abstract fun trackCartContents(@NonNull cart: PiCart)
```

PI Analytics Convenience method to track a shopping cart.

**Parameters:**

- `cart`: `PiCart` (non-null)

---

### trackCartConversion

```kotlin
abstract fun trackCartConversion(@NonNull order: PiOrder)
```

PI Analytics Convenience method to track a purchase.

**Parameters:**

- `order`: `PiOrder` (non-null)

---

### trackInboxOpenEvent

```kotlin
abstract fun trackInboxOpenEvent(@NonNull message: InboxMessage)
```

Track the opening of an `InboxMessage` in ETAnalytics.

**Parameters:**

- `message`: `InboxMessage` (non-null)

---

### trackPageView

```kotlin
abstract fun trackPageView(@NonNull @Size(min = 1) url: String)

abstract fun trackPageView(
    @NonNull @Size(min = 1) url: String,
    @Nullable title: String
)

abstract fun trackPageView(
    @NonNull @Size(min = 1) url: String,
    @Nullable title: String,
    @Nullable item: String
)

abstract fun trackPageView(
    @NonNull @Size(min = 1) url: String,
    @Nullable title: String,
    @Nullable item: String,
    @Nullable searchTerms: String
)
```

Track page views within your application

**Parameters:**

- `url`: `String` (non-null, minimum size = 1) - Required page URL
- `title`: `String` (nullable) - Optional page title
- `item`: `String` (nullable) - Optional item identifier
- `searchTerms`: `String` (nullable) - Optional search terms
