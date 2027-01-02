---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4e6984a4d3df62b4c7e4baf929714876b84cf607057129940c2794413b6ec0b
title: PricingRecipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pricingrecipe.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pricingrecipe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3536b364385dd4dd4708508177f9b33c578ed8a8e435e7a928529a9a01969b6
products:
  - Salesforce Platform
---

# PricingRecipe

Represents one out of various data models or sets of entities of a particular cloud that'll be consumed by the pricing data store during design and run time. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PricingRecipe in the *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultPricingProcedureId`|ExpressionSetDefinition ID|reference| |18| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Pricing Recipe ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInternal`|Is Internal|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PricingUsageSubType`|Pricing Usage Subtype|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

