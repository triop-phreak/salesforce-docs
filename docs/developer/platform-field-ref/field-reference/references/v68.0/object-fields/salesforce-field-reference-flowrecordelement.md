---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b41a6070910e4bda3a7de735fc1f451df1e47aac7a037db5616861b3d8fdae9
title: FlowRecordElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowrecordelement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowrecordelement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5df28056fc37fd353b28fe70018877411c689cf5be19a638d376b2180d1629b9
products:
  - Salesforce Platform
---

# FlowRecordElement

Represents a single element within a flow version. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowRecordElement](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowrecordelement.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`ElementName`|Element Name|string| |255| | |
|`FlowRecordVersionId`|Flow Version ID|reference| |18| | |
|`Id`|Flow Element ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Flow Element Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

