---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d59f4e8d2ea35e4ff7319824fd85217fa80246bbd659078860f79686db2e12dd
title: ProcessDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a489376528e558dd0a578618665f75581512674e1eded1d6e7ca85a1c7e653a
products:
  - Salesforce Platform
---

# ProcessDefinition

Represents the definition of a single approval process.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processdefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Unique Name|string| |80| | |
|`Id`|Approval Process ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LockType`|Lock Type|picklist| |40| | |
|`Name`|Name|string| |40| | |
|`State`|State|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TableEnumOrId`|Custom Object Definition ID|picklist| |40| | |
|`Type`|Process Definition Type|picklist| |40| | |

