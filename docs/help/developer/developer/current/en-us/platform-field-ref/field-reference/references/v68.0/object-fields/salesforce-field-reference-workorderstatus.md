---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 861eb8f7c7e33ddc0468d2166e5ae42fc44c5e8ec9da187d16e3bf35b7ffa610
title: WorkOrderStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workorderstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workorderstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b619a6d4e176b77fb5d582c4e025466d1bb3377238b283d1a41c2b9eeb236a2c
products:
  - Salesforce Platform
---

# WorkOrderStatus

Represents a possible status of a work order in field service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkOrderStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderstatus.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Work Order Status Value ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StatusCode`|Status Code|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

