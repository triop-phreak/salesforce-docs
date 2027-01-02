---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c1f0376122a5e6c03b96cd30c6c5c6113fb6fbc7319285f2ad8c44c8c9ca7d8
title: Work Item State Change (sf_devops__Work_Item_State_Change__e)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-platform-events/sforce-api-objects-sf-devops__work-item-state-change__e.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item-state-change__e.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6303a7a77411776ad57262fe1435aaf89cce2bb174a834b71c46bf943de52086
products:
  - Salesforce Platform
---

# Work Item State Change (sf_devops__Work_Item_State_Change__e)

Notifies subscribers when the State__c field of a work item changes. This object is available in API version 62.0 and later.

This event is empty if the current state is `New`. In some cases, a work item can revert to a previous state, for example, if it’s not approved for promotion.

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

`/event/sf_devops__Work_Item_State_Change__e`

## Event Delivery Allocation Enforced

Yes

## Special Access Rules

DevOps Center package version 8.2 or later must be installed in the org.

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`EventUuid`|string|Nillable|The unique ID of the event, which is shared with the corresponding storage object. For example, `0a4779b0-0da1-4619-a373-0a36991dff90`. Use this field to correlate the event with its storage object.|
|`ReplayId`|string|Nillable|Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.|
|`sf_devops__New_State__c`|string|Create|The current state of the work item.|
|`sf_devops__Previous_State__c`|string|Create, Nillable|The previous state of the work item.|
|`sf_devops__Work_Item_Id__c`|string|Create|The ID of the work item that changed state.|

