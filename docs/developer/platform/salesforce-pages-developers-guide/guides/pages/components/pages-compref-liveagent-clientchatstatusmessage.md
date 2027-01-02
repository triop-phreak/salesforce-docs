---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5817306a274633054f5bcfc77ecbb9dd7a1b42ac2e0fbab321d0085dc4e629d
title: liveAgent:clientChatStatusMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-liveagent-clientchatstatusmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchatstatusmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f1339627764fff432680684dc001c827fbc4a5c71c0036a564b7b92e1671ecb
products:
  - Salesforce Platform
---

# liveAgent:clientChatStatusMessage

The area in a chat window that displays system status messages (such as "You are being reconnected").

Must be used within `<liveAgent:clientChat>`. Each chat window can have only one status message area.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`reconnectingLabel`|String|A string specifying the label that appears when there is network latency or disruption; the default English label is "You've been disconnected from the agent. Please wait while we attempt to re-establish the connection..."| |27.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|

**See Also**  


-   [liveAgent:clientChat](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchat.md)

