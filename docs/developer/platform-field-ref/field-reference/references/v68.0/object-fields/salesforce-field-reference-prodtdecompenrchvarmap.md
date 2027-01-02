---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13aea99cb44dab918a3c2d6f476a53f2359430cd8d3dbe44dc90f67d95673e4d
title: ProdtDecompEnrchVarMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-prodtdecompenrchvarmap.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-prodtdecompenrchvarmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 213c0850b8bd0ca98c9924512acd9361461c175f290aa572f3ac98b0851419db
products:
  - Salesforce Platform
---

# ProdtDecompEnrchVarMap

Represents the mapping of a field context tag or an attribute to a variable within an expression set. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProdtDecompEnrchVarMap in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExpressionSetVarName`|Expression Set Variable Name|string| |255| | |
|`FieldContextTagName`|Field Context Tag Name|string| |255| | |
|`Id`|Product Decomp Enrichment Variable Mapping ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductAttributeIdentifier`|Product Attribute Identifier|string| |255| | |
|`ProductDecompEnrichmentRuleId`|Product Decomp Enrichment Rule ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VariableType`|Variable Type|picklist| |255| | |

