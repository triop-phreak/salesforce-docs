---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17b71492a840e00c3b95720720361f5b3f7aaa91311d72b55abf1ea4b755e7ce
title: ConnectApi.Recommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-proposition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-proposition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4397b5b1c519a9fd83b90ebb7f1f7cde772cf31c6b03e2ec2cc43e94ebdf1194
products:
  - Salesforce Platform
---

# ConnectApi.Recommendation

A Next Best Action recommendation object.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`acceptanceLabel`|String|Text indicating user acceptance of the recommendation.|45.0|
|`actionReference`|String|Reference to the action to perform, for example, launching a flow.|45.0|
|`description`|String|Description of the recommendation.|45.0|
|`externalId`|String|External ID of the recommendation. This ID doesn’t need to be a Salesforce 18-character ID. For example, it can be a product number from an external system.|46.0|
|`id`|String|ID of the recommendation.|45.0|
|`image`|[`ConnectApi.​FileAsset`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-file-asset.md)|Image to display.|45.0|
|`name`|String|Name of the recommendation.|45.0|
|`rejectionLabel`|String|Text indicating user rejection of the recommendation.|45.0|
|`url`|String|URL to the recommendation.|45.0|

