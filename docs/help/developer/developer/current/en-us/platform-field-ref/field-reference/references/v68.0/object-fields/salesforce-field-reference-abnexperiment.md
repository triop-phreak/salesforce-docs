---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3433a391febef6b917799139b2d0ebdc84eff5af541ac5aba685cf11a410b09b
title: AbnExperiment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-abnexperiment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-abnexperiment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72c6b6362c60004610a01abe6462d5b13e9a1231a88abb5c1c814300080f4db6
products:
  - Salesforce Platform
---

# AbnExperiment

Represents an A/B/n experiment that's used with Marketing Cloud Next content, Experience Cloud websites, and platform automations. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AbnExperiment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_abnexperiment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChanceToWinThreshold`|Chance To Win Threshold|double| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Experiment API Name|string| |40| | |
|`Id`|Experiment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRemote`|Is Remote|boolean| | | | |
|`LastAnalyzed`|Last Analyzed|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumDurationInMinutes`|Maximum Experiment Duration In Minutes|int|9| | | |
|`MinimumDurationInMinutes`|Minimum Experiment Duration In Minutes|int|9| | | |
|`MinimumRequiredParticipants`|Minimum Required Participants|int|9| | | |
|`Name`|Experiment Name|string| |255| | |
|`PersonalizationSchemaEnum`|Content Schema Enum|picklist| |255| | |
|`PersonalizationSchemaId`|Content Schema ID|reference| |18| | |
|`PrimaryMetricId`|Primary Metric ID|reference| |18| | |
|`ProfileDataGraphId`|Data Graph ID|reference| |18| | |
|`ScheduleFrequencyInMinutes`|Schedule Frequency In Minutes|int|9| | | |
|`Source`|Source|picklist| |255| | |
|`SourceRecordId`|Source Record ID|reference| |18| | |
|`StartedDate`|Started Date|datetime| | | | |
|`State`|State|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`StoppedDate`|Stopped Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WinnerSelectionMode`|Winner Selection Mode|picklist| |255| | |

