---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07386dfbf883551e07411bd40459fe60681f71e7697520b0a076ac2d14544a6e
title: FlowTestView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowtestview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowtestview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6abc68879f84bf447177ede52807300a33f40abb8ea93a2106c46d8ae9e77384
products:
  - Salesforce Platform
---

# FlowTestView

Represents the description of a flow test associated with a flow definition. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowTestView](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowtestview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DurableId`|Durable ID|string| |255| | |
|`FlowDefinitionViewId`|Flow Definition View ID|string| |512| | |
|`FlowTestApiName`|Flow Test API Name|string| |255| | |
|`FlowTestLabel`|Flow Test Label|string| |255| | |
|`Id`|Flow Test View ID|id| |18| | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |

