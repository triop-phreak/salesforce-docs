---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fef32ee3f42808672039b1520e81ce1814ad55877267c30b8524a491ac56dc1
title: SharingRecordCollectionMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sharingrecordcollectionmember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sharingrecordcollectionmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b459fd3859b268e93153e8fb80282279311345165637c6db809e29271ded38a
products:
  - Salesforce Platform
---

# SharingRecordCollectionMember

Represents a user with access to a collection of records. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SharingRecordCollectionMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_sharingrecordcollectionmember.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Access Level|picklist| |255| | |
|`CollectionId`|Record Collection ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Record Collection Member ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserOrGroupId`|User Or Group ID|reference| |18| | |

