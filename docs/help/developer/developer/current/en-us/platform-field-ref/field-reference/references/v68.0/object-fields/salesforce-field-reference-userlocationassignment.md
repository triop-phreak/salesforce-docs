---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c57e55b3ae450125d9537d65ce1312f2ad7f8ffd909501b0e217f908f2117f3d
title: UserLocationAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userlocationassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userlocationassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06b942e6182aa66bcf695281795c0e46b2affdcd98bb85451645faeb39b85b4c
products:
  - Salesforce Platform
---

# UserLocationAssignment

Represents the assignment between a location and a user.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserLocationAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userlocationassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignedToId`|User ID|reference| |18| | |
|`AssignmentType`|Assignment Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|User Location Assignment Id|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserLocationAssignmentNumber`|User Location Assignment Number|string| |255| | |
|`Username`|Username|string| |80| | |

