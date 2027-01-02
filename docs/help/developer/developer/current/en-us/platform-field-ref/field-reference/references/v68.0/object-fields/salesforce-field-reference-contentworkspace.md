---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea319e8554d1387b4a202e85c43fa0ca87bfc7e5dc7a9188779cafee64c2ccc7
title: ContentWorkspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentworkspace.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentworkspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6c03ac9414ddaa74a8fb82f09e41088b5af077b7332c3c330288866f00835b7
products:
  - Salesforce Platform
---

# ContentWorkspace

Represents a content library. This object is available in versions 17.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentWorkspace](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentworkspace.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultRecordTypeId`|Record Type ID|reference| |18| | |
|`Description`|Description|textarea| |500| | |
|`DeveloperName`|Unique Name|string| |80| | |
|`Id`|Library ID|id| |18| | |
|`IsRestrictContentTypes`|Restrict Record Types|boolean| | | | |
|`IsRestrictLinkedContentTypes`|Restrict Linked Record Types|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastWorkspaceActivityDate`|Last Activity|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RootContentFolderId`|Content Folder ID|reference| |18| | |
|`ShouldAddCreatorMembership`|Add Creator Membership|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TagModel`|Tag Model|picklist| |40| | |
|`WorkspaceImageId`|Asset File ID|reference| |18| | |
|`WorkspaceType`|Library Type|picklist| |40| | |

