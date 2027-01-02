---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03255b4a77c79fceb205c1fb2554230dd597c2fca7faad554ee8e335650b0b8e
title: ProductDecompEnrichmentRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productdecompenrichmentrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productdecompenrichmentrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8a9676da2b2146a94cfadf75770ffd0e3e7f112d546603b2e47aefc32337722
products:
  - Salesforce Platform
---

# ProductDecompEnrichmentRule

Represents mappings between fields and attributes. Enrichment rules are part of a decomposition rule, and are used to propagate data to fulfillment order lines. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductDecompEnrichmentRule in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CalculationDefinitionId`|Calculation Definition ID|reference| |18| | |
|`CalculationMethod`|Calculation Method|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DecompositionRuleId`|Decomposition Rule ID|reference| |18| | |
|`DestinationApiName`|Destination API Name|string| |255| | |
|`DestinationAttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`DestinationAttributeIdentifier`|Destination Attribute Identifier|string| |255| | |
|`DestinationContextTag`|Destination Context Tag ID|string| |255| | |
|`DestinationType`|Destination Type|picklist| |255| | |
|`Id`|Product Decomp Enrichment Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ListMappingGroupId`|List Mapping Group ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`SourceApiName`|Source API Name|string| |255| | |
|`SourceAttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`SourceAttributeIdentifier`|Source Attribute Identifier|string| |255| | |
|`SourceContextTag`|Source Context Tag ID|string| |255| | |
|`SourceType`|Source Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductDecompEnrichmentRuleHistory

History for tracked fields of ProductDecompEnrichmentRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Decomposition Enrichment Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductDecompEnrichmentRuleId`|Product Decomp Enrichment Rule ID|reference| |18| | |

