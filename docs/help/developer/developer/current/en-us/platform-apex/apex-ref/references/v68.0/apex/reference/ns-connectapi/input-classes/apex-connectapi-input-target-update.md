---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 806f300bc8f81029dd108b47d08c2dc0d946d32e9ab9e2bc4db8e66f86e29bbc
title: ConnectApi.TargetUpdateInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-target-update.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-target-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b233b7e501e2e167bf081f09fd9bddcbb6a3d71fb38417e0269674db603019e9
products:
  - Salesforce Platform
---

# ConnectApi.TargetUpdateInput

Target to update.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`audienceId`|String|ID of the audience to assign to the target.|Required if `priority` isn’t specified. Otherwise, Optional|48.0|
|`priority`|Integer|Priority of the target. Within a group, priority determines which target is returned if the user matches more than one audience.|Required if `audienceId` isn’t specified. Otherwise, Optional|48.0|
|`targetId`|String|ID of the target to update.|Required|48.0|

**See Also**  


-   [ConnectApi.TargetCollectionUpdateInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-target-collection-update.md)

