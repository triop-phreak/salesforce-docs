---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16295b05e86a547d619bc93b42732576eb9de1f8dfa4ead2e24f137ccf30de61
title: chatter:followers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatter-followers.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatter-followers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87e8333207d495339ac7404b3163e1ef2daa2875ff2c5776cefd7aa7fe534f24
products:
  - Salesforce Platform
---

# chatter:followers

Displays the list of Chatter followers for a record. Note that Chatter components are unavailable for Visualforce pages on Force.com sites. Ext JS versions less than 3 should not be included on pages that use this component.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`entityId`|id|Entity ID of the record for which to display the list of followers; for example, Contact.Id|Yes|20.0||
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|

**See Also**  


-   [chatter:follow](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatter-follow.md)

