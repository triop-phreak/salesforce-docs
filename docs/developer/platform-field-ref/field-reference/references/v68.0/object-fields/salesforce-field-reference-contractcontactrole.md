---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27c94d1e8f0389209f1d25b3ffbd5d75b311858ca97ad39b3e277c9d4e521fd6
title: ContractContactRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contractcontactrole.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contractcontactrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0e755a14964df8365777e454d4156d975d98dc5009a5e71c1521b1b84250134
products:
  - Salesforce Platform
---

# ContractContactRole

Represents the role that a Contact plays on a Contract.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContractContactRole](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contractcontactrole.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactId`|Contact ID|reference| |18| | |
|`ContractId`|Contract ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Contact Role ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Role`|Role|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

