---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10462d90ce0acfe0a2e006c18fbf474cab35127492c57497b1f1ca71b21a107d
title: ShiftStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-shiftstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-shiftstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb01cabdb8ca2509383ad3bed848ba9be1cae53e548354c8a9502d745c3123e5
products:
  - Salesforce Platform
---

# ShiftStatus

Represents a shift, such as Tentative, Published, or Confirmed. Available in API versions 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ShiftStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shiftstatus.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Shift Status Value ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StatusCode`|Status Code|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

