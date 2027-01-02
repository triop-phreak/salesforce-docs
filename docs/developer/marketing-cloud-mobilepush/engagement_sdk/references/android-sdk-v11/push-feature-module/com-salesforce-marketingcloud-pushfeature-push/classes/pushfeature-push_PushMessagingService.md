---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fae6aad7b503c24759e874dd040dffb68ad7e86b7b0323384058856530a46af3
title: PushMessagingService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature-push/classes/pushfeature-push_PushMessagingService.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature-push_PushMessagingService.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c824fa16354f7bc0ff4778727001e29253752e35c09ee3e309bc28da06c25e9
products:
  - Marketing Cloud Engagement
---
# PushMessagingService

## Package

`com.salesforce.marketingcloud.pushfeature.push`

## Module

Push Feature Module v2.0.0

## SDK

Salesforce Marketing Cloud Unified SDK 11.0.0

---

## Class Declaration

```kotlin
class PushMessagingService : FirebaseMessagingService
```

## Description

A Firebase Cloud Messaging service implementation for handling push notifications within the PushFeature module.

This service extends `FirebaseMessagingService` to provide integration between Firebase Cloud Messaging and the PushFeature module, managing token refresh events and incoming push messages.

### Key Responsibilities

- Handling new FCM token generation
- Processing incoming push messages
- Forwarding events to the PushFeature module
- Logging and error handling for FCM events

### Integration

- Extends `FirebaseMessagingService` for FCM integration
- Integrates with PushFeature module for token management
- Provides logging through SFMC SDK logging system
- Supports testing through visible methods

### Lifecycle

This service is managed by the Android system and Firebase SDK. It will be automatically started when FCM events occur.

### Since

1.0.0

### See Also

- `FirebaseMessagingService`
- `PushFeature`
- `PushMessageManager`

---

## Constructors

### PushMessagingService

```kotlin
constructor()
```

Default constructor for the service.

---

## Methods

### onMessageReceived

```kotlin
open override fun onMessageReceived(message: RemoteMessage)
```

Called when a new push message is received.

**Parameters:**

- `message: RemoteMessage` - The incoming remote message from FCM

---

### onNewToken

```kotlin
open override fun onNewToken(token: String)
```

Called when a new FCM token is generated.

**Parameters:**

- `token: String` - The new FCM registration token

---

## Usage Example

To use this service in your Android application, add it to your `AndroidManifest.xml`:

```xml
<service
    android:name="com.salesforce.marketingcloud.pushfeature.push.PushMessagingService"
    android:exported="false">
    <intent-filter>
        <action android:name="com.google.firebase.MESSAGING_EVENT" />
    </intent-filter>
</service>
```
