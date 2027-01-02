---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49d67f00ab195c4e24498773116201a4f41c89ecec18b107fc0da28e7b81fe7a
title: ContentWorkspacePermission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentworkspacepermission.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentworkspacepermission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e57f2e44eea653203ac38d0ea6bf1b2a6cc92901bf6f24794f3d7967d98f5c19
products:
  - Salesforce Platform
---

# ContentWorkspacePermission

Represents a library permission. This object is available in API version 40.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentWorkspacePermission](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentworkspacepermission.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |2000| | |
|`Id`|Library Permission ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PermissionsAddComment`|Add Comment|boolean| | | | |
|`PermissionsAddContent`|Add Content|boolean| | | | |
|`PermissionsAddContentOBO`|Add Content on Behalf of Others|boolean| | | | |
|`PermissionsArchiveContent`|Archive Content|boolean| | | | |
|`PermissionsChatterSharing`|Attach or Share Content|boolean| | | | |
|`PermissionsDeleteContent`|Delete Content|boolean| | | | |
|`PermissionsDeliverContent`|Deliver Content|boolean| | | | |
|`PermissionsFeatureContent`|Feature Content|boolean| | | | |
|`PermissionsManageWorkspace`|Manage Library|boolean| | | | |
|`PermissionsModifyComments`|Modify Comments|boolean| | | | |
|`PermissionsOrganizeFileAndFolder`|Organize File and Content Folder|boolean| | | | |
|`PermissionsTagContent`|Tag Content|boolean| | | | |
|`PermissionsViewComments`|View Comment|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

