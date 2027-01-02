---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f40af93d2347224dfe98b6ce82e85129bff69b596f8a43b87808a03c28a97c4
title: apex:remoteObjects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-remoteobjects.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-remoteobjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee12777f2952d420e534f3bb29aaff7112e538fd376b1f2b08d8debe149f232
products:
  - Salesforce Platform
---

# apex:remoteObjects

Use this component, along with child `<apex:remoteObjectModel>` and `<apex:remoteObjectField>` components, to specify the sObjects and fields to access using Visualforce Remote Objects. These components generate models in JavaScript that you can use for basic create, select, update, and delete operations in your client-side JavaScript code.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`create`|String|$RemoteAction override for the create method. Applies to all remote object types.| |43.0||
|`delete`|String|$RemoteAction override for the create method. Applies to all remote object types.| |43.0||
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`jsNamespace`|String|The JavaScript namespace for the generated models.| |43.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|
|`retrieve`|String|$RemoteAction override for the retrieve method. Applies to all remote object types.| |43.0||
|`update`|String|$RemoteAction override for the create method. Applies to all remote object types.| |43.0||

**See Also**  


-   [apex:remoteObjectField](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-remoteobjectfield.md)
-   [apex:remoteObjectModel](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-remoteobjectmodel.md)
-   [Visualforce Remote Objects](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/javascript/pages-remote-objects.md)

