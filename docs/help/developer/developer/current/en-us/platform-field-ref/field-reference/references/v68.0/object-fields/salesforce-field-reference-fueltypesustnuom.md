---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13fa7d518505a7fbadd914faba6738cb5d26f4c4c9ffa981e1fcdcafc0edc023
title: FuelTypeSustnUom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fueltypesustnuom.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fueltypesustnuom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73ffe63ec4734f30c4db0d52069742abfeeaab356fe7ffccf180917284bab4f3
products:
  - Salesforce Platform
---

# FuelTypeSustnUom

Represents a mapping between the additional fuel types and their corresponding unit of measure values defined by a customer.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FuelTypeSustnUom in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`FuelType`|Fuel Type ID|picklist| |255| | |
|`Id`|Fuel Type Sustainability Unit of Measure ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasure`|Sustainability Unit of Measure ID|picklist| |255| | |

