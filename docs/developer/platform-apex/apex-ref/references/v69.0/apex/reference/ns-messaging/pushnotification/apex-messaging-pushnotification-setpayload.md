---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9af279a370f2b06b4de9ecb2cda03e35ba9c8e1b04c620dcfed1d87617c58b9
title: setPayload(payload)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/pushnotification/apex-messaging-pushnotification-setpayload.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-messaging-pushnotification-setpayload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdca6908a32b3150065cd94ecd6b6161b5f89ad199009f0d3264394d6bf97928
products:
  - Salesforce Platform
---

# setPayload(payload)

Sets the payload of the push notification message.

## Signature

`public void setPayload(Map<String,Object> payload)`

## Parameters

-   **_payload_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md), Object\>

    The payload, expressed as a map of key-value pairs.

    Payload parameters can be different for each mobile OS vendor. For more information on Apple's payload parameters, search for "Apple Push Notification Service" at [https://developer.apple.com/library/mac/documentation/](https://developer.apple.com/library/mac/documentation).

    To create the payload for an Apple device, see the [PushNotificationPayload Class](https://developer.salesforce.com/docs/platform/apex-ref/references/pushnotificationpayload/apex-classes-push-notification-payload.md).


## Example

See the [Push Notification Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-push-notification.md#example).

