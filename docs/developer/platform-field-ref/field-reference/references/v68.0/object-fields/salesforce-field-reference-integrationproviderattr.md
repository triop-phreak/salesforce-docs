---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99b10eb60fb26f2f7944069a69ebf7734e0aa1dce9c0494f7d2478bbb2ae499b
title: IntegrationProviderAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-integrationproviderattr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-integrationproviderattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fdae16505a9dca2686d873d5f116087370a49573e5061a26839dd4ab3cd1e03
products:
  - Salesforce Platform
---

# IntegrationProviderAttr

Represents information about the attributes that are used in the definition for an integration provider. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see IntegrationProviderAttr in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Data Type|picklist| |255| | |
|`DateTimeValue`|Date Time Value|datetime| | | | |
|`DateValue`|Date Value|date| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DoubleValue`|Double Value|double| | |18|0|
|`Id`|Integration Provider Attribute ID|id| |18| | |
|`IntegerValue`|Integer Value|int|9| | | |
|`IntegrationProviderDefId`|Integration Provider Definition ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRequired`|Required|boolean| | | | |
|`IsTrueOrFalseValue`|Is True Or False Value|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Primary Label|string| |80| | |
|`PercentageValue`|Percentage Value|percent| | |3|0|
|`StringValue`|String Value|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

