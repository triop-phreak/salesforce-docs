---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19e5f6c16623b38c04806bfbd3f4a1ded2f2968d9a2f40e3999138a386e50e2a
title: IdentityEditor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-identity/classes/sfmcsdk-components-identity_IdentityEditor.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-identity_IdentityEditor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb8411455841fd0e75e75dd02de88985799afe676b85a435918d9d04cb1fe05a
products:
  - Marketing Cloud Engagement
---
# IdentityEditor

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.identity`

**Platform:** androidJvm

**SDK Version:** 11.0.0

## Overview

The `IdentityEditor` class wraps the `Identity.Builder` functions to provide an idiomatic Kotlin syntax for modifying identity information.

## Description

This class enables convenient editing of identity data using Kotlin DSL syntax. It supports both Marketing Cloud Engagement and Mobile App Messaging identity attributes.

## Usage Example

```kotlin
SFMCSdk.requestSdk { sdk ->
  sdk.identity.edit {
    profileId = "John"
  }
}
```

## Properties

### attributes

```kotlin
val attributes: AttributesEditor
```

Provides an `AttributesEditor` for modifying the attribute map. These attributes are shared between Marketing Cloud Engagement and Mobile App Messaging.

---

### partyIdentificationName

```kotlin
var partyIdentificationName: String?
```

The identity name used by Mobile App Messaging.

---

### partyIdentificationNumber

```kotlin
var partyIdentificationNumber: String?
```

A unique identifier number for the user in Mobile App Messaging (e.g., "party-123").

---

### partyIdentificationType

```kotlin
var partyIdentificationType: String?
```

The identity's category or classification used by Mobile App Messaging.

---

### profileId

```kotlin
var profileId: String?
```

The profile identifier used by Marketing Cloud Engagement.
