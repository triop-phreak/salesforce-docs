---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3c674f661e76393e8b3b80165edfbc72b5e5c5f29b71232bb80b59e6ca6839a
title: CustomHttpHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-customhttpheader.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-customhttpheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3325d4d328ecb3a086b6a2cc7dd7d403db0b84a352948c226682e50896c2a50a
products:
  - Salesforce Platform
---

# CustomHttpHeader

Represents a custom HTTP header that provides context information from Salesforce such as region, org details, or the role of the person viewing the external object. This object is available in API version 43.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CustomHttpHeader](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_customhttpheader.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`HeaderFieldName`|Header Field Name|string| |255| | |
|`HeaderFieldValue`|Header Field Value|string| |1000| | |
|`Id`|Custom HTTP Header ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

