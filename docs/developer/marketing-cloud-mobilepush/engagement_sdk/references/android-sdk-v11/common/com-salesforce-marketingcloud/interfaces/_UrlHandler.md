---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec9d7e31ddacfc95628e4474a5d71930f6ff80ad0d4376333e2544874beec275
title: UrlHandler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/common/com-salesforce-marketingcloud/interfaces/_UrlHandler.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/_UrlHandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b0da1a0cc574360f155c0360b9d0acbdbb00f550507b575e8421ba5ec3e2578
products:
  - Marketing Cloud Engagement
---
# UrlHandler

**Package:** `com.salesforce.marketingcloud`

**Type:** `fun interface`

**SDK Version:** 11.0.0

**Target:** androidJvm

**Module:** Common v1.0.0

## Description

This interface handles URL events from push notifications or in-app messages that require processing. It allows you to define custom behavior when users interact with URLs in Marketing Cloud messages.

## Declaration

```kotlin
fun interface UrlHandler
```

## Methods

### handleUrl

```kotlin
abstract fun handleUrl(
    context: Context,
    url: String,
    urlSource: String
): PendingIntent?
```

Returns the `PendingIntent` to execute when a push notification action containing a URL needs display.

**Parameters:**

- **context** (`Context`) - Android context
- **url** (`String`) - The URL to handle
- **urlSource** (`String`) - Source of the URL event

**Returns:**

`PendingIntent?` - Nullable PendingIntent for the notification action. Return `null` if you want the SDK to handle the URL using default behavior.

## Nested Types

### Companion

```kotlin
object Companion
```

A companion object for the UrlHandler interface. It defines these URL source constants, which the SDK passes as the `urlSource` argument of `handleUrl`.

#### ACTION

```kotlin
const val ACTION: String
```

URL source used in In-App-Messaging and as a fallback for Advanced Push actions that don't match a more specific type.

#### APP_OPEN

```kotlin
const val APP_OPEN: String
```

URL source indicating the Push action is of type `Action.OpenApp`, which opens the app with no associated URL. The `handleUrl` `url` parameter is empty for this source.

#### CLOUD_PAGE

```kotlin
const val CLOUD_PAGE: String
```

URL source indicating the URL points to a Marketing Cloud Cloud Page, originating from a Push action of type `Action.CloudPage`.

#### DEEPLINK

```kotlin
const val DEEPLINK: String
```

URL source indicating the URL is a deep link, originating from a Push action of type `Action.Deeplink`. Handle the URL with the app's deep link routing logic to navigate to the in-app destination.

## Usage

As a functional interface (fun interface), `UrlHandler` can be implemented using a lambda expression:

```kotlin
val urlHandler = UrlHandler { context, url, urlSource ->
    // Custom URL handling logic
    // Return a PendingIntent or null
    null
}
```
