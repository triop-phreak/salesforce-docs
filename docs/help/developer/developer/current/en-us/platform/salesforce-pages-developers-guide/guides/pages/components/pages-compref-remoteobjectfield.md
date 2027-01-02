---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c4dadf0ef89f2dc41d9d9ab2c88c840ed113f582765a97fb9e2b7bd15a6c2d2
title: apex:remoteObjectField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-remoteobjectfield.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-remoteobjectfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be087e901b7749411c22102b7e79057a96c37056e2d8a0a1850361c5cb5c5066
products:
  - Salesforce Platform
---

# apex:remoteObjectField

Defines the fields to load for an sObject. Fields defined using this component, instead of the `fields` attribute of `<apex:remoteObjectModel>`, can have a shorthand name, which allows the use of a "nickname" for the field in client-side JavaScript code, instead of the full API name. Use as child of `<apex:remoteObjectModel>`.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`jsShorthand`|String|The shorthand, or nickname, that can be used instead of the full field name in JavaScript code.| |43.0||
|`name`|String|The API name of the sObject field.|Yes|43.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|

**See Also**  


-   [apex:remoteObjectModel](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-remoteobjectmodel.md)
-   [apex:remoteObjects](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-remoteobjects.md)
-   [Visualforce Remote Objects](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/javascript/pages-remote-objects.md)

