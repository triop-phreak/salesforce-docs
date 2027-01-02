---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2284418f9c195866b65dd8dea555bf4304bfbfba3a78638b986cee4c6018c6f
title: FlowOrchestrationLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestrationlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestrationlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d65df6a14ebbf3baefc85a30b26fb7be347b6c435b6a47d9d7fe32e6693e6ef7
products:
  - Salesforce Platform
---

# FlowOrchestrationLog

Represents logging data for a FlowOrchestrationInstance. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowOrchestrationLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_floworchestrationlog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Actor`|Completed By|string| |255| | |
|`Assignee`|Assigned To|string| |255| | |
|`AssigneeType`|Assignment Type|picklist| |255| | |
|`Comments`|Comments|string| |1333| | |
|`Context`|Context Record|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Duration`|Duration (seconds)|long|18| | | |
|`Id`|Orchestration Run Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Kind`|Milestone|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrchestrationInstanceId`|Orchestration Run ID|reference| |18| | |
|`OrchestrationName`|Orchestration Name|string| |80| | |
|`OrchestrationVersion`|Orchestration Version|int|9| | | |
|`StageName`|Stage|string| |80| | |
|`StepName`|Step|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Timestamp`|Timestamp|datetime| | | | |

