---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 312d9da9e24032115b9a17c1f7f485d560cb51d296bf0c4db1a62e3d61c4811d
title: apple(alert, sound, badgeCount, userData)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/pushnotificationpayload/apex-messaging-pushnotificationpayload-apple.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-messaging-pushnotificationpayload-apple.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b6361dbe332d736fe9b4c71866b90bbf78e7b2a447a400c070b213a1bbb918a
products:
  - Salesforce Platform
---

# apple(alert, sound, badgeCount, userData)

Helper method that creates a valid Apple payload from the specified arguments.

## Signature

`public static Map<String,Object> apple(String alert, String sound, Integer badgeCount, Map<String,Object> userData)`

## Parameters

-   **_alert_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    Notification message to be sent to the mobile client.

-   **_sound_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    Name of a sound file to be played as an alert. This sound file should be in the mobile application bundle.

-   **_badgeCount_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md)

    Number to display as the badge of the application icon.

-   **_userData_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md), Object\>

    Map of key-value pairs that contains any additional data used to provide context for the notification. For example, it can contain IDs of the records that caused the notification to be sent. The mobile client app can use these IDs to display these records.


## Return Value

Type:[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md), Object>

Returns a formatted payload that includes all of the specified arguments.

## Usage

To generate a valid payload, you must provide a value for at least one of the following parameters: `alert`, `sound`, `badgeCount`.

## Example

See the [Push Notification Example](https://developer.salesforce.com/docs/platform/apex-ref/references/pushnotification/apex-classes-push-notification.md#example).

