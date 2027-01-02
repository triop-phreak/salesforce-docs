---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d64da42265d90f1e3bed7903603d581f909a5058f713d732cc164f612ba46abd
title: RegistrationManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-registration/interfaces/registration_RegistrationManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/registration_RegistrationManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95366982c548c4e9c55ff9e4eed92653b55f80b396c071c32460e32eb38d88f6
products:
  - Marketing Cloud Engagement
---
# RegistrationManager

## Overview

```kotlin
interface RegistrationManager
```

The RegistrationManager interface provides methods for managing SDK registration, including contact keys, attributes, tags, and push notification settings in the Salesforce Marketing Cloud SDK.

## Nested Types

### Editor

```kotlin
interface Editor
```

This class handles the setting of customer configurable values in the SDK.

#### addTag

```kotlin
@NonNull
abstract fun addTag(@NonNull tag: String): RegistrationManager.Editor
```

Adds the provided tag to the registration.

**Parameters:**

- `tag` (`String`) - The tag to add to your Marketing Cloud configuration

**Returns:** `RegistrationManager.Editor`

#### addTags

```kotlin
@NonNull
abstract fun addTags(@NonNull tags: Iterable<String>): RegistrationManager.Editor
@NonNull
abstract fun addTags(@NonNull tags: Array<String>): RegistrationManager.Editor
```

Adds the provided tags to the registration.

**Parameters:**

- `tags` (`Iterable<String>` or `Array<String>`) - The tags to add to your Marketing Cloud configuration

**Returns:** `RegistrationManager.Editor`

#### clearTags

```kotlin
@NonNull
abstract fun clearTags(): RegistrationManager.Editor
```

Removes all customer-configured tags.

**Returns:** `RegistrationManager.Editor`

#### commit

```kotlin
abstract fun commit(): Boolean
```

You must call this method to store your changes locally and transmit them to the Marketing Cloud servers.

**Returns:** `true` if the data was saved successfully and the registration was scheduled for delivery to the Marketing Cloud servers.

#### removeTag

```kotlin
@NonNull
abstract fun removeTag(@NonNull tag: String): RegistrationManager.Editor
```

Removes the provided tag from the tags in your registration.

**Parameters:**

- `tag` (`String`) - The tag to remove from the registration

**Returns:** `RegistrationManager.Editor`

#### removeTags

```kotlin
@NonNull
abstract fun removeTags(@NonNull tags: Iterable<String>): RegistrationManager.Editor
@NonNull
abstract fun removeTags(@NonNull tags: Array<String>): RegistrationManager.Editor
```

Removes the provided tags from the registration.

**Parameters:**

- `tags` (`Iterable<String>` or `Array<String>`) - The tags to remove

**Returns:** `RegistrationManager.Editor`

#### setSignedString

```kotlin
@NonNull
abstract fun setSignedString(@Nullable @Size(min = 1) signedString: String): RegistrationManager.Editor
```

Sets the signed string in the SDK. The SDK passes the value to the Marketing Cloud servers, where it can be used to authenticate devices or contacts. Setting this value to `null` removes the field from the registration. The SDK passes all other non-empty string values as-is and ignores empty values. Before you use this feature, ask your account manager to enable it on your account.

**Parameters:**

- `signedString` (`String`) - `null` or any non-empty string

**Returns:** `RegistrationManager.Editor`

### RegistrationEventListener

```kotlin
interface RegistrationEventListener
```

Interface for receiving registration-related events.

#### onRegistrationReceived

```kotlin
abstract fun onRegistrationReceived(@NonNull registration: Registration)
```

Called when the SDK receives a registration.

**Parameters:**

- `registration` (`Registration`) - The received registration

## Methods

### edit

```kotlin
@NonNull
abstract fun edit(): RegistrationManager.Editor
```

Returns an instance of Editor which can be used to update the SDK's configurable values including contact key, attributes, and tags.

**Returns:** An Editor instance for modifying registration values

---

### getAttributes

```kotlin
@NonNull
abstract fun getAttributes(): Map<String, String>
```

Getter for attributes map.

**Returns:** Map of attribute key-value pairs

---

### getContactKey

```kotlin
@Nullable
abstract fun getContactKey(): String
```

Getter for contactKey, formerly known as SubscriberKey in the SDK.

**Returns:** The current contact key, or null if not set

---

### getDeviceId

```kotlin
@NonNull
abstract fun getDeviceId(): String
```

Getter for the running device's unique identifier.

**Returns:** The device's unique identifier

---

### getSignedString

```kotlin
@Nullable
abstract fun getSignedString(): String
```

Getter for 'Signed String'

**Returns:** The signed string value, or null if not available

---

### getSystemToken

```kotlin
@Nullable
abstract fun getSystemToken(): String
```

Getter for Google's Push Notification Token

**Returns:** The push notification token, or null if not available

---

### getTags

```kotlin
@NonNull
abstract fun getTags(): Set<String>
```

Getter for tags

**Returns:** Set of tags associated with the registration

---

### isPushEnabled

```kotlin
abstract fun isPushEnabled(): Boolean
```

Checks if push notifications are currently enabled for this device.

**Returns:** true if push is enabled, false otherwise

---

### registerForRegistrationEvents

```kotlin
abstract fun registerForRegistrationEvents(@NonNull listener: RegistrationManager.RegistrationEventListener)
```

Register a registrationEventListener that will be notified when Registration related events happen.

**Parameters:**

- `listener` - The RegistrationEventListener to register

---

### unregisterForRegistrationEvents

```kotlin
abstract fun unregisterForRegistrationEvents(@NonNull listener: RegistrationManager.RegistrationEventListener)
```

Unregister a registrationEventListener

**Parameters:**

- `listener` - The RegistrationEventListener to unregister
