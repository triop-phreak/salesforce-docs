---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a241f471485b7a19746215f49ed77f3a93d4217f8ba9311f6ade92d9bb3b1e54
title: Deployment (sf_devops__Deployment__e)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-platform-events/sforce-api-objects-sf-devops__deployment__e.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__deployment__e.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8ca884909708590d797f3ac406850806743ee6db3f69a9b467de24bc435566f
products:
  - Salesforce Platform
---

# Deployment (sf_devops__Deployment__e)

Notifies subscribers when a work item’s metadata is deployed to a pipeline stage. This object is available in API version 62.0 and later.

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

`/event/sf_devops__Deployment__e`

## Event Delivery Allocation Enforced

Yes

## Special Access Rules

DevOps Center package version 8.2 or later must be installed in the org.

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`EventUuid`|string|Nillable|The unique ID of the event, which is shared with the corresponding storage object. For example, `0a4779b0-0da1-4619-a373-0a36991dff90`. Use this field to correlate the event with its storage object.|
|`ReplayId`|string|Nillable|Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.|
|`sf_devops__Change_Bundle_Id__c`|string|Create, Nillable|The ID of the work item change bundle that was deployed. This field is empty if an individual work item was deployed.|
|`sf_devops__Deployment_Id__c`|string|Create, Nillable|The ID for the deployment in the target org.|
|`sf_devops__Target_Stage_Id__c`|string|Create, Nillable|The ID of the target stage to which the changes were deployed.|
|`sf_devops__Work_Item_Id__c`|string|Create, Nillable|The ID of the work item that was deployed. This field is empty if a work item change bundle was deployed.|

