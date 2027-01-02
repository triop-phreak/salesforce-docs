---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98753124cdf2dfe891a9d4435a9bc0592cb6dadaf0bbe64d368abaaf193cb142
title: TerritoryAdminAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-territoryadminassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-territoryadminassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6584626c71109483ee7fe991d575c98ac4cfd31cd3ef827e2f8ed1296c3f04c0
products:
  - Salesforce Platform
---

# TerritoryAdminAssignment

Represents designated team members who can administer specific territories and their descendants. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TerritoryAdminAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territoryadminassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanManageHierarchy`|Can Manage Hierarchy|boolean| | | | |
|`CanManageMembers`|Can Manage Members|boolean| | | | |
|`CanManageRecordAssociations`|Can Manage Record Associations|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Territory Admin Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2Id`|Territory ID|reference| |18| | |
|`Territory2ModelId`|Territory Model ID|reference| |18| | |
|`UserOrGroupId`|User Or Group ID|reference| |18| | |

