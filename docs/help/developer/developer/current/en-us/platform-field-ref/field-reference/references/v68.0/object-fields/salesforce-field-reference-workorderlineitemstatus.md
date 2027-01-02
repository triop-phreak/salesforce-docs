---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f447465dd28201582c48c21d05dd403af344c3969a7a29e817f1fec4be17a00
title: WorkOrderLineItemStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workorderlineitemstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workorderlineitemstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 748e787a014edc2d05e2809d3410466be14cf4b34662fe6b60e51122e50b84ab
products:
  - Salesforce Platform
---

# WorkOrderLineItemStatus

Represents a possible status of a work order line item in field service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkOrderLineItemStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderlineitemstatus.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Work Order Line Item Status Value ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StatusCode`|Status Code|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

