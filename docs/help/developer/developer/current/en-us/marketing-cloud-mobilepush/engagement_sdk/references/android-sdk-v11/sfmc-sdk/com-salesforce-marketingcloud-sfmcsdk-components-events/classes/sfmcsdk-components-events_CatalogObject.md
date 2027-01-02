---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b1f63bf496fdf34fdb25ff7c77e12d45c2f05bca81f0af982f939a899ca4645
title: CatalogObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_CatalogObject.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_CatalogObject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab67fbef81dc604d2a5156dd50b0d9599c07b3325cdaed0326a905faa93b71d6
products:
  - Marketing Cloud Engagement
---
# CatalogObject

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**Salesforce Marketing Cloud Unified SDK** - Version 11.0.0

## Description

A catalog object representing various trackable items such as products or blog posts.

## Class Declaration

```kotlin
class CatalogObject @JvmOverloads constructor(
    val type: String,
    val id: String,
    val attributes: Map<String, Any> = mapOf(),
    val relatedCatalogObjects: Map<String, List<String>> = mapOf()
)
```

## Constructor

### CatalogObject

```kotlin
@JvmOverloads
constructor(
    type: String,
    id: String,
    attributes: Map<String, Any> = mapOf(),
    relatedCatalogObjects: Map<String, List<String>> = mapOf()
)
```

**Parameters:**

- `type` - A type name representing the catalog object
- `id` - A unique identifier for the catalog object
- `attributes` - A map of user-supplied values (default: empty map)
- `relatedCatalogObjects` - A map of related catalog objects (default: empty map)

## Properties

### type

```kotlin
val type: String
```

A type name representing the catalog object.

### id

```kotlin
val id: String
```

A unique id representing the catalog object.

### attributes

```kotlin
val attributes: Map<String, Any>
```

A map of user-supplied values.

### relatedCatalogObjects

```kotlin
val relatedCatalogObjects: Map<String, List<String>>
```

A map of related catalog objects.

## Platform

- **Target:** androidJvm
