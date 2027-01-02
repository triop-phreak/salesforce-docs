---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68739295bb3f5aebd3f6e83d5aba20bee391617ed47008d6f75f3faaabce59b8
title: PermissionSetAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-permissionsetassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-permissionsetassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b036bd6d65225966e8825ec4bb37ebdcb28940399baa7d828bcdf7c8a05b15c8
products:
  - Salesforce Platform
---

# PermissionSetAssignment

Represents a user’s assignment to a permission set or permission set group. This object is available in API version 22.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PermissionSetAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_permissionsetassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssigneeId`|Assignee ID|reference| |18| | |
|`ExpirationDate`|Expires On|datetime| | | | |
|`Id`|Permission Set Assignment ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsRevoked`|Is Revoked|boolean| | | | |
|`PermissionSetGroupId`|Permission Set Group ID|reference| |18| | |
|`PermissionSetId`|Permission Set ID|reference| |18| | |
|`SystemModstamp`|Date Assigned|datetime| | | | |

