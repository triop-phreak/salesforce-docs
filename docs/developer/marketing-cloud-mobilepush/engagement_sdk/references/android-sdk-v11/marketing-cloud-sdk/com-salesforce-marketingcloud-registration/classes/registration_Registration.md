---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 304406d41dd93a15104d08ca98ebe7011439aaf6669578e4c7f88ab090ca7af7
title: Registration Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-registration/classes/registration_Registration.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/registration_Registration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f1b1176c134aa64154c29ad8979d740ef881f743a85d4f8ed4955c587ae57f2
products:
  - Marketing Cloud Engagement
---
# Registration Class

## Package

`com.salesforce.marketingcloud.registration`

## Class Definition

```kotlin
data class Registration
```

A data class representing device registration information for the Salesforce Marketing Cloud SDK.

## Properties

### appId

```kotlin
@JvmField
val appId: String
```

The application identifier.

### appVersion

```kotlin
@JvmField
val appVersion: String
```

The version of the application.

### attributes

```kotlin
@JvmField
val attributes: Map<String, String>
```

A map of custom attributes associated with the registration.

### contactKey

```kotlin
@JvmField
val contactKey: String?
```

The contact key identifier (nullable).

### deviceId

```kotlin
@JvmField
val deviceId: String
```

The unique device identifier.

### dst

```kotlin
@JvmField
val dst: Boolean
```

Daylight saving time indicator.

### hwid

```kotlin
@JvmField
val hwid: String
```

Hardware identifier.

### locale

```kotlin
@JvmField
val locale: String
```

The device locale setting.

### locationEnabled

```kotlin
@JvmField
val locationEnabled: Boolean
```

Indicates whether location services are enabled.

### platform

```kotlin
@JvmField
val platform: String
```

The platform name (e.g., Android).

### platformVersion

```kotlin
@JvmField
val platformVersion: String
```

The version of the platform/OS.

### proximityEnabled

```kotlin
@JvmField
val proximityEnabled: Boolean
```

Indicates whether proximity features are enabled.

### pushEnabled

```kotlin
@JvmField
val pushEnabled: Boolean
```

Indicates whether push notifications are enabled.

### sdkVersion

```kotlin
@JvmField
val sdkVersion: String
```

The version of the Marketing Cloud SDK.

### signedString

```kotlin
@JvmField
val signedString: String?
```

A signed string for authentication (nullable).

### systemToken

```kotlin
@JvmField
val systemToken: String?
```

The system token for push notifications (nullable).

### tags

```kotlin
@JvmField
val tags: Set<String>
```

A set of tags associated with the registration.

### timeZone

```kotlin
@JvmField
val timeZone: Int
```

The time zone offset in minutes.

## Methods

Each property has a corresponding getter method with the same name:

### appId()

```kotlin
fun appId(): String
```

Returns the application identifier.

### appVersion()

```kotlin
fun appVersion(): String
```

Returns the application version.

### attributes()

```kotlin
fun attributes(): Map<String, String>
```

Returns the attributes map.

### contactKey()

```kotlin
fun contactKey(): String?
```

Returns the contact key (nullable).

### deviceId()

```kotlin
fun deviceId(): String
```

Returns the device identifier.

### dst()

```kotlin
fun dst(): Boolean
```

Returns the daylight saving time status.

### hwid()

```kotlin
fun hwid(): String
```

Returns the hardware identifier.

### locale()

```kotlin
fun locale(): String
```

Returns the locale.

### locationEnabled()

```kotlin
fun locationEnabled(): Boolean
```

Returns the location enabled status.

### platform()

```kotlin
fun platform(): String
```

Returns the platform name.

### platformVersion()

```kotlin
fun platformVersion(): String
```

Returns the platform version.

### proximityEnabled()

```kotlin
fun proximityEnabled(): Boolean
```

Returns the proximity enabled status.

### pushEnabled()

```kotlin
fun pushEnabled(): Boolean
```

Returns the push enabled status.

### sdkVersion()

```kotlin
fun sdkVersion(): String
```

Returns the SDK version.

### signedString()

```kotlin
fun signedString(): String?
```

Returns the signed string (nullable).

### systemToken()

```kotlin
fun systemToken(): String?
```

Returns the system token (nullable).

### tags()

```kotlin
fun tags(): Set<String>
```

Returns the set of tags.

### timeZone()

```kotlin
fun timeZone(): Int
```

Returns the time zone offset.

## Platform Target

- **androidJvm** - This class is available for Android/JVM targets only.
