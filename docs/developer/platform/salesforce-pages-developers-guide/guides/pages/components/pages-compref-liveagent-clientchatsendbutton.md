---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3626bb129500d505ff07d2771891e12c782aeaf438ccda539d54f0e4df209a0e
title: liveAgent:clientChatSendButton
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-liveagent-clientchatsendbutton.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchatsendbutton.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b48469c4994eb9ee470b1b83bf98f10d299273db4e064bc5998ea7a6d8b684b8
products:
  - Salesforce Platform
---

# liveAgent:clientChatSendButton

The button in a chat window a visitor clicks to send a chat message to an agent.

Must be used within `<liveAgent:clientChat>`. Each chat window can have multiple send buttons.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`label`|String|A string specifying the label that appears on the button; the default English label is "Send".| |24.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|

**See Also**  


-   [liveAgent:clientChat](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchat.md)

