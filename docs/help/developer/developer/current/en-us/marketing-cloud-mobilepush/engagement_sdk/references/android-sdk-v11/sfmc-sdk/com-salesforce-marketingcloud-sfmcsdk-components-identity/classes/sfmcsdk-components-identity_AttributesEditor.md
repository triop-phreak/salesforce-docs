---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 472aa78e535d23faf767ac10e569ede6971af0fd4872a4b61c5b3d4c2800bd2f
title: AttributesEditor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-identity/classes/sfmcsdk-components-identity_AttributesEditor.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-identity_AttributesEditor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 459b30430fd43b8850687f4c7b7da144aca163a860d2850be809456d66bd1440
products:
  - Marketing Cloud Engagement
---
# AttributesEditor

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.identity`

**Platform:** androidJvm

## Overview

The `AttributesEditor` class wraps the `Identity.Builder` attribute map functions to provide an idiomatic Kotlin syntax for managing user attributes in the Salesforce Marketing Cloud SDK.

## Usage Example

```kotlin
SFMCSdk.requestSdk { sdk ->
  sdk.identity.edit {
    attributes["key"] = "value" // assignment syntax
    attributes += "key2" to "value2" // plus assignment syntax
  }
}
```

## Constructor

### AttributesEditor

```kotlin
constructor(builder: Identity.Builder)
```

Creates an instance that wraps an `Identity.Builder` for attribute operations.

**Parameters:**

- `builder` - The Identity.Builder instance to wrap

## Methods

### clear

```kotlin
fun clear(vararg keys: String)
```

Clears the value of the specified attributes, effectively setting them to null.

**Parameters:**

- `keys` - Variable number of attribute keys to clear

---

```kotlin
fun clear(keys: List<String>)
```

Clears the value of the specified attributes, effectively setting them to null.

**Parameters:**

- `keys` - List of attribute keys to clear

---

```kotlin
fun clear(key: String)
```

Clears the value of the specified attribute, effectively setting it to null.

**Parameters:**

- `key` - The attribute key to clear

### clearAll

```kotlin
fun clearAll()
```

Clears the value of all attributes, effectively setting them to null.

### plusAssign

```kotlin
operator fun plusAssign(entry: Pair<String, String?>)
```

Updates or adds the value of an entry for the given key in the attribute map using the `+=` operator.

**Parameters:**

- `entry` - A Pair containing the key and nullable value to add/update

### put

```kotlin
fun put(key: String, value: String?)
```

Updates or adds the value of an entry for the given key in the attribute map.

**Parameters:**

- `key` - The attribute key
- `value` - The nullable attribute value

### putAll

```kotlin
fun putAll(from: Map<out String, String?>)
```

Updates or adds all the values from the passed in map.

**Parameters:**

- `from` - Map of attributes to add/update

### set

```kotlin
fun set(from: Map<out String, String?>)
```

First clears the values of all existing attributes. Then updates or adds the values from the passed in map.

**Note:** Attribute keys cannot be removed, only the value can be cleared or set to null.

**Parameters:**

- `from` - Map of attributes to set

---

```kotlin
operator fun set(key: String, value: String?)
```

Updates or adds the value of an entry for the given key in the attribute map using array-style indexing syntax.

**Parameters:**

- `key` - The attribute key
- `value` - The nullable attribute value
