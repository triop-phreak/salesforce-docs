---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c67d8d3b867af9ebc208e61d8043440d6dc8336f6f5f97fa24c902d83cea6160
title: aura:event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-aura-event.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-aura-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af4333f1b6371a0973423982ddbe955d9cc1208143fa6619feaba958e42575a7
products:
  - Salesforce Platform
---

# aura:event

An event is represented by the `aura:event` tag, which has the following attributes.

|Attribute|Type|Description|
|---------|----|-----------|
|`access`|String|Indicates whether the event can be extended or used outside of its own namespace. Possible values are `public` (default), and `global`.|
|`description`|String|A description of the event.|
|`extends`|Component|The event to be extended. For example, `extends="namespace:myEvent"`.|
|`type`|String|Required. Possible values are `COMPONENT` or `APPLICATION`.|

**See Also**  


-   [Communicating with Events](https://developer.salesforce.com/docs/platform/aura-platform/events/events-intro.md)
-   [Event Access Control](https://developer.salesforce.com/docs/platform/aura-platform/access/access-events.md)

