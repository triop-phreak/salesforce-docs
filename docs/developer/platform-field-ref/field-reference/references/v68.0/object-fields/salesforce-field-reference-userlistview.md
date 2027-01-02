---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c570b83aa5cb4cc4353b0d1a61a1e0ce7a32a96db318f8e45a1dc45a9beff20b
title: UserListView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userlistview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userlistview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50f29088e43056d2befcecd77a33a3c247dc785a925f3fdb8d6e730985d76ea7
products:
  - Salesforce Platform
---

# UserListView

Represents the customizations a user made to a list view. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserListView](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userlistview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|User List View Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastViewedChart`|List View Chart ID|picklist| |255| | |
|`ListViewId`|List View ID|reference| |18| | |
|`SobjectType`|Custom Object Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

