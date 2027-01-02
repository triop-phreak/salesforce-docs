---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d0bea463fe83ad95fe6c79b5dbe1b92df1d8f927f465298916894c4025b34a7
title: ObjectTerritory2Association
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectterritory2association.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectterritory2association.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a98fb0f4ebc78dfffc4d083a5cd898a6bc5307bcc9a2c5728625d17ff002ed15
products:
  - Salesforce Platform
---

# ObjectTerritory2Association

Represents an association (by assignment) between a territory and an object record such as an account or a lead.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ObjectTerritory2Association](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_objectterritory2association.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociationCause`|Association Cause|picklist| |40| | |
|`Id`|Object Territory Association ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ObjectId`|Object ID|reference| |18| | |
|`SobjectType`|Object Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2Id`|Territory ID|reference| |18| | |

