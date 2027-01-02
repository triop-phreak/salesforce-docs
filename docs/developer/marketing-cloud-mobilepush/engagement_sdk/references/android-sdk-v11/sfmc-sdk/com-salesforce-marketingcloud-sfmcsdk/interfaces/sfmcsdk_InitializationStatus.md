---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 585c631e0b7b633b87bb2c16171bd1b246f108a1eaa3a3157b53acb893db6dc5
title: InitializationStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk/interfaces/sfmcsdk_InitializationStatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk_InitializationStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa9a5a0c336a25bce92f182f1f7a0dc6958e04f1722e96bc547749657bc7caed
products:
  - Marketing Cloud Engagement
---
# InitializationStatus

**Package:** `com.salesforce.marketingcloud.sfmcsdk`

**SDK Version:** 11.0.0

**Platform:** androidJvm

---

## Overview

An interface representing the initialization status of the SDK.

## Description

The init status interface.

---

## Inheritors

- `SFMCSdkInitializationStatus`

---

## Members

### Types

#### Companion

```kotlin
object Companion
```

---

### Properties

#### status

```kotlin
abstract val status: Int
```

The status of the SDK's initialization result.
