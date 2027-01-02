---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f07803994801137bb976a97a55e93fa664e52c87b1b90957ef20280cb60fa71c
title: SessionPermSetActivation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sessionpermsetactivation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sessionpermsetactivation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 099c1501b5a095d0e0d0922d8a3373555e80cf6ea78b2233762f1f41d545e601
products:
  - Salesforce Platform
---

# SessionPermSetActivation

The SessionPermSetActivation object represents a permission set assignment activated during an individual user session. When a SessionPermSetActivation object is inserted into a permission set, an activation event fires, allowing the permission settings to apply to the user’s specific session. This object is available in API versions 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SessionPermSetActivation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_sessionpermsetactivation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthSessionId`|Auth Session ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Id`|SessionPermSetActivation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PermissionSetGroupId`|Permission Set Group ID|reference| |18| | |
|`PermissionSetId`|Permission Set ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

