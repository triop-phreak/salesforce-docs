---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7889ee1f952a5aac08d666ae7fcbdce2fecf427973e63feb1fa2571fb8485f3
title: Work Item Commit (sf_devops__Work_Item_Commit__e)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-platform-events/sforce-api-objects-sf-devops__work-item-commit__e.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item-commit__e.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09e84d160369bf301b7312efd4dd31413ad2ab4fa1b694c0823def6065f58124
products:
  - Salesforce Platform
---

# Work Item Commit (sf_devops__Work_Item_Commit__e)

Notifies subscribers whenever a commit occurs on a work item’s feature branch. This object is available in API version 62.0 and later.

The event isn’t generated if a commit occurs on a feature branch after a work item has been promoted.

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

`/event/sf_devops__Work_Item_Commit__e`

## Event Delivery Allocation Enforced

Yes

## Special Access Rules

DevOps Center package version 8.2 or later must be installed in the org.

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`EventUuid`|string|Nillable|The unique ID of the event, which is shared with the corresponding storage object. For example, `0a4779b0-0da1-4619-a373-0a36991dff90`. Use this field to correlate the event with its storage object.|
|`ReplayId`|string|Nillable|Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.|
|`sf_devops__Remote_Reference__c`|string|Create|The unique ID of the commit in the source control system.|
|`sf_devops__Work_Item_Id__c`|string|Create|The ID of the work item associated with the commit on the work item’s feature branch.|

