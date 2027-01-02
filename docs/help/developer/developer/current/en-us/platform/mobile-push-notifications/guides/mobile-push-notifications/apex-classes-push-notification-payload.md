---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87343a861d8a881a3f090e4c98d2681178c91e6475431d5fb5c5d0d0005a150c
title: PushNotificationPayload Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/apex-classes-push-notification-payload.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/apex-classes-push-notification-payload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74e10d05ddabcf785a89de10802a72660c6c6b2d188a13f0d48da9060ba7346a
products:
  - Mobile App
---

# PushNotificationPayload Class

Contains methods to create the notification message payload for an Apple device.

## Namespace

[Messaging](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Messaging.htm)

## Usage

Apple has specific requirements for the notification payload. and this class has helper methods to create the payload. For more information on Apple’s payload parameters, search for “Apple Push Notification Service” at [https://developer.apple.com/library/mac/documentation/](https://developer.apple.com/library/mac/documentation/).

## Example

See the [Push Notification Example](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_push_notification.htm) .

The following are the methods for `PushNotificationPayload`. All are global static methods.

## apple(alert, sound, badgeCount, userData)

Helper method that creates a valid Apple payload from the specified arguments.

### Signature

`public static Map<String,Object> apple(String alert, String sound, Integer badgeCount, Map<String,Object> userData)`

### Parameters

- **alert**:

  Type: String

  Notification message to be sent to the mobile client.

- **sound**:

  Type: String

  Name of a sound file to be played as an alert. This sound file should be in the mobile application bundle.

- **badgeCount**:

  Type: Integer

  Number to display as the badge of the application icon.

- **userData**:

  Type: Map\<String, Object\>

  Map of key-value pairs that contains any additional data used to provide context for the notification. For example, it can contain IDs of the records that caused the notification to be sent. The mobile client app can use these IDs to display these records.

### Return Value

Type: Map\<String, Object>

Returns a formatted payload that includes all of the specified arguments.

### Usage

To generate a valid payload, you must provide a value for at least one of the following parameters: `alert`, `sound`, `badgeCount`.

### Example

See the [Push Notification Example](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_push_notification.htm).

## apple(alertBody, actionLocKey, locKey, locArgs, launchImage, sound, badgeCount, userData)

Helper method that creates a valid Apple payload from the specified arguments.

### Signature

`public static Map<String,Object> apple(String alertBody, String actionLocKey, String locKey, String[] locArgs, String launchImage, String sound, Integer badgeCount, Map<String,Object> userData)`

### Parameters

- **alertBody**:

  Type: String

  Text of the alert message.

- **actionLocKey**:

  Type: String

  If a value is specified for the actionLocKey argument, an alert with two buttons is displayed. The value is a key to get a localized string in a Localizable.strings file to use for the right button’s title.

- **locKey**:

  Type: String

  Key to an alert-message string in a Localizable.strings file for the current localization.

- **locArgs**:

  Type: List \<String\>

  Variable string values to appear in place of the format specifiers in locKey.

- **launchImage**:

  Type: String

  File name of an image file in the application bundle.

- **sound**:

  Type: String

  Name of a sound file to be played as an alert. This sound file should be in the mobile application bundle.

- **badgeCount**:

  Type: Integer

  Number to display as the badge of the application icon.

- **userData**:

  Type: Map \<String, Object\>

  Map of key-value pairs that contains any additional data used to provide context for the notification. For example, it can contain IDs of the records that caused the notification to be sent. The mobile client app can use these IDs to display these records.

### Return Value

Type: Map \<String, Object>

Returns a formatted payload that includes all of the specified arguments.

### Usage

To generate a valid payload, you must provide a value for at least one of the following parameters: `alert`, `sound`, `badgeCount`.
