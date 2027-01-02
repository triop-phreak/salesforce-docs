---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57e17ea3d9c4e10fea99d634eeeb15036433c236c8ce8fd6a66b8829e380659b
title: PricingProcedureOutputMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pricingprocedureoutputmap.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pricingprocedureoutputmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56ac68fa617e758869b310770777a588962e846eea443e8b0a44d66aa9e9001e
products:
  - Salesforce Platform
---

# PricingProcedureOutputMap

Represents the mapping of the outputs of the pricing procedures to the associated lookup tables. Each record specifies the output mapping of the associated lookup table based on the pricing component type specified in the Pricing Recipe Table Mapping object. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PricingProcedureOutputMap in the *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Pricing Procedure Output Map ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPricingRecipeActive`|Is Pricing Recipe Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LookupField`|Lookup Field|reference| |18| | |
|`OutputFieldNameId`|Output Field Name ID|reference| |18| | |
|`OutputFieldNameString`|Output Field Name String|string| |40| | |
|`OutputType`|Output Type|picklist| |255| | |
|`PricingComponentType`|Pricing Component Type|picklist| |255| | |
|`PricingRecipeTableMappingId`|Pricing Recipe Table Mapping ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

