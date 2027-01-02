---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5746f079dc5bbc52cbf7f2db318a2b5b1881516cdaa9b31a38bea862326bdc1
title: InAppMessageManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/in-app-messaging-feature-module/com-salesforce-marketingcloud-inappmessagingfeature/interfaces/inappmessagingfeature_InAppMessageManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagingfeature_InAppMessageManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66b5d654e59f7cc09f78b058403706b3f1c3852af505fea89c069ce532dc6f76
products:
  - Marketing Cloud Engagement
---
# InAppMessageManager

**Package:** `com.salesforce.marketingcloud.inappmessagingfeature`

**Module:** In App Messaging Feature Module v1.0.0

## Overview

Public interface for managing In-App Messages. This interface provides methods for displaying messages, configuring appearance, and listening to message lifecycle events.

## Nested Types

### EventListener

```kotlin
interface EventListener
```

When an object of this type is registered with the InAppMessageManager, its methods will be called to signal certain in app message events.

The interface has these methods.

#### didCloseMessage

```kotlin
abstract fun didCloseMessage(message: InAppMessage, action: InAppMessageCloseAction)
```

Called when the `InAppMessage` is dismissed.

**Parameters:**

| Name    | Type                      | Description                    |
| ------- | ------------------------- | ------------------------------ |
| message | `InAppMessage`            | The message that was dismissed |
| action  | `InAppMessageCloseAction` | How the message was closed     |

#### didShowMessage

```kotlin
abstract fun didShowMessage(message: InAppMessage)
```

Called when the `InAppMessage` is first displayed on the screen.

**Parameters:**

| Name    | Type           | Description                    |
| ------- | -------------- | ------------------------------ |
| message | `InAppMessage` | The message that was displayed |

#### shouldShowMessage

```kotlin
abstract fun shouldShowMessage(message: InAppMessage): Boolean
```

Called before an in-app message is presented. Return `false` to prevent the message from being displayed. To display the message later, call `InAppMessageManager.showMessage`. This works only if the message is still on the device and active.

**Parameters:**

| Name    | Type           | Description                       |
| ------- | -------------- | --------------------------------- |
| message | `InAppMessage` | The message about to be presented |

**Returns:** `Boolean`

## Methods

### setInAppMessageListener

```kotlin
abstract fun setInAppMessageListener(listener: InAppMessageManager.EventListener?)
```

Set a EventListener that will be called during In App Message life cycle events.

**Parameters:**

| Name     | Type                                 | Description                    |
| -------- | ------------------------------------ | ------------------------------ |
| listener | `InAppMessageManager.EventListener?` | The event listener to register |

---

### setStatusBarColor

```kotlin
abstract fun setStatusBarColor(@ColorInt color: Int)
```

Set the color of the In App Message Activity status bar on Android 21 or higher.

**Parameters:**

| Name  | Type            | Description                        |
| ----- | --------------- | ---------------------------------- |
| color | `@ColorInt Int` | The color value for the status bar |

---

### setTypeface

```kotlin
abstract fun setTypeface(typeface: Typeface?)
```

Set the font Typeface to be used for In app Messages.

**Parameters:**

| Name     | Type        | Description                                      |
| -------- | ----------- | ------------------------------------------------ |
| typeface | `Typeface?` | The Android Typeface to apply to in-app messages |

---

### showMessage

```kotlin
abstract fun showMessage(messageId: String)
```

Will display the InAppMessage with the matching id as long as certain conditions are met.

**Parameters:**

| Name      | Type     | Description                      |
| --------- | -------- | -------------------------------- |
| messageId | `String` | The ID of the message to display |
