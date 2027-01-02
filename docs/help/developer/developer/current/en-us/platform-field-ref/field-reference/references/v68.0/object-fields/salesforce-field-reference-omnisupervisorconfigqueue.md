---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b596da5856bfb809c7e18c81e72181b1ea8eafc1e5f5123dc85b477bf7bac8f1
title: OmniSupervisorConfigQueue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnisupervisorconfigqueue.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnisupervisorconfigqueue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9394071ff547945d122efed8217256c9947d77fbae552e09528d303071034ad8
products:
  - Salesforce Platform
---

# OmniSupervisorConfigQueue

Represents the queues that are visible to the supervisors of a Command Center for Service configuration. The queue, if visible, appears in the Queues Backlog and Assigned Work tabs of Command Center for Service. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OmniSupervisorConfigQueue](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_omnisupervisorconfigqueue.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Omni Supervisor Configuration Queue ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OmniSupervisorConfigId`|Omni Supervisor Configuration ID|reference| |18| | |
|`QueueId`|Queue ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

