---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d0048c72927c332869b9a155f2704dd5e3d8e3672a4cf73ef7d64e0c1a2c49e
title: Work Item Merged Change Request (sf_devops__Work_Item_Merged_Change_Request__e)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-platform-events/sforce-api-objects-sf-devops__work-item-merged-change-request__e.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item-merged-change-request__e.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a38dfdb2a2b9c149bfce38b8ded7001f8975f209e4b04d807e66d4c80d5f73e7
products:
  - Salesforce Platform
---

# Work Item Merged Change Request (sf_devops__Work_Item_Merged_Change_Request__e)

Notifies subscribers when a work item’s metadata is merged into a pipeline stage’s branch. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/devops-center-dev/checkmark_16x16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/devops-center-dev/checkmark_16x16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/devops-center-dev/checkmark_16x16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/devops-center-dev/checkmark_16x16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/devops-center-dev/checkmark_16x16.png)|

## Streaming API Subscription Channel

`/event/sf_devops__Work_Item_Merged_Change_Request__e`

## Event Delivery Allocation Enforced

Yes

## Special Access Rules

DevOps Center package version 8.2 or later must be installed in the org.

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`EventUuid`|string|Nillable|The unique ID of the event, which is shared with the corresponding storage object. For example, `0a4779b0-0da1-4619-a373-0a36991dff90`. Use this field to correlate the event with its storage object.|
|`ReplayId`|string|Nillable|Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.|
|`sf_devops__Remote_Reference__c`|string|Create, Nillable|The unique ID of the change request in the source control system.|
|`sf_devops__Source_Stage_Id__c`|string|Create, Nillable|The ID of the source pipeline stage if the changes were merged from a pipeline stage to the next pipeline stage. Not applicable if the changes were merged from a work item’s feature branch.|
|`sf_devops__Target_Stage_Id__c`|string|Create, Nillable|The ID for the target pipeline stage.|
|`sf_devops__Work_Item_Id__c`|string|Create, Nillable|The ID of the work item that contained the changes that were merged.|

