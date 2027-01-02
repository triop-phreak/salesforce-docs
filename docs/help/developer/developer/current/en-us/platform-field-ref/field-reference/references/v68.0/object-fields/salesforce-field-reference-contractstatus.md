---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19f2207eabc3e67369ba9b8096835d1428ab9b01f3f039ddbd6d5a0a7421f749
title: ContractStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contractstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contractstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30f4b01ba20d51c5425e209159a4c0761f4235031e1deb4639991eaff4408782
products:
  - Salesforce Platform
---

# ContractStatus

Represents the status of a Contract, such as Draft, InApproval, Activated, Terminated, or Expired.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContractStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contractstatus.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Contract Status Value ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StatusCode`|Status Code|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

