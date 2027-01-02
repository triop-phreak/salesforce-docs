---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 990c578d1b09070ae7b430cebc16285950ea6afad8a07506f7e64d541a7b7914
title: SustainabilityUom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sustainabilityuom.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sustainabilityuom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e4b46a027b0a02fc0c46a833d2c9b58b707ec3ca116f4424b470bd5495bbe7c
products:
  - Salesforce Platform
---

# SustainabilityUom

Represents information about the additional unit of measure values defined by a customer.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SustainabilityUom in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Sustainability Unit of Measure ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsProductUom`|Product Unit of Measure|boolean| | | | |
|`IsStationaryAssetUom`|Stationary Asset Unit of Measure|boolean| | | | |
|`IsVehicleAssetUom`|Vehicle Asset Unit of Measure|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Unit of Measure Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitType`|Unit Type|picklist| |255| | |

