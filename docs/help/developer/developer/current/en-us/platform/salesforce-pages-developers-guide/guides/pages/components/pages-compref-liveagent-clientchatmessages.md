---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b023265c5315532b80c5c526acc2ae5d530e740e78c3c5464a9cc26005ca8cd6
title: liveAgent:clientChatMessages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-liveagent-clientchatmessages.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchatmessages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50c1a57e386fd6e88557475a7bd826088314ab2e6d08b8131749cfa6bf5ceb84
products:
  - Salesforce Platform
---

# liveAgent:clientChatMessages

The area in a chat window that displays system status messages (such as "Chat session has been disconnected").

Must be used within `<liveAgent:clientChat>`. Each chat window can have only one message area.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|

**See Also**  


-   [liveAgent:clientChat](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchat.md)

