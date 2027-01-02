---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5de43aaa112f720b1e3e281b47306154191d3864b1c26e7b9ae5fd8c89d8fadc
title: SustnUomConversion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sustnuomconversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sustnuomconversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba158518a1e0618eecc964c3c7b80bdc19e65a59b53f056b07fd297a3d9adff2
products:
  - Salesforce Platform
---

# SustnUomConversion

Represents information about the unit of measure conversion for the additional fuel types defined by a customer.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SustnUomConversion in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConversionFactor`|Conversion Factor|double| | |18|7|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`FuelType`|Fuel Type ID|picklist| |255| | |
|`Id`|Sustainability Unit of Measure Conversion ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SourceUom`|Sustainability Unit of Measure ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetUom`|Sustainability Unit of Measure ID|picklist| |255| | |
|`UomsKey`|Uoms Key|string| |256| | |

