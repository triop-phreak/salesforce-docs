---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10323a78e18f587224f4104b499238d40a512b92f2d0ee20bf023b8c7f4729ed
title: Custom Event (Version 3.x)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-custom-event-v3.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-custom-event-v3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 776e73bb88d72868a3389918090b004a5c3b754c74dfe9e16a0657f5a07d9c08
products:
  - Data 360
---
# Custom Event (Version 3.x)

A custom event lets you track unique user interactions and send data that isn't covered by standard events. You can include a flexible payload of user-defined attributes to capture the specific details of an interaction. You can then map these attributes to a Custom Event Schema in Data 360 using the Mobile Schema naming conventions.

## Custom Event Example for iOS

Here's an example of a custom event that captures a user's gift preferences.

> **Note:** In this example, `mobileAppEvent` is a sample name parameter value. Set the `name` parameter to a value that matches the `developerName` defined in your [Custom Event Schema](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mobile-web-sdk-schema-quick-guide.html#event) in Data 360.

```nolang
CustomEvent(
    name: "mobileAppEvent",
    attributes: [
        "giftWrap" : true,
        "giftMessage" : "Happy Birthday",
        "giftWrapOptions": [
            "paperColor": "green",
            "ribbon": false
  ]
    ]
)
```

To see how a schema maps, see [Custom Event Schema](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-custom-event-schema.html).

## Custom Event Example for Android

Here's an example showing the same custom event for capturing a user's gift preferences on Android.

```nolang
EventManager.customEvent(
    name = "mobileAppEvent",
    attributes = mapOf(
        "gift" to mapOf(
            "message" to "Happy Birthday",
            "wrap" to true,
            "wrapOptions" to mapOf(
                "paper-color" to "green",
                "ribbon" to false
            )
        )
    )
)?.track()
```

Nested attribute keys are flattened using parent-child naming (for example, `gift.message` becomes `giftMessage`) per the schema mapping rules.
