---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe21ef6cbc182ad94a45cf96b811ba41ec3001faf31cc1742893ecfe97da4108
title: BillingBatchScheduler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingbatchscheduler.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingbatchscheduler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb266c37996b50d6223ff6eb0e4b5a4c601285d0444851813737c8e0521cd605
products:
  - Salesforce Platform
---

# BillingBatchScheduler

Represents a scheduled processing job that triggers recurring invoice batch runs and payment batch runs in Subscription Management. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BillingBatchScheduler](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_billingbatchscheduler.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingSchedulerName`|Billing Scheduler Name|string| |255| | |
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CronExpression`|Cron Expression|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`FrequencyCadence`|Frequency|picklist| |255| | |
|`FrequencyOptions`|Recurrence|textarea| |2000| | |
|`Id`|Billing Batch Scheduler ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobType`|Job Type|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`NextRunTime`|Next Run|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RecurringSubType`|Recurring subtype|picklist| |255| | |
|`RecurringType`|Recurring type|picklist| |255| | |
|`RecursOn`|Recurs on|picklist| |255| | |
|`RecursOnDate`|Recurs on date|string| |3| | |
|`RecursOnDay`|Recurs on day|picklist| |255| | |
|`RunCriteriaId`|Run Criteria ID|reference| |18| | |
|`ShouldExcludeWkendAndHldy`|Bypass weekend|boolean| | | | |
|`ShouldRunDpeOnCore`|Run DPE on Core|boolean| | | | |
|`ShouldStartRunImmediately`|Start Run Immediately|boolean| | | | |
|`StartDate`|Start Date|date| | | | |
|`StartTime`|Start Time|time| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeZone`|Time Zone|picklist| |255| | |

## BillingBatchSchedulerShare

Sharing for BillingBatchScheduler.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

