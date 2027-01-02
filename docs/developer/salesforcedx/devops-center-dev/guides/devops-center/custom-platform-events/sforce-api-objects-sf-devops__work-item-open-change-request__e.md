---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71de6db782e25c6f89618347f8e80ab888ff4762e2d47bba6792bde480a953d3
title: Work Item Open Change Request (sf_devops__Work_Item_Open_Change_Request__e)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-platform-events/sforce-api-objects-sf-devops__work-item-open-change-request__e.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item-open-change-request__e.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54d109de3364c24c5e8008954b9923a081d9431b10ebb9ce4b18c73e465f71e0
products:
  - Salesforce Platform
---

# Work Item Open Change Request (sf_devops__Work_Item_Open_Change_Request__e)

Notifies subscribers whenever a change request (pull request) is opened for a work item. This object is available in API version 62.0 and later.

This event occurs whether the change request was initiated in DevOps Center or directly in the source control system. For changes made in feature branches, the change request is associated with the first pipeline stage. After a promotion to a pipeline stage, the event is generated for the next pipeline stage. This event is generated after a promotion as well as when a change request is opened for the next pipeline stage.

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

`/event/sf_devops__Work_Item_Open_Change_Request__e`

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
|`sf_devops__Target_Stage_Id__c`|string|Create, Nillable|The ID of the pipeline stage where the change request will be merged.|
|`sf_devops__Work_Item_Id__c`|string|Create, Nillable|The ID of the work item associated with the newly created change request|

