---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 377581f3da1bcdc64fe572397551e75282aabb97f1138f4010e5d1d02ad1b026
title: ConnectApi.ActivationData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-activation-data.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e8a1fd1e87a2d446951c83f126d7079645989b820c75e81905fc6bee8ab0f34
products:
  - Salesforce Platform
---

# ConnectApi.ActivationData

Represents the activation data for an Audience Data Model Object (DMO).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activatedEntityFqk`|String|Fully Qualified Key (FQK) of the activated entity.|60.0|
|`activatedOnId`|String|ActivateOn entity ID, such as the Individual.Id or the Unified Individual.Id.|60.0|
|`activationRecord`|String|Activated attributes payload as JSON BLOB.|60.0|
|`deltaType`|[`AudienceDMODeltaTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiaudiencedmodeltatype)|Delta type of the activation.<ul><li>`A`—ADDED</li><li>`D`—DELETED</li><li>`E`—EXISTING</li><li>`U`—UPDATED</li></ul>|60.0|
|`publishDate`|String|Date that the activation was published.|60.0|
|`segmentId`|String|Unique ID for each segment.|60.0|
|`segmentOnId`|String|Key identifier based on the SegmentOn enity. Same as Activated-entity-id when ActivateOn = SegmentOn.|60.0|
|`segmentedEntityFqk`|String|Fully Qualified Key (FQK) of the segmented entity.|60.0|

