---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcd97a239baafe07706b5179ce0c322d7ec25642b7cbc61af1edb1f4b0efa20b
title: CustodyItemRgltyCodeVio
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-custodyitemrgltycodevio.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-custodyitemrgltycodevio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40ccd2943514eabfbb65d5c50502c03ccb3108b8656610d877156a6da1690eb1
products:
  - Salesforce Platform
---

# CustodyItemRgltyCodeVio

Represents a junction between a custody item and the related regulatory code violation. The violation can be related to laws, regulations, or code that is associated with the custody item. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CustodyItemRgltyCodeVio in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustodyItemId`|Custody Item ID|reference| |18| | |
|`Description`|Description|textarea| |255| | |
|`Id`|Custody Item Regulatory Code Violation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RegulatoryCodeViolationId`|Regulatory Code Violation ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CustodyItemRgltyCodeVioHistory

History for tracked fields of CustodyItemRgltyCodeVio.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustodyItemRgltyCodeVioId`|Custody Item Regulatory Code Violation ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Custody Item Regulatory Code Violation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

