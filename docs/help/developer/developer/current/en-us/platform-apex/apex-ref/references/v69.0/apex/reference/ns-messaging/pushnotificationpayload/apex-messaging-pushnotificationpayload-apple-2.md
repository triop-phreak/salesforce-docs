---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d9daf30198534f70d90939a400b35fd67f4b024995b67665d112792f4342df2
title: apple(alertBody, actionLocKey, locKey, locArgs, launchImage, sound, badgeCount, userData)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/pushnotificationpayload/apex-messaging-pushnotificationpayload-apple-2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-messaging-pushnotificationpayload-apple-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1328832b285a88a05430da4c4229a28133a019ae1aa534abb8157a213ca5e9c
products:
  - Salesforce Platform
---

# apple(alertBody, actionLocKey, locKey, locArgs, launchImage, sound, badgeCount, userData)

Helper method that creates a valid Apple payload from the specified arguments.

## Signature

`public static Map<String,Object> apple(String alertBody, String actionLocKey, String locKey, String[] locArgs, String launchImage, String sound, Integer badgeCount, Map<String,Object> userData)`

## Parameters

-   **_alertBody_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    Text of the alert message.

-   **_actionLocKey_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    If a value is specified for the _actionLocKey_ argument, an alert with two buttons is displayed. The value is a key to get a localized string in a `Localizable.strings` file to use for the right button’s title.

-   **_locKey_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    Key to an alert-message string in a `Localizable.strings` file for the current localization.

-   **_locArgs_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)\>

    Variable string values to appear in place of the format specifiers in _locKey_.

-   **_launchImage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    File name of an image file in the application bundle.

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

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md), Object>

Returns a formatted payload that includes all of the specified arguments.

## Usage

To generate a valid payload, you must provide a value for at least one of the following parameters: `alert`, `sound`, `badgeCount`.

