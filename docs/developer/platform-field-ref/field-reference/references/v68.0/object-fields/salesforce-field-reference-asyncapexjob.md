---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6c516a0d84bee3b9d552a1f6c040a87c3b82771c0e7aef352f44a4844b24bc0
title: AsyncApexJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-asyncapexjob.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-asyncapexjob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 921fe008f34ea5013a5f3105ea612fe39f4d2d823eeea4988ddd0434d979d6e3
products:
  - Salesforce Platform
---

# AsyncApexJob

Represents an individual Apex sharing recalculation job, a batch Apex job, a method with the future annotation, or a job that implements Queueable or Schedulable. Use this object to query Apex batch jobs in your organization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AsyncApexJob](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asyncapexjob.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`CompletedDate`|Completion Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CronTriggerId`|Scheduled Job ID|reference| |18| | |
|`ExtendedStatus`|Status Detail|string| |255| | |
|`Id`|Apex Job ID|id| |18| | |
|`JobItemsProcessed`|Batches Processed|int|9| | | |
|`JobType`|Job Type|picklist| |40| | |
|`LastProcessed`|Last ID processed and committed|string| |15| | |
|`LastProcessedOffset`|Offset of last ID processed and committed|int|9| | | |
|`MethodName`|Apex Method|string| |255| | |
|`NumberOfErrors`|Failures|int|9| | | |
|`ParentJobId`|Apex Job ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`TotalJobItems`|Total Batches|int|9| | | |

