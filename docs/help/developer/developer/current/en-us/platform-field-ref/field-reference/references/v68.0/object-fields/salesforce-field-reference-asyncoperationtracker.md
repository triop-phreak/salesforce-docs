---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0c92aeac7e606262502a0737b94231df560fe0f6c2bfa45723c455902b53f8f
title: AsyncOperationTracker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-asyncoperationtracker.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-asyncoperationtracker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24646b4b305c9bf4ef26cc1a3a95238b6c0abf6f74b45b22a6f23f3a513bcdea
products:
  - Salesforce Platform
---

# AsyncOperationTracker

Represents the status of an asynchronous request initiated from the Quote, Order, and CreditMemo objects. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AsyncOperationTracker](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asyncoperationtracker.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsyncOperationNumber`|Async Operation Number|string| |255| | |
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpiresAt`|Expires At|datetime| | | | |
|`FailedJobItems`|Failed Job Items|int|9| | | |
|`FinishedAt`|Finished At|datetime| | | | |
|`Id`|Revenue Async Operation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobType`|Job Type|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentOperationId`|Revenue Async Operation ID|reference| |18| | |
|`ReferenceEntityId`|Reference Entity ID|reference| |18| | |
|`Request`|Request|textarea| |131072| | |
|`Response`|Response|textarea| |131072| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`StartedAt`|Started At|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`StepName`|Step Name|picklist| |255| | |
|`SubmittedAt`|Submitted At|datetime| | | | |
|`SuccessfulJobItems`|Successful Job Items|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalJobItems`|Total Job Items|int|9| | | |

## AsyncOperationTrackerShare

Sharing for AsyncOperationTracker.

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

