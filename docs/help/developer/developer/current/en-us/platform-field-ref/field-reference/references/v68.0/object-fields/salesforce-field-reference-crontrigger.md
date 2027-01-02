---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b52c0966a02c9dd649d9e08bb72c2ee0ab5a890428e8a3c9e8f3d632596aa5
title: CronTrigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-crontrigger.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-crontrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98ad298c464d59cac2e49a08c4f4b88d7a44e4380128a9284fefffe9752f4df4
products:
  - Salesforce Platform
---

# CronTrigger

Contains schedule information for a scheduled job. CronTrigger is similar to a cron job on UNIX systems. This object is available in API version 17.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CronTrigger](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_crontrigger.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CronExpression`|Cron Expression|string| |255| | |
|`CronJobDetailId`|Job ID|reference| |18| | |
|`EndTime`|End Time|datetime| | | | |
|`Id`|Scheduled Job ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`NextFireTime`|Next Run Time|datetime| | | | |
|`OwnerId`|User ID|reference| |18| | |
|`PreviousFireTime`|Previous Run Time|datetime| | | | |
|`StartTime`|Start Time|datetime| | | | |
|`State`|Job State|string| |16| | |
|`TimeZoneSidKey`|Java Time Zone Id|picklist| |40| | |
|`TimesTriggered`|Job Fired Count|int|9| | | |

