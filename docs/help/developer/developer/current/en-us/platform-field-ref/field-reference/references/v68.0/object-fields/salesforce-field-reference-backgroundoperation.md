---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7617f91737397787fcadd3149bc48b7a9af8a101b156f5a303c1c692e05256e
title: BackgroundOperation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-backgroundoperation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-backgroundoperation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 046fd2e2435388195eadc6a2e08125580e697b41d0f28dd5cad975c0d5bdcce4
products:
  - Salesforce Platform
---

# BackgroundOperation

Represents a background operation in an asynchronous job queue. This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BackgroundOperation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_backgroundoperation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Error`|Error Message|string| |255| | |
|`ExecutionGroup`|Execution Group|string| |255| | |
|`ExpiresAt`|Expires|datetime| | | | |
|`FinishedAt`|Finished|datetime| | | | |
|`GroupLeaderId`|Background Operation ID|reference| |18| | |
|`Id`|Background Operation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NumFollowers`|Num Followers|int|9| | | |
|`ParentKey`|Parent Key|string| |255| | |
|`ProcessAfter`|Process After|datetime| | | | |
|`RetryBackoff`|Retry Backoff|int|9| | | |
|`RetryCount`|Retry Count|int|9| | | |
|`RetryLimit`|Retry Limit|int|9| | | |
|`SequenceGroup`|Sequence Group|string| |255| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`StartedAt`|Started|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SubmittedAt`|Submitted|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Timeout`|Timeout|int|9| | | |
|`Type`|Type|picklist| |255| | |
|`WorkerUri`|Worker URI|string| |255| | |

