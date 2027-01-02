---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f44acb2ee0b6195aefe3b4850d5a23365632428734d18fa3051241dd370809b
title: UserListViewCriterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userlistviewcriterion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userlistviewcriterion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a796b21d02d72bd3b0fef3f8026a61f34e90081f459b19a60fda91240f02114
products:
  - Salesforce Platform
---

# UserListViewCriterion

Represents the criterion for a user’s customized list view. The criterion consists of the filters or sort order a user added to a list view for the Salesforce Mobile app. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserListViewCriterion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userlistviewcriterion.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ColumnName`|Column Name|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|User List View Criteria Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Operation`|Operation|picklist| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserListViewId`|User List View ID|reference| |18| | |
|`Value`|Value|string| |85| | |

