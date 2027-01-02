---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dda0caae5f264c9d485aa59124822887c00c9487b43569dea9daf65cff742e8
title: liveAgent:clientChatLogAlertMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-liveagent-clientchatlogalertmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchatlogalertmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78d20e7b75eac62fd542f397e512ca0b5d5a2171422f6b99e31c307c65ebfe1d
products:
  - Salesforce Platform
---

# liveAgent:clientChatLogAlertMessage

The area in a chat window that displays the idle time-out alert (customer warning) to a visitor.

Must be used within `<liveAgent:clientChat>`. Each chat window can have only one idle time-out alert.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`autoResizeElementId`|String|Specifies the ID of the sibling HTML element that should be dynamically resized when the chat log alert height changes.| |35.0||
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|
|`respondToChatLabel`|String|A string specifying the label that appears on the chat window title during the customer time-out warning; the default English label is "Respond to Chat"| |35.0||
|`respondWithinTimeLabel`|String|A string specifying the label that appears as a warning during customer time-out; the default English label is "Are you still there? Please respond within \<span id="liveAgentChatLogAlertTimer">{Time}\</span> or this chat will time out." {Time} presents a countdown timer to the visitor.| |35.0||

**See Also**  


-   [liveAgent:clientChat](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchat.md)

