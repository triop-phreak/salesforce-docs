---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c77c25e3be3850f31f2c1d820409a6888c529aa7df7adf18e1ca5b8e0509937
title: Registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/mobile-app-messaging-sdk/com-salesforce-marketingcloud-mobileappmessaging-registration/classes/mobileappmessaging-registration_Registration.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mobileappmessaging-registration_Registration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a90e2d78fd5d9f025157d3a1d477f126224679794e4c32db47083ee62e9fdf2d
products:
  - Marketing Cloud Engagement
---
# Registration

**Package:** `com.salesforce.marketingcloud.mobileappmessaging.registration`

**SDK Version:** 11.0.0

## Description

A data class representing a device registration record for the Salesforce Marketing Cloud Mobile App Messaging SDK. Contains device information, app details, user attributes, and a lazily calculated hash value.

## Declaration

```kotlin
data class Registration
```

## Parameters

| Parameter                   | Type                | Description                                       |
| --------------------------- | ------------------- | ------------------------------------------------- |
| `eventId`                   | String              | Unique identifier for this registration event     |
| `registrationId`            | String              | Unique identifier for the registration session    |
| `deviceId`                  | String              | Unique device identifier                          |
| `dateTimeInDevice`          | String              | Timestamp when registration was created on device |
| `deviceSystemToken`         | String?             | Push notification token for the device            |
| `pushEnabled`               | Boolean             | Whether push notifications are enabled            |
| `deviceTimeZone`            | String              | Device's timezone                                 |
| `deviceModel`               | String?             | Device model information                          |
| `devicePlatform`            | String              | Device platform (e.g., "Android", "iOS")          |
| `deviceVersion`             | String?             | Device OS version                                 |
| `sdkVersion`                | String?             | Marketing Cloud SDK version                       |
| `mobileAppId`               | String              | Application identifier                            |
| `mobileAppName`             | String?             | Human-readable application name                   |
| `mobileAppVersion`          | String?             | Application version                               |
| `locale`                    | String              | Device locale setting                             |
| `attributes`                | Map<String, String> | Custom key-value attributes for the user/device   |
| `partyIdentificationNumber` | String?             | User's party identification number                |
| `partyIdentificationType`   | String?             | Type of party identification                      |
| `partyIdentificationName`   | String?             | User's party identification name                  |

## Properties

### attributes

```kotlin
val attributes: Map<String, String>
```

### dateTimeInDevice

```kotlin
val dateTimeInDevice: String
```

### deviceId

```kotlin
val deviceId: String
```

### deviceModel

```kotlin
val deviceModel: String?
```

### devicePlatform

```kotlin
val devicePlatform: String
```

### deviceSystemToken

```kotlin
val deviceSystemToken: String?
```

### deviceTimeZone

```kotlin
val deviceTimeZone: String
```

### deviceVersion

```kotlin
val deviceVersion: String?
```

### locale

```kotlin
val locale: String
```

### mobileAppId

```kotlin
val mobileAppId: String
```

### mobileAppName

```kotlin
val mobileAppName: String?
```

### mobileAppVersion

```kotlin
val mobileAppVersion: String?
```

### partyIdentificationName

```kotlin
val partyIdentificationName: String?
```

### partyIdentificationNumber

```kotlin
val partyIdentificationNumber: String?
```

### partyIdentificationType

```kotlin
val partyIdentificationType: String?
```

### pushEnabled

```kotlin
val pushEnabled: Boolean
```

### sdkVersion

```kotlin
val sdkVersion: String?
```

## Nested Types

### Companion

```kotlin
object Companion
```

## Platform

- **Target:** androidJvm
