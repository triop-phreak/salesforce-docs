---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffe2b10da0208900bfdc1774f62ad6aedb3fa727057023341eee7206568ac229
title: FlowRecordVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowrecordversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowrecordversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcc695bf8415985600aa4dba74e2a606529a16931021fad49c003af1af351302
products:
  - Salesforce Platform
---

# FlowRecordVersion

Represents the version of a flow. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowRecordVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowrecordversion.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessType`|Access Type|picklist| |255| | |
|`ActivatedById`|User ID|reference| |18| | |
|`ActivatedDate`|Activated Date|datetime| | | | |
|`ApiVersion`|API Version|double| | |18|1|
|`AreMetricsLoggedToDataCloud`|Log Metrics to Data Cloud|boolean| | | | |
|`Builder`|Built with|string| |255| | |
|`CapacityCategory`|Capacity Category|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|textarea| |65535| | |
|`Entries`|Entries|int|9| | | |
|`Errors`|Errors|int|9| | | |
|`Exits`|Exits|int|9| | | |
|`FlowRecordId`|Flow ID|reference| |18| | |
|`FlowType`|Flow Type|picklist| |255| | |
|`Id`|Flow Version ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOverridable`|Overridable|boolean| | | | |
|`IsPaused`|Paused|boolean| | | | |
|`IsTemplate`|Template|boolean| | | | |
|`LastCheckedDate`|Last Checked Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Flow Version Name|string| |255| | |
|`OverriddenById`|Flow ID|reference| |18| | |
|`OverriddenFlowId`|Flow ID|reference| |18| | |
|`PausedDate`|Paused Date|datetime| | | | |
|`PausingUserId`|User ID|reference| |18| | |
|`ProgressStatus`|Status|picklist| |255| | |
|`ReasonPaused`|Reason Paused|textarea| |255| | |
|`ResumedDate`|Resumed Date|datetime| | | | |
|`ResumingUserId`|User ID|reference| |18| | |
|`RunInMode`|Run in Mode|picklist| |255| | |
|`ScheduledStartDate`|Scheduled Start Date|datetime| | | | |
|`SourceTemplateId`|Flow ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`Stopped`|Stopped|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TriggerObjectOrEventLabel`|Triggering Object or Platform Event Label|string| |255| | |
|`VersionNumber`|Version Number|int|9| | | |

