---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 081afa45b4562509cef30c392314e0c7c752ae0c44213e310fa4b602b8703abd
title: liveAgent:clientChatQueuePosition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-liveagent-clientchatqueueposition.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchatqueueposition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3c6c9aca4e15ccb16fc8abb0b7b50e62a07a076ec64db73b881b1336c1639c9
products:
  - Salesforce Platform
---

# liveAgent:clientChatQueuePosition

A text label indicating a visitor's position within a queue for a chat session initiated via a button that uses push routing. (On buttons that use pull routing, this component has no effect.)

Must be used within `<liveAgent:clientChat>`.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`label`|String|A string specifying the label that appears to display the queue position; the default English label is "".| |24.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|

**See Also**  


-   [liveAgent:clientChat](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchat.md)

