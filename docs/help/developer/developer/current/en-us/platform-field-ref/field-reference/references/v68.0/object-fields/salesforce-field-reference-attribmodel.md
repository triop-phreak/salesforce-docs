---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0fff1953f44f020966b0e7f66a0e3fa560e399ba6c4472daeaceab0e20b09ee
title: AttribModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-attribmodel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-attribmodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c4bb24f56ce7ec588453da76efd5888e2d46f14deaa843a1133b6c64c26c6fe
products:
  - Salesforce Platform
---

# AttribModel

Represents an attribution model used with Personalization, Attribution, and Campaign Influence, including model weights and touch type. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AttribModel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attribmodel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttribModelStatus`|Attribution Model Status|picklist| |255| | |
|`AttribRecordOutputObjectApiName`|Attrib Record Output Object API Name|string| |40| | |
|`AttributionModelType`|Attribution Model Type|picklist| |255| | |
|`AttributionType`|Attribution Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Attribution API Name|string| |80| | |
|`ErrorCode`|Fault Code|picklist| |255| | |
|`GlobalAttributionWindowDays`|Global Attribution Window Days|int|9| | | |
|`Id`|Attribution ID|id| |18| | |
|`IdentityResolutionMode`|Identity Resolution Mode|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRemote`|Is Remote|boolean| | | | |
|`IsZeroDayLoadRequired`|Requires Zero Day Load|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastRefresh`|Last Refreshed On|datetime| | | | |
|`LastSuccessfulRefresh`|Last Successful Refresh|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LatestRefreshedStatus`|Last Refresh Status|picklist| |255| | |
|`ModelContext`|Model Context|picklist| |255| | |
|`ModelRevision`|Model Revision|int|9| | | |
|`ModelVersion`|Model Version|int|9| | | |
|`Name`|Attribution Name|string| |255| | |
|`Partner`|Partner|string| |80| | |
|`ProfileDataGraphId`|Data Graph ID|reference| |18| | |
|`ScheduledFrequencyMins`|Scheduled Frequency in Mins|int|9| | | |
|`SyncStatus`|Sync Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Tags`|Tags|string| |1333| | |

