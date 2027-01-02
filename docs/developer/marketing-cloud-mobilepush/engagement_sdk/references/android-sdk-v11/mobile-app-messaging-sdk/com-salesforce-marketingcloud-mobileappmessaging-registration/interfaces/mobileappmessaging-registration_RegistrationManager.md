---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca7935a89e367bcdf9da3f5f0d74cfacfeaeffa7207d942037d6c2f8b7e1011e
title: RegistrationManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/mobile-app-messaging-sdk/com-salesforce-marketingcloud-mobileappmessaging-registration/interfaces/mobileappmessaging-registration_RegistrationManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mobileappmessaging-registration_RegistrationManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3950f1389f79dd5e4abdffc4b3ddea90ea763e029acf5268922a2346725cdb40
products:
  - Marketing Cloud Engagement
---
# RegistrationManager

**Package:** `com.salesforce.marketingcloud.mobileappmessaging.registration`  
**Platform:** androidJvm  
**SDK Version:** 11.0.0

## Overview

```kotlin
interface RegistrationManager
```

An interface that manages device registration data within the MobileAppMessaging module.

This interface provides access to device registration details, party identification information, and event notifications for registration updates. It serves as the primary API for registration-related operations.

---

## Nested Types

### RegistrationEventListener

```kotlin
fun interface RegistrationEventListener
```

A functional interface for listening to registration events.

#### onRegistrationReceived

```kotlin
abstract fun onRegistrationReceived(responseBody: JSONObject)
```

Called when a successful registration update is received with a valid response.

**Parameters:**

- `responseBody` - The `JSONObject` response body of the registration update.

---

## Functions

### getDeviceId

```kotlin
abstract fun getDeviceId(): String
```

Retrieves the device identifier.

**Returns:** A `String` containing the device ID.

---

### registerForRegistrationEvents

```kotlin
abstract fun registerForRegistrationEvents(
    listener: RegistrationManager.RegistrationEventListener
)
```

Registers a listener to receive registration update events.

**Parameters:**

- `listener` - The `RegistrationEventListener` to register for receiving events.

---

### unregisterForRegistrationEvents

```kotlin
abstract fun unregisterForRegistrationEvents(
    listener: RegistrationManager.RegistrationEventListener
)
```

Removes a previously registered listener.

**Parameters:**

- `listener` - The `RegistrationEventListener` to unregister from receiving events.
