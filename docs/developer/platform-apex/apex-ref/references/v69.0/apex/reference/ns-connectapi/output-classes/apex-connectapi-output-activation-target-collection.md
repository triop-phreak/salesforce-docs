---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e1882f1c83612838fba373a4ab412c13979540c857d38f1e2fcb4b7c847d2c9
title: ConnectApi.ActivationTargetCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-activation-target-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-target-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: deed945f83e2afc451be8da21e44dca3c0198ff83ff77d6fe309be4ac62b036b
products:
  - Salesforce Platform
---

# ConnectApi.ActivationTargetCollection

Represents a collection of activation targets.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activationTargets`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ActivationTarget`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-target.md)>|List of activation targets.|60.0|
|`batchSize`|Integer|Number of results returned. Values are from `1` through `200`.|60.0|
|`offset`|Integer|Start offset of the next batch of results.|60.0|
|`orderByExpression`|String|Expression that determines the order of the results.|60.0|

**See Also**  


-   [getActivationTargets()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivationtarget-static-methods.md#getactivationtargets)
-   [getActivationTargetsPaginated(batchSize, offset, orderBy, filters)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivationtarget-static-methods.md#getactivationtargetspaginatedbatchsize-offset-orderby-filters)

