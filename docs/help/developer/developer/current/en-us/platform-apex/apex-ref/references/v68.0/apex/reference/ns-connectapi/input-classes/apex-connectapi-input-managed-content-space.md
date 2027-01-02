---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35f629cc7a3bd718b0d4b8d619068a7b8e5e8e9adfbbc3fe93c5cb7b6d2dd57b
title: ConnectApi.ManagedContentSpaceInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-space.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-space.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b852f701666983aa9bf5979e074bab5fdea0564befbfe15ec5f6b0e76e33164
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentSpaceInput

Create a managed content space.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the managed content space.|Optional|64.0|
|`defaultLanguage`|String|Default language of the managed content space.|Optional|64.0|
|`description`|String|Description of the managed content space.|Optional|64.0|
|`name`|String|Name of the managed content space.|Required|64.0|
|`spaceType`|[`ConnectApi.ConnectManagedContentSpaceType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentspacetype)|Type of managed content space. Values are:<ul><li>`Content`</li><li>`Marketing`</li></ul>|Optional|64.0|

**See Also**  


-   [postManagedContentSpace(ManagedContentSpaceInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontentspaces-static-methods.md#postmanagedcontentspacemanagedcontentspaceinput)

