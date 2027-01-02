---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 738afec52629998f22cc43abcaf4a233fc55576113bf52c28e84171144e7bc6c
title: Territory2Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-territory2type.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-territory2type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3213ac27127b224a26d86b7e42b8b3d0f65397219d0f3763ac770ed444f352c3
products:
  - Salesforce Platform
---

# Territory2Type

Represents a category for territories (Territory2). Every Territory2 must have a Territory2Type. Available only if Sales Territories has been enabled for your organization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Territory2Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory2type.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Territory Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`Priority`|Priority|int|5| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

