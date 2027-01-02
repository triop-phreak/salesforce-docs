---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb6bad4318add042f6bc174f3650c1cc6e356e453fe039c81c3ec6144291014c
title: AsyncOperationLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-asyncoperationlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-asyncoperationlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c96d3d1eb2e268f6e35bb722a20460be0565f24cdf6bc2915c3ae94469f87afd
products:
  - Salesforce Platform
---

# AsyncOperationLog

Represents an async operations log containing progress and status information about external synchronizations to the Omnichannel Inventory service. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AsyncOperationLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asyncoperationlog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsyncOperationNumber`|Async Operation Number|string| |255| | |
|`CompletedWorkUnits`|Completed Work Units|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`Error`|Error|string| |255| | |
|`ExternalReference`|External Reference|string| |255| | |
|`FinishedAt`|Finished At|datetime| | | | |
|`Id`|Async Operation Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastStatusUpdateAt`|Last Status Update At|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ParentAsyncOperationLogId`|Async Operation Log ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`Request`|Request|textarea| |131072| | |
|`Response`|Response|textarea| |131072| | |
|`StartedAt`|Started At|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalWorkUnits`|Total Work Units|int|9| | | |
|`Type`|Type|picklist| |255| | |

