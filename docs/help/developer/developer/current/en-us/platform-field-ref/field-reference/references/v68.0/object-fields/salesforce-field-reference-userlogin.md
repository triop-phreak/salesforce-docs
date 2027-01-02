---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ed5ba3f9611fcd23af6a91156c29242454a6f3d2acc6a1bd9df00b5f9a2b41b
title: UserLogin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userlogin.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userlogin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28d24ac487817795e4663491a6a0330745cc79ece0e93ab623d1f468a1c087a5
products:
  - Salesforce Platform
---

# UserLogin

Represents the settings that affect a user’s ability to log into an organization. To access this object, you need the UserPermissions.ManageUsers permission. This object is available in API version 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserLogin](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userlogin.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|User Login ID|id| |18| | |
|`IsFrozen`|Is Frozen|boolean| | | | |
|`IsPasswordLocked`|Is Password Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

