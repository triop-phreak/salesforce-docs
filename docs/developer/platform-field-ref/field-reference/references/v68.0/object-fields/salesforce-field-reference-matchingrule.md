---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c63829c3c6464507fe142071b27c94e3e8a21993d4ccd9e80e2bcef68b6cc97
title: MatchingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-matchingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-matchingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 865db2de8163998c612cecaf611ca10083a2c3d8762ef61ead7656ff1d3f4ce8
products:
  - Salesforce Platform
---

# MatchingRule

Represents a matching rule that is used to identify duplicate records. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MatchingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_matchingrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BooleanFilter`|Advanced Logic|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Unique Name|string| |80| | |
|`Id`|Matching Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Rule Name|string| |80| | |
|`MatchEngine`|Custom Object Definition ID|picklist| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RuleStatus`|Status|picklist| |255| | |
|`SobjectSubtype`|Object Subtype|picklist| |255| | |
|`SobjectType`|Custom Object Definition ID|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

