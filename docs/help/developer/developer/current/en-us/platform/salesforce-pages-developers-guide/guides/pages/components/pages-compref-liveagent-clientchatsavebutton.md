---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55c0ede4a7deab7556d33282161ed0130ad7fc42822cdf90ad2340177e87dfc1
title: liveAgent:clientChatSaveButton
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-liveagent-clientchatsavebutton.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchatsavebutton.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf4b546206307295d90afd91485abdeed821993dadca8654731d7ff53bdbf177
products:
  - Salesforce Platform
---

# liveAgent:clientChatSaveButton

The button in a chat window a visitor clicks to save the chat transcript as a local file.

Must be used within `<liveAgent:clientChat>`. Each chat window can have multiple save buttons.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`label`|String|A string specifying the label that appears on the button; the default English label is "Save Chat".| |24.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|

**See Also**  


-   [liveAgent:clientChat](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-liveagent-clientchat.md)

