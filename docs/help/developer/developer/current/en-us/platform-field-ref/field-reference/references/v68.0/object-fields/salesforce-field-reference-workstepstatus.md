---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c47fb79660c82e1aabb52fb795660d18be516bda1732cc6c7deb4217b9ccf9b2
title: WorkStepStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workstepstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workstepstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41f4499ac2cde5017df05d961827ae2b52cfe459d823e7e9fc01629070441874
products:
  - Salesforce Platform
---

# WorkStepStatus

Represents a picklist for a status category on a work step. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkStepStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workstepstatus.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Work Step Status Value ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StatusCode`|Status Code|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

