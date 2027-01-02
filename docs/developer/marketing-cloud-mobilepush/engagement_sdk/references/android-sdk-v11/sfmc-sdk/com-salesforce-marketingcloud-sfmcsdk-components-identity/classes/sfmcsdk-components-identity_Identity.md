---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d891e9980f8e637fbce27c2cca674fea518c9bc9187afda7130a35b2fe2f55c4
title: Identity Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-identity/classes/sfmcsdk-components-identity_Identity.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-identity_Identity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e8348b2a864619e1c1ab45071dccdcbcbc690e352615e7ac4f25c753700df26
products:
  - Marketing Cloud Engagement
---
# Identity Class

## Overview

The `Identity` class is an immutable representation of a user's identity within the Salesforce Marketing Cloud SDK. It encapsulates user identification information including profile ID, party identification details, and custom attributes.

## Getting an Instance

To obtain an `Identity` instance:

```kotlin
SFMCSdk.requestSdk { sdk -> sdk.identity }
```

## Updating Identity

Two methods are available for updating identity:

1. **Kotlin DSL syntax** (recommended for Kotlin) - using the `edit` function
2. **Builder pattern** - for Java and Kotlin compatibility

## Properties

| Property                    | Type                   | Description                                                     |
| --------------------------- | ---------------------- | --------------------------------------------------------------- |
| `profileId`                 | `String?`              | Unique identifier for user profile (Marketing Cloud Engagement) |
| `partyIdentificationName`   | `String?`              | User's display name or full name (Mobile App Messaging)         |
| `partyIdentificationNumber` | `String?`              | Unique identifier number for user (Mobile App Messaging)        |
| `partyIdentificationType`   | `String?`              | User's category or classification (Mobile App Messaging)        |
| `attributes`                | `Map<String, String?>` | Custom attributes map (shared by both services)                 |
| `registrationId`            | `String`               | Registration identifier                                         |

## Nested Types

### Builder

```kotlin
class Builder
```

Provides a fluent API for setting identity properties and creating new `Identity` instances.

#### build

```kotlin
fun build(): Identity
```

Builds the `Identity` object with the current builder configuration. This method creates an immutable `Identity` instance with all the properties set through the builder.

---

#### clearAllAttributes

```kotlin
fun clearAllAttributes(): Identity.Builder
```

Clears the values of all attributes, effectively setting them to `null`.

---

#### clearAttribute

```kotlin
fun clearAttribute(key: String): Identity.Builder
```

Clears the value of the specified attribute, effectively setting it to `null`.

---

#### clearAttributes

```kotlin
fun clearAttributes(vararg keys: String): Identity.Builder
```

```kotlin
fun clearAttributes(keys: List<String>): Identity.Builder
```

Clears the values of the specified attributes, effectively setting them to `null`.

---

#### putAllAttributes

```kotlin
fun putAllAttributes(from: Map<out String, String?>): Identity.Builder
```

Updates or adds all the values from the passed-in map. Attributes are shared by both Marketing Cloud Engagement and Mobile App Messaging.

---

#### putAttribute

```kotlin
fun putAttribute(key: String, value: String?): Identity.Builder
```

Updates or adds the value of an entry for the given key in the attribute map. Attributes are shared by both Marketing Cloud Engagement and Mobile App Messaging.

---

#### setAttributes

```kotlin
fun setAttributes(from: Map<out String, String?>): Identity.Builder
```

Clears the values of all existing attributes, and then updates or adds the values from the passed-in map. You can't remove attribute keys. You can only clear an attribute's value or set it to `null`.

---

#### setPartyIdentificationName

```kotlin
fun setPartyIdentificationName(value: String?): Identity.Builder
```

Sets the party identification name, used by Mobile App Messaging. If the value is `null` or empty, the field is set to `null`.

---

#### setPartyIdentificationNumber

```kotlin
fun setPartyIdentificationNumber(value: String?): Identity.Builder
```

Sets the party identification number, used by Mobile App Messaging. This represents a unique identifier for the user. This is typically used to store a system-generated or external ID that uniquely identifies the user within your organization's systems. If the value is `null` or empty, the field is set to `null`.

---

#### setPartyIdentificationType

```kotlin
fun setPartyIdentificationType(value: String?): Identity.Builder
```

Sets the party identification type, used by Mobile App Messaging. If the value is `null` or empty, the field is set to `null`.

---

#### setProfileId

```kotlin
fun setProfileId(value: String): Identity.Builder
```

Sets the profile ID for the identity. The profile ID serves as the unique identifier for the user and is used by Marketing Cloud Engagement. If the value is `null`, blank, or empty, the SDK ignores the value and logs a warning.

## Functions

### edit

```kotlin
fun edit(editor: IdentityEditor.() -> Unit): Boolean
```

Kotlin DSL syntax for modifying `Identity` properties through an `IdentityEditor`.

**Parameters:**

- `editor`: Lambda function providing DSL editing interface

**Returns:** `Boolean` indicating success of the edit operation

---

### newBuilder

```kotlin
fun newBuilder(): Identity.Builder
```

Creates a new `Builder` instance initialized with current identity values, enabling modifications.

**Returns:** `Identity.Builder` instance for updating properties

---

### toJson

```kotlin
fun toJson(): JSONObject
```

Serializes the `Identity` to a `JSONObject` representation, including platform, profile ID, installation ID, party identification details, and attributes.

**Returns:** `JSONObject` containing all identity properties

---

### equals

```kotlin
open operator override fun equals(other: Any?): Boolean
```

Standard equality comparison implementation.

---

### hashCode

```kotlin
open override fun hashCode(): Int
```

Standard hash code implementation.

---

### toString

```kotlin
open override fun toString(): String
```

String representation of the identity.
