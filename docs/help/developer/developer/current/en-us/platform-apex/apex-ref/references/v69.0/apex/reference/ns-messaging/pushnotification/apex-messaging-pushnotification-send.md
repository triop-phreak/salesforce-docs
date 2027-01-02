---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b3c16fe72fe5038e60ab79b89e2f06f8f8a28b04503abd08aa2fe1beb15d5d1
title: send(application, users)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/pushnotification/apex-messaging-pushnotification-send.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-messaging-pushnotification-send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 095d957e9252d8c3d3095f8b65143f91b470eb8f615715dc685455cccab866f4
products:
  - Salesforce Platform
---

# send(application, users)

Sends a push notification message to the specified users.

## Signature

`public void send(String application, Set<String> users)`



## Parameters

-   **_application_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    The connected app API name. This corresponds to the mobile client app the notification should be sent to.

-   **_users_**:

    Type: [Set](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/set/apex-methods-system-set.md)

    A set of user IDs that correspond to the users the notification should be sent to.


## Example

See the [Push Notification Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-push-notification.md#example).

