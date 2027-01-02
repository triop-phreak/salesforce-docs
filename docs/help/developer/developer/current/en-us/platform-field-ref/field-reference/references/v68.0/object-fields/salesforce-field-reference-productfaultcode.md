---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 044e7f36753f808e27357bd9d60f1cd699574a727611a4fafd8f5b582c772721
title: ProductFaultCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productfaultcode.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productfaultcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c204461f4e3a186abd9abdec867f23438d5b89afd8088aa6595f8d0f574838a9
products:
  - Salesforce Platform
---

# ProductFaultCode

Represents a relationship between a product or product family and the fault code. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductFaultCode in the *Automotive Cloud Developer Guide* and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FaultCodeId`|Code Set ID|reference| |18| | |
|`Id`|Product Fault Code ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductFamily`|Product Family|picklist| |40| | |
|`ProductId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductFaultCodeHistory

History for tracked fields of ProductFaultCode.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Fault Code History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductFaultCodeId`|Product Fault Code ID|reference| |18| | |

