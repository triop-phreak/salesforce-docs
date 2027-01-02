---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ccf614811869e4f39cdcc0bf8d8922578f0759838fce44f421b78e72a88addd
title: Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-data/classes/pushmodels-data_Action.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-data_Action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a39994773a2ca2630b2a1400a980b397eafc06d4b16d0bd0c39287f0ee4a151e
products:
  - Marketing Cloud Engagement
---
# Action

**Package:** `com.salesforce.marketingcloud.pushmodels.data`

**Module:** Push Models Module v1.0.2

```kotlin
sealed class Action : Parcelable
```

## Description

Actions define the behavior of user events on push notifications.

## Inheritors

- [OpenApp](#openapp)
- [Deeplink](#deeplink)
- [Url](#url)
- [CloudPage](#cloudpage)
- [Dismiss](#dismiss)

## Types

### CloudPage

```kotlin
data class CloudPage(val url: String) : Action
```

Opens cloud page via a URL in the default browser.

**Parameters:**

- `url`: String - The URL to the cloud page

---

### Deeplink

```kotlin
data class Deeplink(val url: String) : Action
```

Opens a deep link via UrlHandler.

**Parameters:**

- `url`: String - The deep link URL

---

### Url

```kotlin
data class Url(val url: String) : Action
```

Opens a URL in the default browser.

**Parameters:**

- `url`: String - The URL to open

---

### OpenApp

```kotlin
object OpenApp : Action
```

Launches the integrating app.

---

### Dismiss

```kotlin
object Dismiss : Action
```

Dismisses the notification.

---

### Type

```kotlin
enum Type : Enum<Action.Type>
```

Enum representing action types.

---

### Companion

```kotlin
object Companion
```

Companion object for the Action class.

#### Companion Functions

##### fromJson

```kotlin
fun fromJson(json: JSONObject): Action?
```

Takes a `JSONObject` and returns an `Action`. The return type is nullable.

**Parameters:**

- `json`: JSONObject - The JSON representation of the action

**Returns:** `Action?`

## Properties

### type

```kotlin
val type: Int
```

The type identifier for the action.

## Functions

### toJson

```kotlin
fun toJson(): JSONObject
```

Converts the Action to a JSON representation.

**Returns:** `JSONObject` - JSON representation of the action
