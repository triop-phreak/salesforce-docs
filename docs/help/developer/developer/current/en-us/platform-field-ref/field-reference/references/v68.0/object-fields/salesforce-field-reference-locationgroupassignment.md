---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 409f77f18b3e5ce0aea0699fba5a246291b263f0d4092a35a4111f3997610c15
title: LocationGroupAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-locationgroupassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-locationgroupassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95ccaaef6b6db98f86733c82609523b940d46688606ceb329cbe330ddf815e66
products:
  - Salesforce Platform
---

# LocationGroupAssignment

Represents the assignment of a location to a location group. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LocationGroupAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_locationgroupassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Location Group Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationExternalReference`|External Reference|string| |255| | |
|`LocationGroupAssignment`|Location Group Assignment Name|string| |255| | |
|`LocationGroupExternalReference`|External Reference|string| |255| | |
|`LocationGroupId`|Location Group ID|reference| |18| | |
|`LocationGroupName`|Location Group Number|string| |255| | |
|`LocationId`|Location ID|reference| |18| | |
|`LocationName`|Location Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

