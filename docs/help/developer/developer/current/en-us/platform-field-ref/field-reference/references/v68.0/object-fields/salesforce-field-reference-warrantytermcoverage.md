---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a76416a76c692aff7519d6731afb70bebbb6981853f3dc258094865c53f3f17b
title: WarrantyTermCoverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-warrantytermcoverage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-warrantytermcoverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4183ab4f6e543895ed85af18a80c3cf96e5a0957241fa53efb1790486756199b
products:
  - Salesforce Platform
---

# WarrantyTermCoverage

Represents a junction between the warranty term coverage and a product or codeset, such as the repair code or labor code. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see WarrantyTermCoverage in the *Automotive Cloud Developer Guide* and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CoveredCodeId`|Code Set ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Warranty Term Coverage ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExcluded`|Excluded|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductPartId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WarrantyTermId`|Warranty Term ID|reference| |18| | |

## WarrantyTermCoverageHistory

History for tracked fields of WarrantyTermCoverage.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Warranty Term Coverage History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WarrantyTermCoverageId`|Warranty Term Coverage ID|reference| |18| | |

