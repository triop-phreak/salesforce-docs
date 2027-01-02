---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be4e9057bff661d918fc3e0ecc98631b5bf11f0d83c8b532c9f6fa861c5c9024
title: RevenueAsyncOperation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-revenueasyncoperation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-revenueasyncoperation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d6975d8f5a6475331eabc4c4bffb4611932124f6f7baa5eaa05d61040aded06
products:
  - Salesforce Platform
---

# RevenueAsyncOperation

Represents the status of an asynchronous process initiated by a REST request in Subscription Management. This object is available in API versions 57.0 to 59.0. Use AsyncOperationTracker instead of RevenueSyncOperation in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RevenueAsyncOperation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_revenueasyncoperation.htm) in the *Object Reference for the Salesforce Platform*.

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
|`ParentOperationId`|Revenue Async Operation ID|reference| |18| | |
|`ReferenceEntityId`|Reference Entity ID|reference| |18| | |
|`Response`|Response|textarea| |131072| | |
|`StartedAt`|Started At|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SubmittedAt`|Submitted At|datetime| | | | |
|`SuccessfulJobItems`|Successful Job Items|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalJobItems`|Total Job Items|int|9| | | |

