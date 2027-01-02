---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d35ce2371ac4c59d747036371b5d3efbacb4cfca661f98db0c8ac73dd621ceb1
title: PushNotification(payload)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/pushnotification/apex-messaging-pushnotification-ctor-2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-messaging-pushnotification-ctor-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31a2d9cc44af6218b84b05501f435a66857bfcfc819909b3ed3dd481d0521ccc
products:
  - Salesforce Platform
---

# PushNotification(payload)

Creates a new instance of the `Messaging.PushNotification` class using the specified payload parameters as key-value pairs. When you use this constructor, you don’t need to call `setPayload` to set the payload.

## Signature


```apex
public PushNotification(Map<String,Object> payload)
```



## Parameters

-   **_payload_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md), Object\>

    The payload, expressed as a map of key-value pairs.


