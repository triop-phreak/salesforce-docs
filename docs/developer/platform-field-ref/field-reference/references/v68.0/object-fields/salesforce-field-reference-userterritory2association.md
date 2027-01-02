---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30f1154d3f5d105d58cf121442d78df38e683e5ef555a4a96416ad68720f8799
title: UserTerritory2Association
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userterritory2association.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userterritory2association.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2213a6fc5dc0aefc920c5e8a9d5e85235d087b93e044d1fefcf56f46bb923ee1
products:
  - Salesforce Platform
---

# UserTerritory2Association

Represents an association (by assignment) between a territory and a user record. Available only if Sales Territories has been enabled.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserTerritory2Association](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userterritory2association.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|User Territory Association ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RoleInTerritory2`|Role in Territory|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2Id`|Territory ID|reference| |18| | |
|`UserId`|User ID|reference| |18| | |

