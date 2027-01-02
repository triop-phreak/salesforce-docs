---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e44dd33fa0aa92989505f797c0138c377b484733cfea9a11e0cffee6a2e7b00
title: ConnectApi.CdpSegmentActionOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-segment-action-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-segment-action-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce0649516bf0340c08df62e86dca6755677f949bb5f35bd986905347b7b21da5
products:
  - Salesforce Platform
---

# ConnectApi.CdpSegmentActionOutput

Segment action.

Subclass of [ConnectApi.CdpActionResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-action-response-base.md) in API version 59.0 and later.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errorCode`|String|Error code associated with the action, if any.|57.0|
|`errorMessage`|String|Error message associated with the action, if any.|57.0|
|`jobId`|String|Job ID for the publish job.|56.0|
|`partitionId`|String|ID of the partition.|56.0|
|`publishStatus`|String|Publish status of the segment.|57.0|
|`segmentApiName`|String|API name of the segment.|59.0|
|`segmentId`|String|ID of the segment.|56.0|

