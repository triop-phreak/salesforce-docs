---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76bb4cd836ed57026961ebc12efba10814c439c9db755e6d590743793d6f8b7d
title: ActnblListKeyPrfmIndDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actnbllistkeyprfminddef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actnbllistkeyprfminddef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a159a244f94aa2b6640baf3bb9e4107dd58c2c6ac42ffddb214be076cf5432f
products:
  - Salesforce Platform
---

# ActnblListKeyPrfmIndDef

Represents the custom key performance indicators that are defined for a specific field in an object. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActnblListKeyPrfmIndDef in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregateOperationName`|Aggregate Operation Name|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`FieldName`|Field Name|string| |100| | |
|`FilterExpression`|Filter Expression|textarea| |10000| | |
|`Id`|Actionable List Key Performance Indicator Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ObjectName`|Object Name|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

